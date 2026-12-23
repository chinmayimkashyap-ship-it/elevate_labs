const test = require('node:test');
const assert = require('node:assert');
const { createServer, uptimeSeconds } = require('../app');

let server;
let base;

test.before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});

test.after(() => server.close());

test('health check says ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('home page loads', async () => {
  const res = await fetch(`${base}/`);
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /Pipeline Pulse/);
});

test('info endpoint reports build and uptime', async () => {
  const data = await (await fetch(`${base}/api/info`)).json();
  assert.ok(data.build);
  assert.ok(data.builtAt);
  assert.strictEqual(typeof data.uptime, 'number');
});

test('uptime never goes backwards', () => {
  assert.ok(uptimeSeconds(Date.now() + 5000) >= uptimeSeconds());
});

test('unknown routes return 404', async () => {
  const res = await fetch(`${base}/nope`);
  assert.strictEqual(res.status, 404);
});
