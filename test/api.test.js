import test from 'node:test';
import assert from 'node:assert';
import { app } from '../server/app.js';

test('GET /api/issues returns a list', async () => {
  await new Promise((r) => app.listen(0, r));
  try {
    const res = await fetch(`http://localhost:${app.address().port}/api/issues`);
    assert.equal(res.status, 200);
    assert.ok(Array.isArray(await res.json()));
  } finally {
    app.close();
  }
});

test('suggest validates input and works without a key', async () => {
  delete process.env.GROQ_API_KEY;
  await new Promise((r) => app.listen(0, r));
  const post = (body) => fetch(`http://localhost:${app.address().port}/api/suggest`, { method: 'POST', body });
  try {
    assert.equal((await post('bad')).status, 400);
    assert.equal((await post('{"title":"x"}')).status, 503);
  } finally {
    app.close();
  }
});
