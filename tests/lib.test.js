const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../lib.js');

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `expected ${a} to be ${b}`);
const payload = (score, id, name) =>
  `WIBBLE1:${score}:${id}:${core.sigOf(score)}${name ? ':' + name : ''}`;

test('sigOf gives known check values', () => {
  assert.equal(core.sigOf(10), 15006);
  assert.equal(core.sigOf(0), 1337);
});

test('cleanName keeps letters, digits and spaces, trims, and caps at 12', () => {
  assert.equal(core.cleanName('  Bob!! Smith  '), 'Bob Smith');
  assert.equal(core.cleanName('abcdefghijklmnop'), 'abcdefghijkl');
  assert.equal(core.cleanName(null), '');
  assert.equal(core.cleanName('<script>'), 'script');
});

test('parsePayload accepts a valid code without a name', () => {
  assert.deepEqual(core.parsePayload(payload(42, 'abc')), { score: 42, id: 'abc', name: '' });
});

test('parsePayload reads the optional name', () => {
  assert.deepEqual(core.parsePayload(payload(42, 'abc', 'Ann')), { score: 42, id: 'abc', name: 'Ann' });
});

test('parsePayload ignores surrounding whitespace', () => {
  assert.deepEqual(core.parsePayload('  ' + payload(7, 'q1') + '\n'), { score: 7, id: 'q1', name: '' });
});

test('parsePayload rejects a wrong signature', () => {
  assert.equal(core.parsePayload('WIBBLE1:42:abc:1'), null);
});

test('parsePayload rejects a zero score', () => {
  assert.equal(core.parsePayload('WIBBLE1:0:abc:1337'), null);
});

test('parsePayload rejects malformed text', () => {
  assert.equal(core.parsePayload('hello'), null);
  assert.equal(core.parsePayload(''), null);
  assert.equal(core.parsePayload('WIBBLE2:' + payload(42, 'abc').slice(8)), null);
  assert.equal(core.parsePayload(payload(42, 'ABC')), null, 'ids are lowercase only');
  assert.equal(core.parsePayload(payload(42, 'abc', 'way too long a name')), null);
});

test('difficulty starts easy at score 0', () => {
  const d = core.difficulty(0);
  near(d.gap, 190); near(d.speed, 2.0); near(d.spacing, 260);
});

test('difficulty reaches the original settings at score 15', () => {
  const d = core.difficulty(15);
  near(d.gap, 150); near(d.speed, 2.6); near(d.spacing, 190);
});

test('difficulty stays at the original settings after score 15', () => {
  const d = core.difficulty(100);
  near(d.gap, 150); near(d.speed, 2.6); near(d.spacing, 190);
});

test('difficulty is halfway at score 7.5', () => {
  const d = core.difficulty(7.5);
  near(d.gap, 170); near(d.speed, 2.3); near(d.spacing, 225);
});

test('difficulty only gets harder as the score rises', () => {
  let prev = core.difficulty(0);
  for (let s = 1; s <= 15; s++) {
    const d = core.difficulty(s);
    assert.ok(d.gap <= prev.gap && d.speed >= prev.speed && d.spacing <= prev.spacing, `step ${s}`);
    prev = d;
  }
});

test('isNewer is true only for a different, non-empty version', () => {
  assert.equal(core.isNewer('1.3.0', '1.2.0'), true);
  assert.equal(core.isNewer('1.2.0', '1.2.0'), false);
  assert.equal(core.isNewer('', '1.2.0'), false);
  assert.equal(core.isNewer(undefined, '1.2.0'), false);
});
