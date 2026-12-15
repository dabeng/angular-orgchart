import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { stripVTControlCharacters } from 'node:util';

// Let the OS bind a free port; never attach Cypress to an unrelated dev server.
const ng = spawn(process.execPath, ['node_modules/@angular/cli/bin/ng.js', 'serve', 'angular-orgchart-app',
  '--configuration=compatibility', '--host=127.0.0.1', '--port=0', '--watch=false', '--live-reload=false'], { stdio: ['ignore', 'pipe', 'inherit'] });
let browser;
const stop = () => { browser?.kill(); ng.kill(); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
try {
  const url = await new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error('Timed out waiting for the Angular test server')), 180000);
    ng.on('error', error => { clearTimeout(timer); reject(error); });
    ng.once('exit', code => { clearTimeout(timer); reject(new Error(`Angular server exited before startup (${code})`)); });
    ng.stdout.on('data', chunk => {
      process.stdout.write(chunk);
      output = (output + stripVTControlCharacters(chunk.toString())).slice(-8192);
      const match = output.match(/Local:\s+(http:\/\/(?:127\.0\.0\.1|localhost):\d+)\//);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
  });
  browser = spawn(process.execPath, ['node_modules/cypress/bin/cypress', 'run', ...process.argv.slice(2)], {
    stdio: 'inherit', env: { ...process.env, CYPRESS_BASE_URL: url }
  });
  const [code] = await once(browser, 'exit');
  process.exitCode = code ?? 1;
} finally {
  ng.kill();
}
