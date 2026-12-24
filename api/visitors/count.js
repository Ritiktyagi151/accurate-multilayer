import { getCollections, readCurrentCount } from './_mongo.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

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
}
