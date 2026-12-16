'use strict';

const { randomInt } = require('node:crypto');

const FROM = 9 * 60; // minutes after midnight, inclusive
const TO = 16 * 60;

// Times that mean something, all inside the window.
const MEANINGS = {
  '09:41': 'the time on every iPhone in Apple\'s product photos, since the 2007 launch',
  '10:10': 'the time on almost every watch advert: the hands frame the logo like a smile',
  '10:24': '1024, the bytes in a kibibyte',
  '10:42': '42, the answer to life, the universe and everything',
  '11:11': 'make a wish',
  '11:59': 'one minute to noon: just in time',
  '12:21': 'a palindrome: it reads the same backwards',
  '12:34': 'one, two, three, four',
  '13:31': 'a palindrome: it reads the same backwards',
  '13:37': '1337, "leet": how hackers spell elite',
  '14:41': 'a palindrome: it reads the same backwards',
  '15:14': '3:14 in the afternoon: pi',
  '15:51': 'a palindrome: it reads the same backwards',
};

const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const toMinutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

// `count` sorted times, each at least `gap` minutes after the last, never on a
// quarter hour (a post at 10:30 looks scheduled; one at 10:37 looks typed).
// Even spread: pick offsets in the free minutes, sort them, then add i * gap.
function randomTimes(count, gap = 20, rand = randomInt) {
  const slack = TO - FROM - (count - 1) * gap;
  if (slack < 0) throw new Error(`${count} times ${gap} minutes apart do not fit between ${hhmm(FROM)} and ${hhmm(TO)}. Lower the count or --gap.`);
  for (let tries = 0; tries < 1000; tries += 1) {
    const offsets = Array.from({ length: count }, () => rand(slack + 1)).sort((a, b) => a - b);
    const times = offsets.map((o, i) => FROM + o + i * gap);
    if (times.every((t) => t % 15 !== 0)) return times.map(hhmm);
  }
  throw new Error('Could not avoid quarter hours with this gap. Try a smaller --gap.');
}

// `count` different times from MEANINGS, sorted.
function meaningTimes(count, rand = randomInt) {
  const keys = Object.keys(MEANINGS);
  if (count > keys.length) throw new Error(`There are only ${keys.length} times with a meaning.`);
  for (let i = keys.length - 1; i > 0; i -= 1) {
    const j = rand(i + 1);
    [keys[i], keys[j]] = [keys[j], keys[i]];
  }
  return keys.slice(0, count).sort((a, b) => toMinutes(a) - toMinutes(b));
}

// CET in winter, CEST in summer: the label Slack's scheduler means on a Dutch Mac.
function zoneName(date = new Date()) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', timeZoneName: 'short' })
    .formatToParts(date).find((p) => p.type === 'timeZoneName').value;
}

module.exports = { FROM, TO, MEANINGS, hhmm, randomTimes, meaningTimes, zoneName };
