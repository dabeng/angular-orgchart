import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const lib = resolve('dist/angular-orgchart');
const stage = resolve(`out-tsc/package-check-${process.pid}`);
const installed = join(stage, 'node_modules/@dabeng/angular-orgchart');
const version = read('projects/angular-orgchart/package.json').version;
assert.equal(read('package.json').version, version);
assert.equal(read('package-lock.json').packages[''].version, version);
mkdirSync(installed, { recursive: true });
try {
  const [pack] = JSON.parse(execFileSync(process.execPath, [process.env.npm_execpath, 'pack', lib, '--json', '--ignore-scripts'],
    { cwd: stage, encoding: 'utf8' }));
  assert.equal(pack.id, `@dabeng/angular-orgchart@${version}`);
  execFileSync('tar', ['-xf', join(stage, pack.filename), '-C', installed, '--strip-components', '1']);
  const manifest = read(join(installed, 'package.json'));
  for (const path of ['README.md', 'LICENSE', manifest.exports['.'].types, manifest.exports['.'].default]) {
    assert.ok(readFileSync(join(installed, path)).length > 0, path);
  }
  // Resolve by package name, not the workspace's tsconfig alias. There is deliberately no DOM.
  writeFileSync(join(stage, 'consumer.mjs'), `import '@angular/compiler';
import assert from 'node:assert/strict';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
assert.equal(typeof OrgChartComponent, 'function');
assert.equal(typeof globalThis.window, 'undefined');`);
  execFileSync(process.execPath, ['consumer.mjs'], { cwd: stage });
  console.log(`Packed and imported ${pack.id} (${pack.entryCount} files, ${pack.size} bytes).`);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
