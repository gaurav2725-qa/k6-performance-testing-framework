const { spawn } = require('node:child_process');
const { createServer } = require('./local-api-fixture');

const scenarios = ['smoke', 'load', 'spike', 'stress'];
const requested = process.argv[2] || 'smoke';

if (!scenarios.includes(requested)) {
  throw new Error(
    `Unknown scenario "${requested}". Choose: ${scenarios.join(', ')}`,
  );
}

const port = 4174;
const server = createServer();
server.listen(port, '127.0.0.1', () => {
  process.stdout.write(`Local k6 API fixture listening on 127.0.0.1:${port}\n`);
  const child = spawn('k6', ['run', `scripts/${requested}-test.js`], {
    stdio: 'inherit',
    env: {
      ...process.env,
      BASE_URL: `http://127.0.0.1:${port}/api`,
    },
  });

  child.on('error', (error) => {
    server.close(() => {
      process.stderr.write(`Could not run k6: ${error.message}\n`);
      process.exitCode = 1;
    });
  });
  child.on('exit', (code) => {
    server.close(() => {
      process.exitCode = Number.isInteger(code) ? code : 1;
    });
  });
});
