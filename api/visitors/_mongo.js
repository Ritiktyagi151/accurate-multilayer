import { MongoClient } from 'mongodb';
import crypto from 'node:crypto';

export const VISITOR_COOKIE_NAME = 'aml_visitor_sid';
export const SESSION_TTL_SECONDS = 60 * 60 * 24;
export const BURST_WINDOW_SECONDS = 5;
export const COUNTER_DOC_ID = 'total_visitors';
export const SESSION_ID_PATTERN = /^[a-f0-9]{32}$/;
export const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|mediapartners|facebookexternalhit|whatsapp|lighthouse|headlesschrome|pingdom|uptimerobot|curl|wget|python-requests/i;

export const BURST_SALT =
  process.env.VISITOR_HASH_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

let cachedPromise = null;

function getMongoUri() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;
  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) return null;
  return uri;
}

export async function getCollections() {
  const uri = getMongoUri();
  if (!uri) return null;

  if (!cachedPromise) {
    cachedPromise = (async () => {
      const client = new MongoClient(uri, {
        maxPoolSize: 5,
        minPoolSize: 0,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
        socketTimeoutMS: 10000,
      });
      await client.connect();
      const explicitDbName = process.env.MONGODB_DB_NAME?.trim();
      const db = explicitDbName ? client.db(explicitDbName) : client.db('accurate_multilayer');
      const counters = db.collection('site_counters');
      const sessions = db.collection('visitor_sessions');
      await sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
      return { db, counters, sessions };
    })().catch((err) => {
      cachedPromise = null;
      throw err;
    });
  }

  return cachedPromise;
}

export function sha256(value, salt = '') {
  return crypto.createHash('sha256').update(`${salt}:${value}`).digest('hex');
}

export function parseCookies(cookieHeader) {
  const parsed = {};
  if (!cookieHeader) return parsed;
  for (const pair of cookieHeader.split(';')) {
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

export async function readCurrentCount(counters) {
  const doc = await counters.findOne({ _id: COUNTER_DOC_ID }, { projection: { count: 1 } });
  return typeof doc?.count === 'number' && Number.isFinite(doc.count) ? doc.count : 0;
}
