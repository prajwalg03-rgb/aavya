import type { CalendarDate, Festival } from '../data/types';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DAY_MS = 24 * 60 * 60 * 1000;

/** UTC is used only as a neutral ruler, so a phone's time zone can never shift a festival. */
function toUtc(date: CalendarDate): number {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

export function toCalendarDate(now: Date): CalendarDate {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function dayOfMonth(date: CalendarDate): number {
  return Number(date.slice(8));
}

export function monthName(date: CalendarDate): string {
  return MONTHS[Number(date.slice(5, 7)) - 1];
}

/** 0 is Sunday. */
export function weekdayIndex(date: CalendarDate): number {
  return new Date(toUtc(date)).getUTCDay();
}

export function weekday(date: CalendarDate): string {
  return WEEKDAYS[weekdayIndex(date)];
}

export function shortDate(date: CalendarDate): string {
  return `${dayOfMonth(date)} ${monthName(date).slice(0, 3)}`;
}

export function longDate(date: CalendarDate): string {
  return `${weekday(date)}, ${dayOfMonth(date)} ${monthName(date)} ${date.slice(0, 4)}`;
}

export function daysBetween(from: CalendarDate, to: CalendarDate): number {
  return Math.round((toUtc(to) - toUtc(from)) / DAY_MS);
}

export function addDays(date: CalendarDate, days: number): CalendarDate {
  return new Date(toUtc(date) + days * DAY_MS).toISOString().slice(0, 10);
}

export function countdown(from: CalendarDate, to: CalendarDate): string {
  const days = daysBetween(from, to);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return days > 1 ? `In ${days} days` : 'Past';
}

export function nextFestival(all: Festival[], today: CalendarDate): Festival | undefined {
  return all.find((festival) => festival.date >= today);
}

export function groupByMonth(all: Festival[]): { title: string; data: Festival[] }[] {
  const groups: { title: string; data: Festival[] }[] = [];
  for (const festival of all) {
    const title = monthName(festival.date);
    const last = groups.at(-1);
    if (last?.title === title) last.data.push(festival);
    else groups.push({ title, data: [festival] });
  }
  return groups;
}
