/**
 * Tibo Clock global incense counter (Cloudflare Worker + D1).
 *
 * Endpoints:
 *   GET  /incense  -> { "count": <number> }
 *   POST /incense  -> body { "delta": 1..20 } -> { "count": <number> }
 *
 * Why D1 + delta clamping:
 *   - D1 provides atomic SQLite increments so concurrent clicks never overwrite each other.
 *   - Clamping delta to [1, 20] lets the frontend batch rapid clicks while capping abuse.
 */

const INITIAL_COUNT = 456;
const MAX_DELTA = 20;

function resolveAllowedOrigin(origin) {
  if (!origin) return 'https://schemingboy.github.io';
  if (origin === 'https://schemingboy.github.io') return origin;
  if (/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin)) return origin;
  return null;
}

function makeHeaders(allowedOrigin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Vary': 'Origin',
  };
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
  }
  return headers;
}

async function readCount(db) {
  const row = await db
    .prepare("SELECT count FROM counters WHERE id = 'incense'")
    .first();
  if (row && Number.isSafeInteger(row.count)) return row.count;
  await db
    .prepare("INSERT OR IGNORE INTO counters (id, count) VALUES ('incense', ?)")
    .bind(INITIAL_COUNT)
    .run();
  return INITIAL_COUNT;
}

async function addCount(db, delta) {
  const row = await db
    .prepare("UPDATE counters SET count = count + ? WHERE id = 'incense' RETURNING count")
    .bind(delta)
    .first();
  if (row && Number.isSafeInteger(row.count)) return row.count;
  await db
    .prepare("INSERT OR IGNORE INTO counters (id, count) VALUES ('incense', ?)")
    .bind(INITIAL_COUNT + delta)
    .run();
  return readCount(db);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const allowedOrigin = resolveAllowedOrigin(origin);
    const headers = makeHeaders(allowedOrigin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: allowedOrigin ? 204 : 403, headers });
    }

    if (url.pathname !== '/' && url.pathname !== '/incense') {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
    }

    try {
      if (request.method === 'GET') {
        const count = await readCount(env.DB);
        return new Response(JSON.stringify({ count }), { status: 200, headers });
      }

      if (request.method === 'POST') {
        if (origin && !allowedOrigin) {
          return new Response(JSON.stringify({ error: 'Origin not allowed' }), { status: 403, headers });
        }
        let delta = 1;
        try {
          const text = await request.text();
          if (text) {
            const body = JSON.parse(text);
            const parsed = Number(body?.delta);
            if (Number.isInteger(parsed) && parsed >= 1) {
              delta = Math.min(MAX_DELTA, parsed);
            }
          }
        } catch {
          // Malformed body falls back to +1 rather than failing the user click.
        }
        const count = await addCount(env.DB, delta);
        return new Response(JSON.stringify({ count }), { status: 200, headers });
      }

      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    } catch {
      return new Response(JSON.stringify({ error: 'Counter unavailable' }), { status: 503, headers });
    }
  },
};
