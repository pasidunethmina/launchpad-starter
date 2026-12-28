import { createServer } from 'node:http';
import { hostname } from 'node:os';

// Use the PORT setting if one is given, otherwise 8080.
const port = process.env.PORT || 8080;

// This function runs every time someone opens the page.
const server = createServer((request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(`<!doctype html>
<html lang="en">
  <head><title>LaunchPad starter</title></head>
  <body>
    <h1>Hello from my app!</h1>
        <p>Deployed automatically by Argo CD</p>
    <p>Running on: ${hostname()}</p>
  </body>
</html>
`);
});

server.listen(port, () => {
  console.log(`App is running at http://localhost:${port}`);
});

// Stop straight away when asked to. SIGINT is Ctrl+C, SIGTERM is "docker stop".
// Without this, Node.js ignores both when it runs inside a container.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    console.log('App is stopping');
    process.exit(0);
  });
}
