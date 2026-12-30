import type { Language, Localized, StageId } from './types';

/** Each language named in its own script, in the order the switch shows them. */
export const languages: { id: Language; name: string; spoken: string }[] = [
  { id: 'kn', name: 'ಕನ್ನಡ', spoken: 'Kannada' },
  { id: 'hi', name: 'हिन्दी', spoken: 'Hindi' },
  { id: 'en', name: 'English', spoken: 'English' },
];

export const stages: { id: StageId; name: Localized }[] = [
  { id: 'students', name: { kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು', hi: 'विद्यार्थी', en: 'Students' } },
  { id: 'pregnancy', name: { kn: 'ಗರ್ಭ ಸಂಸ್ಕಾರ', hi: 'गर्भ संस्कार', en: 'Pregnancy' } },
  { id: 'newborn', name: { kn: 'ನವಜಾತ ಶಿಶು', hi: 'नवजात शिशु', en: 'New baby' } },
  { id: 'business', name: { kn: 'ವ್ಯಾಪಾರ', hi: 'व्यापार', en: 'Business' } },
];

export const verseStrings = {
  heading: { kn: 'ಇಂದಿನ ಗೀತಾ ಶ್ಲೋಕ', hi: 'आज का गीता श्लोक', en: 'Today’s Gita verse' },
  source: { kn: 'ಭಗವದ್ಗೀತೆ', hi: 'भगवद्गीता', en: 'Bhagavad Gita' },
  meaning: { kn: 'ಅರ್ಥ', hi: 'अर्थ', en: 'Meaning' },
  today: { kn: 'ಇಂದಿನ ಸಂಕಲ್ಪ', hi: 'आज का संकल्प', en: 'For today' },
  unchecked: {
    kn: 'ಈ ಅರ್ಥಗಳನ್ನು ಇನ್ನೂ ಪಂಡಿತರು ಪರಿಶೀಲಿಸಿಲ್ಲ.',
    hi: 'इन अर्थों की जाँच अभी किसी विद्वान ने नहीं की है।',
    en: 'These meanings have not been checked by a scholar or priest yet.',
  },
} satisfies Record<string, Localized>;
