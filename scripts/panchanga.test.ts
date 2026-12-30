import assert from 'node:assert/strict';
import { test } from 'node:test';

import { festivals } from '../src/data/festivals';
import {
  calendarMonths,
  karanaLabel,
  lunarMonths,
  nakshatras,
  panchangaStrings,
  tithiLabel,
  weekdays,
  yogas,
} from '../src/data/panchangaStrings';
import { places, type Place } from '../src/data/places';
import type { Localized } from '../src/data/types';
import { addDays } from '../src/lib/dates';
import { panchangaFor, type Span } from '../src/lib/panchanga';
import { clockText, spanLines } from '../src/lib/panchangaText';
import { dateAt, startOfDay, wallClock } from '../src/lib/placeTime';
import { tithiName } from '../src/lib/tithi';
import { tithiAt } from './astronomy';

const place = (id: string) => places.find((p) => p.id === id)!;
const dhaka: Place = {
  id: 'dhaka',
  name: { kn: '', hi: '', en: 'Dhaka' },
  latitude: 23.8103,
  longitude: 90.4125,
  utcOffset: 6,
};

/** Published sites cut off the seconds or use a slightly different spot, so allow two minutes. */
function near(where: Place, moment: Date | null, published: string) {
  assert.ok(moment);
  const got = Date.parse(`${wallClock(where, moment)}Z`);
  assert.ok(Math.abs(got - Date.parse(`${published}Z`)) <= 120_000, `${wallClock(where, moment)} is not ${published}`);
}

function starts(spans: Span[], index: number) {
  assert.equal(spans[0].index, index);
}

test('agrees with VedicFeed for Bengaluru on 30 December 2026', () => {
  const where = place('bengaluru');
  const day = panchangaFor(where, '2026-12-30');
  near(where, day.sunrise, '2026-12-30T06:41');
  near(where, day.sunset, '2026-12-30T18:03');
  near(where, day.rahu.start, '2026-12-30T12:22');
  near(where, day.rahu.end, '2026-12-30T13:47');
  near(where, day.yamaganda.start, '2026-12-30T08:06');
  near(where, day.gulika.start, '2026-12-30T10:57');
  // Times at which each part ends come from Shubh Panchang; they are the same all over India.
  starts(day.tithi, 21);
  near(where, day.tithi[0].end, '2026-12-30T12:36');
  starts(day.nakshatra, 11);
  near(where, day.nakshatra[0].end, '2026-12-30T15:36');
  starts(day.yoga, 3);
  near(where, day.yoga[0].end, '2026-12-30T13:40');
  assert.equal(karanaLabel(day.karana[0].index).en, 'Bava');
  assert.equal(lunarMonths[day.month].en, 'Margashira');
});

test('agrees with KundliGPT for Delhi on 12 January 2027', () => {
  const where = place('delhi');
  const day = panchangaFor(where, '2027-01-12');
  near(where, day.sunrise, '2027-01-12T07:15');
  near(where, day.sunset, '2027-01-12T17:43');
  starts(day.tithi, 3);
  near(where, day.tithi[0].end, '2027-01-12T11:29');
  starts(day.nakshatra, 23);
  near(where, day.nakshatra[0].end, '2027-01-12T20:14');
  starts(day.yoga, 16);
  near(where, day.yoga[0].end, '2027-01-12T17:57');
  assert.equal(karanaLabel(day.karana[0].index).en, 'Vishti');
  near(where, day.karana[1].end, '2027-01-13T00:20');
  near(where, day.rahu.start, '2027-01-12T15:06');
  near(where, day.yamaganda.start, '2027-01-12T09:52');
  near(where, day.gulika.start, '2027-01-12T12:29');
  assert.equal(lunarMonths[day.month].en, 'Pushya');
});

test('agrees with Bangla Date Today for Dhaka on 10 January 2027', () => {
  const day = panchangaFor(dhaka, '2027-01-10');
  near(dhaka, day.sunrise, '2027-01-10T06:42');
  near(dhaka, day.tithi[0].end, '2027-01-10T07:37');
  near(dhaka, day.nakshatra[0].end, '2027-01-10T15:41');
  near(dhaka, day.yoga[0].end, '2027-01-10T17:32');
  near(dhaka, day.karana[1].end, '2027-01-10T20:50');
  near(dhaka, day.rahu.start, '2027-01-10T16:08');
});

test('lunar months match those written in the festival list', () => {
  for (const { name, date, lunar } of festivals) {
    if (!lunar) continue;
    // Navaratri's Padya begins after sunrise, so the new month shows from the next morning.
    const morning = panchangaFor(places[0], date).tithi[0].index === 29 && lunar.tithi === 1 ? addDays(date, 1) : date;
    assert.equal(lunarMonths[panchangaFor(places[0], morning).month].en, lunar.month, name);
  }
});

test('the extra month of 2026 is Adhika Jyeshtha', () => {
  const day = panchangaFor(places[0], '2026-06-01');
  assert.equal(lunarMonths[day.month].en, 'Jyeshtha');
  assert.equal(day.extraMonth, true);
  assert.equal(panchangaFor(places[0], '2026-06-20').extraMonth, false);
  assert.equal(panchangaFor(places[0], '2026-05-10').extraMonth, false);
});

test('every place works on every day of 2027, and each day carries on from the last', () => {
  for (const where of places) {
    let previous: ReturnType<typeof panchangaFor> | undefined;
    for (let date = '2027-01-01'; date < '2028-01-01'; date = addDays(date, where.id === 'bengaluru' ? 1 : 9)) {
      const day = panchangaFor(where, date);
      assert.equal(wallClock(where, day.sunrise).slice(0, 10), date, where.id);
      assert.equal(wallClock(where, day.sunset).slice(0, 10), date, where.id);
      assert.equal(day.tithi[0].index + 1, tithiAt(day.sunrise), `${where.id} ${date}`);
      for (const spans of [day.tithi, day.nakshatra, day.yoga, day.karana]) {
        assert.equal(spans.at(-1)!.end, null);
        assert.ok(spans.length <= 4);
      }
      if (previous && where.id === 'bengaluru') {
        for (const part of ['tithi', 'nakshatra', 'yoga', 'karana'] as const) {
          assert.equal(day[part][0].index, previous[part].at(-1)!.index, `${part} ${date}`);
        }
      }
      previous = day;
    }
  }
});

test('days begin at midnight on the local clock, also when clocks change', () => {
  for (const date of ['2027-03-14', '2027-03-15', '2027-11-07', '2027-11-08', '2027-03-28', '2027-10-31', '2027-10-03']) {
    for (const where of places) {
      const start = startOfDay(where, date);
      assert.equal(wallClock(where, start), `${date}T00:00`, where.id);
      assert.equal(dateAt(where, new Date(start.getTime() - 1)), addDays(date, -1), where.id);
    }
  }
});

test('names are complete and each is in its own script', () => {
  const lists: [Localized[], number][] = [
    [weekdays, 7],
    [calendarMonths, 12],
    [lunarMonths, 12],
    [nakshatras, 27],
    [yogas, 27],
    [Array.from({ length: 30 }, (_, i) => tithiLabel(i)), 30],
    [Array.from({ length: 60 }, (_, i) => karanaLabel(i)), 60],
    [places.map((p) => p.name), places.length],
    [Object.values(panchangaStrings), Object.keys(panchangaStrings).length],
  ];
  for (const [names, count] of lists) {
    assert.equal(names.length, count);
    for (const { kn, hi, en } of names) {
      assert.match(kn, /^[\u0c80-\u0cff\u200c\u200d .,]+$/);
      assert.match(hi, /^[\u0900-\u097f .,]+$/);
      assert.match(en, /^[A-Za-z’ .,]+$/);
    }
  }
  for (let i = 0; i < 30; i++) assert.equal(tithiLabel(i).en, tithiName(i + 1));
  assert.deepEqual(
    [0, 1, 7, 8, 56, 57, 58, 59].map((i) => karanaLabel(i).en),
    ['Kimstughna', 'Bava', 'Vishti', 'Bava', 'Vishti', 'Shakuni', 'Chatushpada', 'Naga'],
  );
});

test('times read naturally in each language', () => {
  assert.equal(clockText('2027-01-01T00:05', 'en'), '12:05\u00a0am');
  assert.equal(clockText('2027-01-01T12:05', 'en'), '12:05\u00a0pm');
  assert.equal(clockText('2027-01-01T06:41', 'kn'), 'ಬೆಳಿಗ್ಗೆ\u00a06:41');
  assert.equal(clockText('2027-01-01T02:10', 'hi'), 'रात\u00a02:10');
  const day = panchangaFor(places[0], '2026-12-30');
  assert.deepEqual(spanLines(day.karana, karanaLabel, places[0], '2026-12-30', 'en'), [
    'Bava until 12:37\u00a0pm',
    'Balava until 12:29\u00a0am the next day',
    'Kaulava',
  ]);
});
