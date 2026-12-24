import crypto from 'node:crypto';
import {
  BOT_UA_PATTERN,
  BURST_SALT,
  BURST_WINDOW_SECONDS,
  COUNTER_DOC_ID,
  SESSION_ID_PATTERN,
  SESSION_TTL_SECONDS,
  VISITOR_COOKIE_NAME,
  getCollections,
  parseCookies,
  readCurrentCount,
  sha256,
} from './_mongo.js';

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin || typeof origin !== 'string') {
    return req.headers['x-requested-with'] === 'fetch';
  }
  let originHost;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  const hostHeader = Array.isArray(forwardedHost)
    ? forwardedHost[0]
    : forwardedHost || req.headers.host;
  const allowedHosts = typeof hostHeader === 'string'
    ? hostHeader.split(',').map((h) => h.trim().toLowerCase()).filter(Boolean)
    : [];
  if (process.env.APP_URL) {
    try {
      allowedHosts.push(new URL(process.env.APP_URL).host.toLowerCase());
    } catch {
      // ignore invalid APP_URL
    }
  }
  if (process.env.VERCEL_URL) {
    allowedHosts.push(process.env.VERCEL_URL.toLowerCase());
  }
  return allowedHosts.includes(originHost);
}

function isDuplicateKeyError(err) {
  return typeof err === 'object' && err !== null && err.code === 11000;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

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
    if (userAgent.length > 0 && BOT_UA_PATTERN.test(userAgent)) {
      const total = await readCurrentCount(store.counters);
      res.status(200).json({ total, counted: false, configured: true });
      return;
    }

    const cookies = parseCookies(req.headers.cookie);
    const incomingSid = cookies[VISITOR_COOKIE_NAME];
    const hasValidCookie = Boolean(incomingSid && SESSION_ID_PATTERN.test(incomingSid));
    const sessionId =
      hasValidCookie && incomingSid ? incomingSid : crypto.randomBytes(16).toString('hex');

    if (!hasValidCookie) {
      res.setHeader(
        'Set-Cookie',
        `${VISITOR_COOKIE_NAME}=${sessionId}; Path=/; Max-Age=${SESSION_TTL_SECONDS}; HttpOnly; Secure; SameSite=Lax`,
      );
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
      if (!isDuplicateKeyError(err)) throw err;
    }

    if (isNewSession && !hasValidCookie) {
      const fwd = req.headers['x-forwarded-for'];
      const clientIp =
        (typeof fwd === 'string' ? fwd.split(',')[0].trim() : '') ||
        req.socket?.remoteAddress ||
        'unknown';
      const burstKey = `burst:${sha256(`${clientIp}|${userAgent}`, BURST_SALT)}`;
      try {
        await store.sessions.insertOne({
          _id: burstKey,
          kind: 'burst',
          createdAt: now,
          expiresAt: new Date(now.getTime() + BURST_WINDOW_SECONDS * 1000),
        });
      } catch (err) {
        if (!isDuplicateKeyError(err)) throw err;
        isNewSession = false;
      }
    }

    let total;
    if (isNewSession) {
      const updated = await store.counters.findOneAndUpdate(
        { _id: COUNTER_DOC_ID },
        { $inc: { count: 1 }, $set: { updatedAt: now } },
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
}
