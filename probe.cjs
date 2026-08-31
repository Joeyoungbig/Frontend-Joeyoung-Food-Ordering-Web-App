const fs = require('fs');

function probe(url, label) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 5000);
  return fetch(url, { signal: ctrl.signal })
    .then(async (r) => {
      let body = await r.text();
      let parsed = null;
      try { parsed = JSON.parse(body); } catch {}
      return {
        label,
        status: r.status,
        count: parsed && Array.isArray(parsed.data) ? parsed.data.length : undefined,
        names: parsed && Array.isArray(parsed.data)
          ? parsed.data.map((p) => p.name || p.id).slice(0, 10)
          : undefined,
      };
    })
    .catch((e) => ({ label, error: e.name === 'AbortError' ? 'TIMEOUT' : e.message }))
    .finally(() => clearTimeout(t));
}

(async () => {
  const results = [];
  results.push(await probe('http://localhost:5000/api/v1/health', 'backend-health'));
  results.push(await probe('http://localhost:5000/api/v1/products?featured=true', 'backend-featured'));
  results.push(await probe('http://localhost:5000/api/v1/products', 'backend-products'));
  results.push(await probe('http://localhost:5173/', 'vite-home'));
  fs.writeFileSync('probe-result.txt', JSON.stringify(results, null, 2));
  console.log('DONE');
})();
