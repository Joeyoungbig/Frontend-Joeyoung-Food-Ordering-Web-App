const http = require('http');
const config = require('./src/config/env');
const store = require('./src/config/store');
const { handleRoute } = require('./src/routes');
const { seed } = require('./src/seed');
const { ApiError, parseUrl, sendSuccess, sendError } = require('./src/utils/http');

store.load();

// Render's filesystem is ephemeral and the local JSON database (data/) is not
// committed to git, so a fresh deploy starts empty. Seed the demo catalogue on
// first boot unless explicitly disabled with SEED_ON_BOOT=false.
if (process.env.SEED_ON_BOOT !== 'false' && store.findAll('products').length === 0) {
  console.log('No products found - seeding demo data...');
  try {
    seed({ quiet: true });
  } catch (err) {
    console.error('Seed on boot failed:', err.message);
  }
}

// Escape a string for use inside a RegExp, then turn "*" into ".*".
function wildcardToRegExp(pattern) {
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${escaped}$`);
}

// An origin is allowed when it matches an entry in CLIENT_URL. Entries may be
// an exact origin, a wildcard pattern (e.g. "https://*.vercel.app" for Vercel
// preview URLs), or "*" to allow any origin.
function isOriginAllowed(origin) {
  if (!origin) return false;
  return config.clientUrls.some((entry) => {
    if (entry === '*') return true;
    if (entry.includes('*')) return wildcardToRegExp(entry).test(origin);
    return entry === origin;
  });
}

function corsHeaders(req) {
  const origin = req.headers.origin;
  const headers = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
  // Reflect the request origin only when it is explicitly allowed. When it is
  // not allowed we omit the header entirely so the browser blocks the request
  // cleanly, instead of echoing an unrelated origin.
  if (isOriginAllowed(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

const server = http.createServer(async (req, res) => {
  const cors = corsHeaders(req);
  Object.entries(cors).forEach(([key, value]) => res.setHeader(key, value));

  // Handle CORS preflight requests.
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const { pathname, query } = parseUrl(req);

  try {
    const handled = await handleRoute(req, res, req.method, pathname, query, (
      response,
      data,
      statusCode
    ) => sendSuccess(response, data, statusCode));

    if (!handled) {
      sendError(res, 404, `Route not found: ${req.method} ${pathname}`);
    }
  } catch (err) {
    if (err instanceof ApiError) {
      sendError(res, err.statusCode, err.message);
    } else {
      console.error('Unhandled server error:', err);
      sendError(res, 500, 'Internal server error');
    }
  }
});

server.listen(config.port, () => {
  console.log('----------------------------------------------');
  console.log(' Joeyoung Foods & Bakery API');
  console.log(` Server running on http://localhost:${config.port}`);
  console.log(` API base URL:        http://localhost:${config.port}/api/v1`);
  console.log(` Allowed origins:     ${config.clientUrls.join(', ')}`);
  console.log(` Environment:         ${config.nodeEnv}`);
  console.log('----------------------------------------------');
});

module.exports = server;
