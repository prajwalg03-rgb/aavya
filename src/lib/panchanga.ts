import * as Astronomy from 'astronomy-engine';

import type { Place } from '../data/places';
import type { CalendarDate } from '../data/types';
import { addDays, weekdayIndex } from './dates';
import { startOfDay } from './placeTime';

/** One stretch of a tithi, nakshatra, yoga or karana. `end` is null when it outlasts the day. */
export type Span = { index: number; end: Date | null };
export type Period = { start: Date; end: Date };

export type Panchanga = {
  sunrise: Date;
  sunset: Date;
  /** 0 is Chaitra. Months run from new moon to new moon, as in Karnataka. */
  month: number;
  /** An extra month, added when the sun changes no sign between two new moons. */
  extraMonth: boolean;
  /** Each list runs from sunrise to the next sunrise. Indexes start at 0. */
  tithi: Span[];
  nakshatra: Span[];
  yoga: Span[];
  /** Half tithis, 0 to 59. */
  karana: Span[];
  rahu: Period;
  yamaganda: Period;
  gulika: Period;
};

const DAY = 24 * 60 * 60 * 1000;
const NAKSHATRA = 360 / 27;

/** Which eighth of the daylight each period takes, Sunday first, counted from 0. */
const RAHU = [7, 1, 6, 4, 5, 3, 2];
const YAMAGANDA = [4, 3, 2, 1, 0, 6, 5];
const GULIKA = [6, 5, 4, 3, 2, 1, 0];

const turn = (angle: number) => ((angle % 360) + 360) % 360;

/**
 * Lahiri ayanamsa, the gap between the tropical and the Indian zodiac, in degrees.
 * 23.85709 at J2000 plus precession. The library's longitudes include nutation, so it is added here.
 */
function ayanamsa(time: Astronomy.AstroTime): number {
  const centuries = time.tt / 36525;
  const precession = 5028.796195 * centuries + 1.1054348 * centuries * centuries;
  return 23.85709 + (precession + Astronomy.e_tilt(time).dpsi) / 3600;
}

const sunLongitude = (time: Astronomy.AstroTime) => Astronomy.SunPosition(time).elon;
const moonLongitude = (time: Astronomy.AstroTime) => Astronomy.EclipticGeoMoon(time).lon;

const elongation = (time: Astronomy.AstroTime) => turn(moonLongitude(time) - sunLongitude(time));
const siderealMoon = (time: Astronomy.AstroTime) => turn(moonLongitude(time) - ayanamsa(time));
const sunPlusMoon = (time: Astronomy.AstroTime) =>
  turn(sunLongitude(time) + moonLongitude(time) - 2 * ayanamsa(time));

function spans(angle: (time: Astronomy.AstroTime) => number, step: number, from: Date, to: Date): Span[] {
  const count = Math.round(360 / step);
  const found: Span[] = [];
  let index = Math.floor(angle(Astronomy.MakeTime(from)) / step) % count;
  let start = from;
  for (;;) {
    const target = (index + 1) * step;
    const end = Astronomy.Search(
      (time) => turn(angle(time) - target + 180) - 180,
      Astronomy.MakeTime(start),
      Astronomy.MakeTime(new Date(start.getTime() + 1.5 * DAY)),
    );
    if (!end) throw new Error(`No boundary after ${start.toISOString()}`);
    if (end.date >= to) return [...found, { index, end: null }];
    found.push({ index, end: end.date });
    index = (index + 1) % count;
    start = end.date;
  }
}

function sunEvent(place: Place, direction: 1 | -1, from: Date): Date {
  const observer = new Astronomy.Observer(place.latitude, place.longitude, 0);
  const event = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, direction, from, 1);
  if (!event) throw new Error(`No sunrise or sunset in ${place.id} after ${from.toISOString()}`);
  return event.date;
}

function lunarMonth(sunrise: Date): { month: number; extraMonth: boolean } {
  const age = (elongation(Astronomy.MakeTime(sunrise)) / 360) * 29.53 * DAY;
  const near = new Date(sunrise.getTime() - age - 2 * DAY);
  const start = Astronomy.SearchMoonPhase(0, near, 4);
  const end = start && Astronomy.SearchMoonPhase(0, start.AddDays(27), 5);
  if (!start || !end) throw new Error(`No new moon near ${sunrise.toISOString()}`);
  const sign = (time: Astronomy.AstroTime) => Math.floor(turn(sunLongitude(time) - ayanamsa(time)) / 30);
  return { month: (sign(start) + 1) % 12, extraMonth: sign(start) === sign(end) };
}

export function panchangaFor(place: Place, date: CalendarDate): Panchanga {
  const sunrise = sunEvent(place, 1, startOfDay(place, date));
  const sunset = sunEvent(place, -1, sunrise);
  const nextSunrise = sunEvent(place, 1, startOfDay(place, addDays(date, 1)));

  const eighth = (sunset.getTime() - sunrise.getTime()) / 8;
  const weekday = weekdayIndex(date);
  const period = (part: number): Period => ({
    start: new Date(sunrise.getTime() + part * eighth),
    end: new Date(sunrise.getTime() + (part + 1) * eighth),
  });

  return {
    sunrise,
    sunset,
    ...lunarMonth(sunrise),
    tithi: spans(elongation, 12, sunrise, nextSunrise),
    nakshatra: spans(siderealMoon, NAKSHATRA, sunrise, nextSunrise),
    yoga: spans(sunPlusMoon, NAKSHATRA, sunrise, nextSunrise),
    karana: spans(elongation, 6, sunrise, nextSunrise),
    rahu: period(RAHU[weekday]),
    yamaganda: period(YAMAGANDA[weekday]),
    gulika: period(GULIKA[weekday]),
  };
}
