import assert from 'node:assert/strict';
import { test } from 'node:test';

import { festivals } from '../src/data/festivals';
import { kitById, kits } from '../src/data/kits';
import times from '../src/data/tithi-times.json';
import {
  countdown,
  daysBetween,
  groupByMonth,
  nextFestival,
  toCalendarDate,
  weekday,
} from '../src/lib/dates';
import { formatInr } from '../src/lib/price';
import { litMoonPath, tithiName } from '../src/lib/tithi';
import { riteMoment, tithiAt, tithiWindow, toIst } from './astronomy';

test('every festival falls on its tithi in Bengaluru', () => {
  for (const { name, date, lunar } of festivals) {
    if (lunar) assert.equal(tithiAt(riteMoment(date, lunar.observedAt)), lunar.tithi, name);
  }
});

test('the tithi times shown in the app are up to date', () => {
  const shown: Record<string, { start: string; end: string }> = times;
  for (const { id, date, lunar } of festivals) {
    if (!lunar) continue;
    const { start, end } = tithiWindow(riteMoment(date, lunar.observedAt));
    assert.deepEqual(shown[id], { start: toIst(start), end: toIst(end) }, `${id}: run npm run generate`);
  }
});

test('Varamahalakshmi is the last Friday up to the Shravana full moon', () => {
  const vrata = festivals.find((f) => f.id === 'varamahalakshmi')!;
  assert.equal(weekday(vrata.date), 'Friday');
  assert.ok(vrata.lunar!.tithi <= 15);
  assert.ok(tithiAt(riteMoment('2027-08-20', 'sunrise')) > 15);
});

test('festivals are in date order, in 2027, with unique ids and sources', () => {
  const dates = festivals.map((f) => f.date);
  assert.deepEqual(dates, [...dates].sort());
  assert.ok(dates.every((date) => date.startsWith('2027-')));
  assert.equal(new Set(festivals.map((f) => f.id)).size, festivals.length);
  assert.ok(festivals.every((f) => f.sources.length > 0));
});

test('every festival has a kit and every kit has a festival', () => {
  for (const f of festivals) assert.ok(kitById(f.kitId), f.name);
  for (const kit of kits) {
    assert.ok(
      festivals.some((f) => f.kitId === kit.id),
      kit.name,
    );
    assert.ok(kit.priceInr > 0 && kit.packed.length > 0 && kit.fresh.length > 0, kit.name);
  }
});

test('the next festival includes today and ends after the last one', () => {
  assert.equal(nextFestival(festivals, '2026-12-24')?.id, 'makara-sankranti');
  assert.equal(nextFestival(festivals, '2027-01-15')?.id, 'makara-sankranti');
  assert.equal(nextFestival(festivals, '2027-01-16')?.id, 'ratha-saptami');
  assert.equal(nextFestival(festivals, '2027-12-31'), undefined);
});

test('countdown', () => {
  assert.equal(countdown('2027-09-04', '2027-09-04'), 'Today');
  assert.equal(countdown('2027-09-03', '2027-09-04'), 'Tomorrow');
  assert.equal(countdown('2026-12-24', '2027-01-15'), 'In 22 days');
  assert.equal(countdown('2027-09-05', '2027-09-04'), 'Past');
  assert.equal(daysBetween('2027-03-01', '2027-04-01'), 31);
});

test('dates use the phone’s own day', () => {
  assert.equal(toCalendarDate(new Date(2027, 0, 5, 23, 59)), '2027-01-05');
});

test('months group in order', () => {
  const groups = groupByMonth(festivals);
  assert.equal(groups[0].title, 'January');
  assert.equal(groups.flatMap((g) => g.data).length, festivals.length);
});

test('prices use Indian grouping', () => {
  assert.equal(formatInr(499), '₹499');
  assert.equal(formatInr(1299), '₹1,299');
  assert.equal(formatInr(125000), '₹1,25,000');
  assert.equal(formatInr(1005), '₹1,005');
});

test('tithi names and moon shapes', () => {
  assert.equal(tithiName(4), 'Chaturthi');
  assert.equal(tithiName(23), 'Ashtami');
  assert.equal(litMoonPath(30, 10), null);
  assert.notEqual(litMoonPath(4, 10), litMoonPath(26, 10));
});
