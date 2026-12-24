import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { MongoClient } from 'mongodb';
import type { Collection, Db } from 'mongodb';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const VISITOR_COOKIE_NAME = 'aml_visitor_sid';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours per unique visitor session
const BURST_WINDOW_SECONDS = 5; // Guard rapid cookie-less concurrent bursts
const COUNTER_DOC_ID = 'total_visitors';
const SESSION_ID_PATTERN = /^[a-f0-9]{32}$/;
const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|mediapartners|facebookexternalhit|whatsapp|lighthouse|headlesschrome|pingdom|uptimerobot|curl|wget|python-requests/i;

// Random in-memory fallback salt for short-window IP+UA burst keys (never hardcoded)
const BURST_SALT = process.env.VISITOR_HASH_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

interface CounterDoc {
  _id: string;
  count: number;
  updatedAt: Date;
}

interface SessionDoc {
  _id: string;
  kind: 'session' | 'burst';
  createdAt: Date;
  expiresAt: Date;
}

let mongoClient: MongoClient | null = null;
let dbPromise: Promise<{
  db: Db;
  counters: Collection<CounterDoc>;
  sessions: Collection<SessionDoc>;
}> | null = null;

function getMongoUri(): string | null {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;
  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
    return null;
  }
  return uri;
}

async function getCollections() {
  const uri = getMongoUri();
  if (!uri) {
    return null;
  }

  if (!dbPromise) {
    dbPromise = (async () => {
      const client = new MongoClient(uri, {
        maxPoolSize: 10,
        minPoolSize: 0,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
        socketTimeoutMS: 10000,
      });

      await client.connect();
      mongoClient = client;

      const explicitDbName = process.env.MONGODB_DB_NAME?.trim();
      const db = explicitDbName ? client.db(explicitDbName) : client.db('accurate_multilayer');

      const counters = db.collection<CounterDoc>('site_counters');
      const sessions = db.collection<SessionDoc>('visitor_sessions');

      // TTL index auto-cleans expired visitor session records in MongoDB
      await sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

      return { db, counters, sessions };
    })().catch((err) => {
      dbPromise = null;
      if (mongoClient) {
        mongoClient.close().catch(() => {});
        mongoClient = null;
      }
      throw err;
    });
  }

  return dbPromise;
}

function sha256(value: string, salt = ''): string {
  return crypto.createHash('sha256').update(`${salt}:${value}`).digest('hex');
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const parsed: Record<string, string> = {};
  if (!cookieHeader) return parsed;

  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    const rawValue = pair.slice(idx + 1).trim();
    if (!key) continue;
    try {
      parsed[key] = decodeURIComponent(rawValue);
    } catch {
      parsed[key] = rawValue;
    }
  }
  return parsed;
}

function isSameOrigin(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin || typeof origin !== 'string') {
    // Allow non-browser / same-origin requests carrying the custom fetch header
    return req.headers['x-requested-with'] === 'fetch';
  }

  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }

  const forwardedHost = req.headers['x-forwarded-host'];
  const hostHeader = Array.isArray(forwardedHost)
    ? forwardedHost[0]
    : forwardedHost || req.headers.host;

  if (!hostHeader || typeof hostHeader !== 'string') {
    return false;
  }

  const allowedHosts = hostHeader
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);

  if (process.env.APP_URL) {
    try {
      allowedHosts.push(new URL(process.env.APP_URL).host.toLowerCase());
    } catch {
      // Ignore invalid APP_URL format
    }
  }

  return allowedHosts.includes(originHost);
}

function createRateLimiter(windowMs: number, maxRequests: number) {
  const buckets = new Map<string, { count: number; resetAt: number }>();

  // Periodic cleanup prevents unbounded memory usage
  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of buckets.entries()) {
      if (entry.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }, windowMs);
  cleanup.unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const existing = buckets.get(ip);

    if (!existing || existing.resetAt <= now) {
      buckets.set(ip, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      res.setHeader('Retry-After', String(Math.ceil((existing.resetAt - now) / 1000)));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }

    existing.count += 1;
    next();
  };
}

function isDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code?: unknown }).code === 11000
  );
}

function setVisitorCookie(res: Response, sessionId: string) {
  res.setHeader(
    'Set-Cookie',
    `${VISITOR_COOKIE_NAME}=${sessionId}; Path=/; Max-Age=${SESSION_TTL_SECONDS}; HttpOnly; Secure; SameSite=None; Partitioned`,
  );
}

async function readCurrentCount(counters: Collection<CounterDoc>): Promise<number> {
  const doc = await counters.findOne({ _id: COUNTER_DOC_ID }, { projection: { count: 1 } });
  return typeof doc?.count === 'number' && Number.isFinite(doc.count) ? doc.count : 0;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Baseline security headers (avoid X-Frame-Options so iframe previews work cleanly)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

const trackRateLimit = createRateLimiter(60_000, 15);
const countRateLimit = createRateLimiter(60_000, 60);

// Retrieve only the total website visitor count
app.get('/api/visitors/count', countRateLimit, async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  try {
    const store = await getCollections();
    if (!store) {
      res.status(503).json({ total: null, configured: false });
      return;
    }

    const total = await readCurrentCount(store.counters);
    res.status(200).json({ total, configured: true });
  } catch (err) {
    console.error('Failed to read visitor count:', err instanceof Error ? err.message : 'Unknown error');
    res.status(503).json({ total: null, configured: false });
  }
});

// Track a unique website visitor session across the entire site
app.post('/api/visitors/track', trackRateLimit, async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (!isSameOrigin(req)) {
    res.status(403).json({ error: 'Cross-origin request rejected.' });
    return;
  }

  try {
    const store = await getCollections();
    if (!store) {
      res.status(503).json({ total: null, counted: false, configured: false });
      return;
    }

    const userAgent = String(req.headers['user-agent'] || '');
    const isBot = userAgent.length > 0 && BOT_UA_PATTERN.test(userAgent);

    if (isBot) {
      const total = await readCurrentCount(store.counters);
      res.status(200).json({ total, counted: false, configured: true });
      return;
    }

    const cookies = parseCookies(req.headers.cookie);
    const incomingSid = cookies[VISITOR_COOKIE_NAME];
    const hasValidCookie = Boolean(incomingSid && SESSION_ID_PATTERN.test(incomingSid));
    const sessionId = hasValidCookie && incomingSid ? incomingSid : crypto.randomBytes(16).toString('hex');

    if (!hasValidCookie) {
      setVisitorCookie(res, sessionId);
    }

    const now = new Date();
    const sessionKey = `sid:${sha256(sessionId)}`;

    let isNewSession = false;
    try {
      await store.sessions.insertOne({
        _id: sessionKey,
        kind: 'session',
        createdAt: now,
        expiresAt: new Date(now.getTime() + SESSION_TTL_SECONDS * 1000),
      });
      isNewSession = true;
    } catch (err) {
      if (!isDuplicateKeyError(err)) {
        throw err;
      }
      isNewSession = false;
    }

    // Extra anti-burst check when no valid session cookie was sent yet
    if (isNewSession && !hasValidCookie) {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      const burstKey = `burst:${sha256(`${clientIp}|${userAgent}`, BURST_SALT)}`;
      try {
        await store.sessions.insertOne({
          _id: burstKey,
          kind: 'burst',
          createdAt: now,
          expiresAt: new Date(now.getTime() + BURST_WINDOW_SECONDS * 1000),
        });
      } catch (err) {
        if (!isDuplicateKeyError(err)) {
          throw err;
        }
        isNewSession = false;
      }
    }

    let total: number;
    if (isNewSession) {
      const updated = await store.counters.findOneAndUpdate(
        { _id: COUNTER_DOC_ID },
        {
          $inc: { count: 1 },
          $set: { updatedAt: now },
        },
        { upsert: true, returnDocument: 'after' },
      );
      total = typeof updated?.count === 'number' ? updated.count : 1;
    } else {
      total = await readCurrentCount(store.counters);
    }

    res.status(200).json({ total, counted: isNewSession, configured: true });
  } catch (err) {
    console.error('Failed to track visitor:', err instanceof Error ? err.message : 'Unknown error');
    res.status(503).json({ total: null, counted: false, configured: false });
  }
});

// Return JSON 404 for unknown API paths so they never hit the SPA fallback
app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );

    const indexPath = path.join(distDir, 'index.html');
    app.get('*', (_req, res) => {
      if (fs.existsSync(indexPath)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
    if (!getMongoUri()) {
      console.warn('MONGODB_URI is not set. Visitor counter persistence will activate once configured.');
    }
  });

  const shutdown = async () => {
    server.close();
    if (mongoClient) {
      await mongoClient.close().catch(() => {});
    }
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch((err) => {
  console.error('Server failed to start:', err instanceof Error ? err.message : err);
  process.exit(1);
});
