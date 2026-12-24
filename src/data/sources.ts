import type { SourceId } from './types';

export const sources: Record<SourceId, { name: string; url: string }> = {
  karnatakaHolidays: {
    name: 'Karnataka 2027 holiday list (DPAR 12 HHL 2026), as reported by News Karnataka',
    url: 'https://newskarnataka.com/s/nfcmdd',
  },
  hindupad: { name: 'HinduPad', url: 'https://hindupad.com/hindu-festivals-2027/' },
  hinduBlog: {
    name: 'Hindu Blog',
    url: 'https://www.hindu-blog.com/2026/10/hindu-festivals-2027-calendar-important.html',
  },
  panchangamDaily: {
    name: 'Panchangam Daily, Kannada calendar',
    url: 'https://www.panchangamdaily.com/kannada-panchanga/2027',
  },
  drikCalifornia: {
    name: 'Drik Panchang, computed for Lancaster, California',
    url: 'https://www.drikpanchang.com/kannada/calendar/kannada-calendar.html?year=2027',
  },
  divineHindu: {
    name: 'Divine Hindu, on Ayudha Puja by state',
    url: 'https://www.divinehindu.in/blogs/news/ayudha-puja-2026',
  },
  karnatakaCalendar: {
    name: 'Karnataka Calendar, Mysuru Dasara',
    url: 'https://karnatakacalendar.in/mysuru-dasara-2027/',
  },
  prokerala: {
    name: 'Prokerala',
    url: 'https://www.prokerala.com/festivals/subrahmanya-sashti.html',
  },
  dharmayana: {
    name: 'Dharmayana',
    url: 'https://dharmayana.in/festivals/bheemana-amavasya',
  },
  hinduTone: {
    name: 'HinduTone',
    url: 'https://hindutone.com/festivals/krishna-janmashtami-2027/',
  },
  daanyam: {
    name: 'Daanyam, Diwali in Bengaluru',
    url: 'https://daanyam.in/global-hindu-festival-timings/diwali-2027/bengaluru',
  },
};
