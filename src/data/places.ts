import type { Localized } from './types';

export type Place = {
  id: string;
  name: Localized;
  latitude: number;
  longitude: number;
  /** Hours ahead of UTC, for places whose clocks never change. */
  utcOffset?: number;
  /** Zone name, for places whose clocks move in summer. */
  timeZone?: string;
};

const INDIA = 5.5;

/** Where the Panchanga can be worked out for. The first is used until the reader chooses. */
export const places: Place[] = [
  { id: 'bengaluru', name: { kn: 'ಬೆಂಗಳೂರು', hi: 'बेंगलुरु', en: 'Bengaluru' }, latitude: 12.9716, longitude: 77.5946, utcOffset: INDIA },
  { id: 'mysuru', name: { kn: 'ಮೈಸೂರು', hi: 'मैसूरु', en: 'Mysuru' }, latitude: 12.2958, longitude: 76.6394, utcOffset: INDIA },
  { id: 'mangaluru', name: { kn: 'ಮಂಗಳೂರು', hi: 'मंगलुरु', en: 'Mangaluru' }, latitude: 12.9141, longitude: 74.856, utcOffset: INDIA },
  { id: 'hubballi', name: { kn: 'ಹುಬ್ಬಳ್ಳಿ', hi: 'हुब्बल्ली', en: 'Hubballi' }, latitude: 15.3647, longitude: 75.124, utcOffset: INDIA },
  { id: 'chennai', name: { kn: 'ಚೆನ್ನೈ', hi: 'चेन्नई', en: 'Chennai' }, latitude: 13.0827, longitude: 80.2707, utcOffset: INDIA },
  { id: 'hyderabad', name: { kn: 'ಹೈದರಾಬಾದ್', hi: 'हैदराबाद', en: 'Hyderabad' }, latitude: 17.385, longitude: 78.4867, utcOffset: INDIA },
  { id: 'mumbai', name: { kn: 'ಮುಂಬೈ', hi: 'मुंबई', en: 'Mumbai' }, latitude: 19.076, longitude: 72.8777, utcOffset: INDIA },
  { id: 'delhi', name: { kn: 'ದೆಹಲಿ', hi: 'दिल्ली', en: 'Delhi' }, latitude: 28.6139, longitude: 77.209, utcOffset: INDIA },
  { id: 'dubai', name: { kn: 'ದುಬೈ', hi: 'दुबई', en: 'Dubai' }, latitude: 25.2048, longitude: 55.2708, utcOffset: 4 },
  { id: 'london', name: { kn: 'ಲಂಡನ್', hi: 'लंदन', en: 'London' }, latitude: 51.5074, longitude: -0.1278, timeZone: 'Europe/London' },
  { id: 'new-york', name: { kn: 'ನ್ಯೂಯಾರ್ಕ್', hi: 'न्यूयॉर्क', en: 'New York' }, latitude: 40.7128, longitude: -74.006, timeZone: 'America/New_York' },
  { id: 'san-francisco', name: { kn: 'ಸ್ಯಾನ್ ಫ್ರಾನ್ಸಿಸ್ಕೊ', hi: 'सैन फ़्रांसिस्को', en: 'San Francisco' }, latitude: 37.7749, longitude: -122.4194, timeZone: 'America/Los_Angeles' },
  { id: 'toronto', name: { kn: 'ಟೊರೊಂಟೊ', hi: 'टोरंटो', en: 'Toronto' }, latitude: 43.6532, longitude: -79.3832, timeZone: 'America/Toronto' },
  { id: 'sydney', name: { kn: 'ಸಿಡ್ನಿ', hi: 'सिडनी', en: 'Sydney' }, latitude: -33.8688, longitude: 151.2093, timeZone: 'Australia/Sydney' },
];

export function inIndia(place: Place): boolean {
  return place.utcOffset === INDIA;
}
