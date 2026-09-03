const fs = require('fs');
const path = require('path');

// Minimal dependency-free .env loader.
// Reads KEY=VALUE pairs from the project .env file (if present) and
// merges them into process.env without overriding real environment vars.
function loadEnv() {
  const envPath = path.join(__dirname, '..', '..', '.env');
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();

    // Strip surrounding quotes if present.
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnv();

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  // MongoDB Atlas connection string, e.g. mongodb+srv://user:pass@cluster.mongodb.net/dbname
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || 'joeyoung-insecure-default-secret',
  jwtExpiresInDays: parseInt(process.env.JWT_EXPIRES_IN_DAYS, 10) || 7,
  // Comma-separated list of allowed CORS origins. Each entry may be an exact
  // origin ("https://app.example.com"), a wildcard subdomain
  // ("https://*.vercel.app", which covers Vercel preview URLs), or "*" to allow
  // any origin. The default includes the local dev servers plus all
  // *.vercel.app origins so a Vercel-hosted frontend can reach this API out of
  // the box; set CLIENT_URL explicitly in production to lock it down to your
  // exact frontend domain(s).
  clientUrls: (
    process.env.CLIENT_URL ||
    'http://localhost:5173,http://localhost:4173,https://*.vercel.app'
  )
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean),
};

module.exports = config;
