import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';

// Use a different port from the real app, so both can run at once.
const port = 18081;
let app;

// Before the tests: start the app and wait until it says it is running.
before(async () => {
  app = spawn(process.execPath, ['server.js'], {
    cwd: import.meta.dirname,
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await once(app.stdout, 'data');
}, { timeout: 10_000 });

// After the tests: stop the app.
after(() => app.kill());

test('the home page loads and says hello', async () => {
  const response = await fetch(`http://localhost:${port}`);
  const page = await response.text();

  assert.equal(response.status, 200);
  assert.match(page, /Hello from my app!/);
});
