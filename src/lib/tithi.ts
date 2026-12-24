import type { LunarDay } from '../data/types';

const NAMES = [
  'Padya',
  'Bidige',
  'Tadige',
  'Chaturthi',
  'Panchami',
  'Shashti',
  'Saptami',
  'Ashtami',
  'Navami',
  'Dashami',
  'Ekadashi',
  'Dwadashi',
  'Trayodashi',
  'Chaturdashi',
];

export function tithiName(tithi: number): string {
  if (tithi === 15) return 'Hunnime';
  if (tithi === 30) return 'Amavasya';
  return NAMES[(tithi - 1) % 15];
}

export function describeLunarDay({ month, tithi }: LunarDay): string {
  if (tithi === 15) return `${month} Hunnime, full moon`;
  if (tithi === 30) return `${month} Amavasya, new moon`;
  const half = tithi < 15 ? 'shukla' : 'krishna';
  return `${month} ${half} ${tithiName(tithi)}, ${tithi < 15 ? 'waxing' : 'waning'} moon`;
}

/** Outline of the lit part of the moon, centred on 0,0. Null at new moon. */
export function litMoonPath(tithi: number, radius: number): string | null {
  if (tithi === 30) return null;
  const waxing = tithi <= 15;
  const daysFromNew = waxing ? tithi : 30 - tithi + 1;
  const angle = tithi === 15 ? Math.PI : ((daysFromNew * 12 - 6) * Math.PI) / 180;
  const bulge = Math.abs(Math.cos(angle)) * radius;
  const gibbous = Math.cos(angle) < 0;
  const outerSweep = waxing ? 1 : 0;
  const innerSweep = gibbous === waxing ? 1 : 0;
  return (
    `M0 ${-radius}A${radius} ${radius} 0 0 ${outerSweep} 0 ${radius}` +
    `A${bulge.toFixed(3)} ${radius} 0 0 ${innerSweep} 0 ${-radius}Z`
  );
}
