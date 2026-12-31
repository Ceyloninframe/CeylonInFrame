// Checks the MONTHS data in index.html against the printed calendar. Run: node check-calendar.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const at = p => new URL(p, import.meta.url);
const html = readFileSync(at('index.html'), 'utf8');
const MONTHS = new Function(`return ${html.match(/const MONTHS = (\[[\s\S]*?\n    \]);/)[1]}`)();

// Day and weekday column of every gold circle, read from the PDF pages.
const PRINTED = [
  '15 Fri, 22 Fri', '4 Thu, 20 Sat', '6 Sat, 10 Wed, 22 Mon, 26 Fri', '13 Tue, 14 Wed, 20 Tue',
  '1 Sat, 17 Mon, 19 Wed, 20 Thu', '18 Fri', '18 Sun', '15 Sun, 16 Mon', '15 Wed', '15 Fri, 28 Thu', '13 Sat', '13 Mon, 25 Sat',
];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

assert.equal(MONTHS.length, 12);
MONTHS.forEach((m, i) => {
  const dates = m.holidays.map(([day]) => `${day} ${WEEKDAYS[new Date(2027, i, day).getDay()]}`).join(', ');
  assert.equal(dates, PRINTED[i], m.name);
  assert.equal(m.holidays.filter(h => h[2]).length, 1, `${m.name} should have one Poya day`);
  for (const [, name, poya] of m.holidays) assert.equal(/Full Moon Poya/.test(name), !!poya, name);
  const n = String(i + 1).padStart(2, '0');
  for (const f of [`${n}.webp`, `${n}-thumb.webp`]) assert.ok(existsSync(at(`images/calendar/${f}`)), f);
});
assert.equal(MONTHS.flatMap(m => m.holidays).length, 25);
for (const [, src] of html.matchAll(/(?:src|href)="((?:images|assets)\/[^"$]+)"/g)) assert.ok(existsSync(at(src)), src);
console.log('Calendar data OK: 12 months, 25 holidays, 12 Poya days, all files present.');
