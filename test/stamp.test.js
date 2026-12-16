'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const { mkdtempSync, readFileSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { FROM, TO, MEANINGS, randomTimes, meaningTimes } = require('../lib/generator');
const { parseArgs } = require('../lib/arguments');

const min = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

test('random times: inside the window, sorted, spaced, never on a quarter hour', () => {
  for (let run = 0; run < 2000; run += 1) {
    const count = 1 + (run % 8);
    const times = randomTimes(count, 20).map(min);
    assert.equal(times.length, count);
    times.forEach((t, i) => {
      assert.ok(t >= FROM && t <= TO, `${t} outside the window`);
      assert.notEqual(t % 15, 0);
      if (i) assert.ok(t - times[i - 1] >= 20);
    });
  }
});

test('too many times for the window is refused', () => {
  assert.throws(() => randomTimes(20, 30), /do not fit/);
});

test('meaning times: inside the window, sorted, spaced by the gap, no meaning twice', () => {
  for (const t of Object.keys(MEANINGS)) assert.ok(/^\d\d:\d\d$/.test(t) && min(t) >= FROM && min(t) <= TO, t);
  for (let run = 0; run < 500; run += 1) {
    const count = 1 + (run % 9);
    const picked = meaningTimes(count, 20);
    assert.equal(new Set(picked.map((t) => MEANINGS[t])).size, count, `${picked} repeats a meaning`);
    const times = picked.map(min);
    assert.equal(times.length, count);
    times.forEach((t, i) => { if (i) assert.ok(t - times[i - 1] >= 20, `${times} too close`); });
  }
  assert.equal(meaningTimes(10, 1).length, 10);
  assert.throws(() => meaningTimes(10, 20), /Only 9 times with a meaning fit 20 minutes apart/);
});

test('arguments: -N, --count, --gap, and refusals', () => {
  assert.equal(parseArgs(['-5']).count, 5);
  assert.equal(parseArgs(['--count', '3']).count, 3);
  assert.equal(parseArgs(['-g', '45']).gap, 45);
  assert.equal(parseArgs(['-m']).meaning, true);
  assert.throws(() => parseArgs(['-5', '-3']), /only once/);
  assert.throws(() => parseArgs(['-0']), /between 1 and 20/);
  assert.throws(() => parseArgs(['--gap']), /whole number/);
  assert.throws(() => parseArgs(['--nope']), /Unknown option/);
});

// The command itself: --gap must reach both modes. Each case has one outcome, so a dropped
// option fails every run. --print keeps the clipboard out of it.
test('the command passes --gap to both modes', () => {
  const run = (...args) => execFileSync(process.execPath, [join(__dirname, '..', 'generate_timestamp'), ...args, '--print'], { encoding: 'utf8', stdio: 'pipe' });
  assert.equal(run('-10', '--meaning', '--gap', '1').trim().split('\n').length, 10); // fails at the default gap of 20
  assert.throws(() => run('-5', '--gap', '120'), /do not fit/); // fits at the default gap of 20
});

test('--output writes the lines to a new file and never overwrites one', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'stamp-')), 'times.txt');
  const cli = (...args) => execFileSync(process.execPath, [join(__dirname, '..', 'generate_timestamp'), ...args], { encoding: 'utf8', stdio: 'pipe' });
  cli('-3', '--meaning', '--output', file);
  assert.match(readFileSync(file, 'utf8'), /^1\/3  \d\d:\d\d \S+  .+\n2\/3 .+\n3\/3 .+\n$/);
  writeFileSync(file, 'keep me\n');
  assert.throws(() => cli('-o', file), /already exists/);
  assert.equal(readFileSync(file, 'utf8'), 'keep me\n');
  assert.throws(() => cli('-o'), /requires a file name/);
});
