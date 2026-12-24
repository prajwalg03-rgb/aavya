import * as Astronomy from 'astronomy-engine';

import type { CalendarDate, RiteTime } from '../src/data/types';

const bengaluru = new Astronomy.Observer(12.9716, 77.5946, 900);
const HOUR = 60 * 60 * 1000;

function sunEvent(direction: 1 | -1, from: Date): Date {
  const event = Astronomy.SearchRiseSet(Astronomy.Body.Sun, bengaluru, direction, from, 1);
  if (!event) throw new Error(`No sunrise or sunset after ${from.toISOString()}`);
  return event.date;
}

export function riteMoment(date: CalendarDate, at: RiteTime): Date {
  const start = new Date(`${date}T00:00:00+05:30`);
  const sunrise = sunEvent(1, start);
  const sunset = sunEvent(-1, start);
  switch (at) {
    case 'sunrise':
      return sunrise;
    case 'sunset':
      return sunset;
    case 'noon':
      return new Date((sunrise.getTime() + sunset.getTime()) / 2);
    case 'midnight': {
      const nextSunrise = sunEvent(1, new Date(start.getTime() + 24 * HOUR));
      return new Date((sunset.getTime() + nextSunrise.getTime()) / 2);
    }
  }
}

/** Tithi number, 1 to 30: each is 12 degrees of the moon moving ahead of the sun. */
export function tithiAt(moment: Date): number {
  return Math.floor(Astronomy.PairLongitude(Astronomy.Body.Moon, Astronomy.Body.Sun, moment) / 12) + 1;
}

export function tithiWindow(moment: Date): { start: Date; end: Date } {
  const tithi = tithiAt(moment);
  const end = Astronomy.SearchMoonPhase((tithi * 12) % 360, moment, 2);
  const start = Astronomy.SearchMoonPhase((tithi - 1) * 12, new Date(moment.getTime() - 30 * HOUR), 2);
  if (!start || !end) throw new Error(`No tithi boundary near ${moment.toISOString()}`);
  return { start: start.date, end: end.date };
}

/** Local India time as YYYY-MM-DDTHH:MM. */
export function toIst(moment: Date): string {
  return new Date(moment.getTime() + 5.5 * HOUR + 30_000).toISOString().slice(0, 16);
}
