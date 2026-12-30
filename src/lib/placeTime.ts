import type { Place } from '../data/places';
import type { CalendarDate } from '../data/types';

const MINUTE = 60_000;
const formats = new Map<string, Intl.DateTimeFormat>();

/** Hermes has no DateTimeFormat.formatToParts, so the digits are read out of the plain text. */
function zoneOffsetMs(timeZone: string, moment: Date): number {
  let format = formats.get(timeZone);
  if (!format) {
    format = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
    formats.set(timeZone, format);
  }
  const [month, day, year, hour, minute] = format.format(moment).match(/\d+/g)!.map(Number);
  const wall = Date.UTC(year, month - 1, day, hour % 24, minute);
  return wall - Math.floor(moment.getTime() / MINUTE) * MINUTE;
}

function offsetMs(place: Place, moment: Date): number {
  return place.timeZone ? zoneOffsetMs(place.timeZone, moment) : (place.utcOffset ?? 0) * 60 * MINUTE;
}

/** The clock at a place, to the nearest minute: YYYY-MM-DDTHH:MM. */
export function wallClock(place: Place, moment: Date): string {
  return new Date(moment.getTime() + offsetMs(place, moment) + MINUTE / 2).toISOString().slice(0, 16);
}

export function dateAt(place: Place, moment: Date): CalendarDate {
  return new Date(moment.getTime() + offsetMs(place, moment)).toISOString().slice(0, 10);
}

/** The moment a calendar date begins at a place. */
export function startOfDay(place: Place, date: CalendarDate): Date {
  const asUtc = Date.parse(`${date}T00:00:00Z`);
  const guess = new Date(asUtc - offsetMs(place, new Date(asUtc)));
  return new Date(asUtc - offsetMs(place, guess));
}
