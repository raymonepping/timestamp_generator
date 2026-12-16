'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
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

test('meaning times: distinct, sorted, inside the window', () => {
  for (const t of Object.keys(MEANINGS)) assert.ok(/^\d\d:\d\d$/.test(t) && min(t) >= FROM && min(t) <= TO, t);
  const n = Object.keys(MEANINGS).length;
  const times = meaningTimes(n).map(min);
  assert.equal(new Set(times).size, n);
  assert.deepEqual(times, [...times].sort((a, b) => a - b));
  assert.throws(() => meaningTimes(n + 1), /only/);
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
