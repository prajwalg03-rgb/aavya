import type { Language } from '@/data/types';

export const color = {
  /** The ground at the top of each screen. */
  saffron: '#C2410C',
  /** Chosen items, the sun and the lit moon. Too pale for small text on saffron or sandal. */
  turmeric: '#FFC93C',
  /** Headings on sandal, buttons and the dark of the moon. */
  kumkum: '#8E1B1B',
  /** The page, and large text on saffron. */
  sandal: '#FFF6E5',
  /** Small labels on saffron. */
  onSaffronSoft: '#FFF0D6',
  ink: '#3A1A0E',
  inkSoft: '#6F4E3F',
  line: '#EBD9BD',
};

export const font = {
  regular: 'AnekKannada_400Regular',
  medium: 'AnekKannada_500Medium',
  semibold: 'AnekKannada_600SemiBold',
  bold: 'AnekKannada_700Bold',
};

/** The same family drawn for Hindi and Sanskrit. */
export const devanagari: typeof font = {
  regular: 'AnekDevanagari_400Regular',
  medium: 'AnekDevanagari_500Medium',
  semibold: 'AnekDevanagari_600SemiBold',
  bold: 'AnekDevanagari_700Bold',
};

/** The only cut of the family with the dotted letters of romanised Sanskrit. */
export const romanFont = 'AnekLatin_400Regular';

export function fontsFor(language: Language) {
  return language === 'hi' ? devanagari : font;
}

/** Keeps lines readable on tablets and the web. */
export const maxWidth = 640;
