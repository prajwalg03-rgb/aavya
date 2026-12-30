import sanskrit from '../data/gita-sanskrit.json';
import type { CalendarDate, StageId, Verse } from '../data/types';
import { versesByStage } from '../data/verses';
import { daysBetween } from './dates';

const FIRST_DAY: CalendarDate = '2027-01-01';
const lines: Partial<Record<string, string[]>> = sanskrit;

/** The same verse all day for everyone in a life stage, moving on at midnight and starting over after the last. */
export function verseForDay(stage: StageId, today: CalendarDate): Verse {
  const verses = versesByStage[stage];
  const day = daysBetween(FIRST_DAY, today) % verses.length;
  return verses[(day + verses.length) % verses.length];
}

/** The two halves of the verse in Devanagari, without the dandas. */
export function sanskritLines(ref: string): string[] {
  const found = lines[ref];
  if (!found) throw new Error(`No Sanskrit for Gita ${ref}`);
  return found;
}
