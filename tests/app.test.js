import test from 'node:test';
import assert from 'node:assert/strict';

import app from '../index.js';

test('health endpoint responds successfully', async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    assert.ok(address && typeof address === 'object');

    const response = await fetch(`http://127.0.0.1:${address.port}/health`);
    assert.equal(response.status, 200);

    const body = await response.json();
    assert.deepEqual(body, { status: 'ok' });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('dashboard route responds with the expected message', async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    assert.ok(address && typeof address === 'object');

    const response = await fetch(`http://127.0.0.1:${address.port}/api/todos/dashboard`);
    assert.equal(response.status, 200);

    const text = await response.text();
    assert.match(text, /TaskTrek Dashboard/i);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
