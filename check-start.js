// Starts the app on a free port, loads the start page and /health once, and stops. Run: npm run check
const assert = require('node:assert');
const server = require('./server');

server.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(`${base}/`);
  const health = await fetch(`${base}/health`);
  const body = await health.text();
  console.log(`GET /        ${home.status}`);
  console.log(`GET /health  ${health.status}  ${body}`);
  assert.ok(home.ok && (await home.text()).includes('Welcome') && health.ok && body === '{"ok":true}');
  server.close();
  server.closeAllConnections();
  console.log('OK: the app started and answered');
});
