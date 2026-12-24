import type { Language } from '@/data/types';

export const color = {
  leaf: '#0E4B3A',
  leafDeep: '#093428',
  turmeric: '#F4B414',
  kumkum: '#B0123A',
  rice: '#F5F8F4',
  ink: '#12291F',
  inkSoft: '#4B6156',
  line: '#D5DFD7',
  onLeafSoft: '#BFD8CB',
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
