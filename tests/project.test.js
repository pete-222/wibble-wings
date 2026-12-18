// Checks that cut across files: version numbers, offline asset list, and the game script's syntax.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const html = read('index.html');
const sw = read('sw.js');
const appVersion = /const APP_VERSION = '([^']+)'/.exec(html)[1];
const cacheVersion = /const CACHE = 'wibble-wings-([^']+)'/.exec(sw)[1];
const latestVersion = JSON.parse(read('version.json')).version;

test('APP_VERSION, the cache name and version.json agree', () => {
  assert.equal(cacheVersion, appVersion, 'sw.js CACHE must match index.html APP_VERSION');
  assert.equal(latestVersion, appVersion, 'version.json must match index.html APP_VERSION');
});

test('version is MAJOR.MINOR.PATCH', () => {
  assert.match(appVersion, /^\d+\.\d+\.\d+$/);
});

test('every offline asset exists in the repo', () => {
  const list = /const ASSETS = \[([^\]]*)\]/.exec(sw)[1];
  const files = [...list.matchAll(/'\.\/([^']*)'/g)].map(m => m[1]).filter(f => f !== '');
  assert.ok(files.length > 0, 'found no assets');
  for (const f of files) {
    assert.ok(fs.existsSync(path.join(root, f)), `missing offline asset: ${f}`);
  }
});

test('index.html loads lib.js before the game script', () => {
  const libAt = html.indexOf('src="lib.js"');
  const gameAt = html.indexOf('<script>');
  assert.ok(libAt > 0, 'index.html must load lib.js');
  assert.ok(libAt < gameAt, 'lib.js must load before the game script');
});

test('the inline game script parses', () => {
  const body = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
  assert.doesNotThrow(() => new vm.Script(body, { filename: 'index.html' }));
});
