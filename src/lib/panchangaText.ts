import { calendarMonths } from '../data/panchangaStrings';
import type { Place } from '../data/places';
import type { CalendarDate, Language, Localized } from '../data/types';
import type { Period, Span } from './panchanga';
import { wallClock } from './placeTime';

/** Kannada and Hindi name the part of the day instead of using am and pm. */
const DAY_PARTS: { from: number; kn: string; hi: string }[] = [
  { from: 20, kn: 'ರಾತ್ರಿ', hi: 'रात' },
  { from: 16, kn: 'ಸಂಜೆ', hi: 'शाम' },
  { from: 12, kn: 'ಮಧ್ಯಾಹ್ನ', hi: 'दोपहर' },
  { from: 4, kn: 'ಬೆಳಿಗ್ಗೆ', hi: 'सुबह' },
  { from: 0, kn: 'ರಾತ್ರಿ', hi: 'रात' },
];

/** Keeps each time on one line. */
const NBSP = '\u00a0';

/** `time` is a clock reading written YYYY-MM-DDTHH:MM. */
export function clockText(time: string, language: Language): string {
  const hour = Number(time.slice(11, 13));
  const digits = `${hour % 12 || 12}:${time.slice(14, 16)}`;
  if (language === 'en') return `${digits}${NBSP}${hour < 12 ? 'am' : 'pm'}`;
  return `${DAY_PARTS.find(({ from }) => hour >= from)![language]}${NBSP}${digits}`;
}

export function dateText(date: CalendarDate, language: Language): string {
  return `${Number(date.slice(8))} ${calendarMonths[Number(date.slice(5, 7)) - 1][language]} ${date.slice(0, 4)}`;
}

export function periodText({ start, end }: Period, place: Place, language: Language): string {
  const [from, to] = [start, end].map((moment) => clockText(wallClock(place, moment), language));
  return language === 'en' ? `${from} to ${to}` : `${from} – ${to}`;
}

/** One line for each stretch: "Saptami until 12:37 pm", then "Ashtami". */
export function spanLines(
  spans: Span[],
  name: (index: number) => Localized,
  place: Place,
  date: CalendarDate,
  language: Language,
): string[] {
  return spans.map(({ index, end }) => {
    const label = name(index)[language];
    if (!end) return label;
    const time = wallClock(place, end);
    const clock = clockText(time, language);
    const overnight = time.slice(0, 10) !== date;
    if (language === 'kn') return `${label}, ${overnight ? 'ಮರುದಿನ ' : ''}${clock}${NBSP}ರವರೆಗೆ`;
    if (language === 'hi') return `${label}, ${overnight ? 'अगले दिन ' : ''}${clock}${NBSP}तक`;
    return `${label} until ${clock}${overnight ? ' the next day' : ''}`;
  });
}
