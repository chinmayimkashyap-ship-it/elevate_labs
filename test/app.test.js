// Uses Node's built-in test runner — nothing to install.
const test = require('node:test');
const assert = require('node:assert');
const { createServer, pickFortune, fortunes } = require('../app');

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
  assert.match(await res.text(), /Chai Break/);
});

test('build info has a commit and a time', async () => {
  const data = await (await fetch(`${base}/api/build`)).json();
  assert.ok(data.commit);
  assert.ok(data.builtAt);
});

test('fortune always comes from the list', () => {
  for (let i = 0; i < 50; i++) {
    assert.ok(fortunes.includes(pickFortune(i)));
  }
});

test('unknown routes return 404', async () => {
  const res = await fetch(`${base}/nope`);
  assert.strictEqual(res.status, 404);
});
