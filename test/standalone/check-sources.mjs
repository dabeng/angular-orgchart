import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { formatDiagnostics, performCompilation, readConfiguration } from '@angular/compiler-cli';

// Compile what a visitor can copy, not the workbench or a combined example directory:
// each component gets only its own tabs, in their advertised locations.
const manifest = JSON.parse(readFileSync('projects/angular-orgchart-app/src/workbench/standalone-sources.json', 'utf8'));
const ids = readdirSync('demo').filter(f => f.endsWith('.html') && f !== 'index.html').map(f => f.slice(0, -5));
assert.deepEqual(Object.keys(manifest).sort(), ids.sort());
const stage = resolve('out-tsc/standalone-check');
const demo = process.argv.includes('--pages') ? 'dist/demo/browser/demo' : 'demo';
const source = join(demo, 'source');
const listed = new Set();
rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });
try {
  for (const [id, { files, publicData = [], assets = [] }] of Object.entries(manifest)) {
    assert.equal(files[0], `${id}.component.ts`);
    for (const path of files) {
      listed.add(path);
      const text = readFileSync(join(source, path), 'utf8');
      assert.equal(text, readFileSync(join('demo/source', path), 'utf8'));
      assert.doesNotMatch(text, /\b(?:ChartExample|Workbench|NodeEditor)\b|@demo-source\/|demo\/source\//);
      const target = join(stage, id, publicData.includes(path) ? 'public' : 'src/app', path);
      mkdirSync(dirname(target), { recursive: true });
      cpSync(join(source, path), target);
    }
    if (demo !== 'demo') for (const path of assets) assert.ok(existsSync(join(demo, path)), `${id}: missing ${path}`);
  }
  const shipped = readdirSync(source, { recursive: true, withFileTypes: true })
    .filter(d => d.isFile()).map(d => relative(source, join(d.parentPath, d.name)).replaceAll('\\', '/'));
  assert.deepEqual(shipped.sort(), [...listed].sort(), 'The source directory must contain only advertised standalone files');

  const config = join(stage, 'tsconfig.json');
  writeFileSync(config, JSON.stringify({
    extends: '../../tsconfig.json',
    compilerOptions: {
      noEmit: true, noUnusedLocals: true, types: [],
      paths: { '@dabeng/angular-orgchart': ['../../dist/angular-orgchart'] }
    },
    angularCompilerOptions: { strictTemplates: true },
    include: ['*/src/app/**/*.ts']
  }));
  const { rootNames, options, errors } = readConfiguration(config);
  const { diagnostics } = performCompilation({ rootNames, options });
  if (errors.length || diagnostics.length) throw Error(formatDiagnostics([...errors, ...diagnostics]));
  console.log(`Checked ${ids.length} standalone Angular examples against the built public package (${source}).`);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
