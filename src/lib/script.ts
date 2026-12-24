/** Shows Sanskrit, stored in Devanagari, in the script the reader knows. */

const DEVANAGARI_TO_KANNADA = 0x0c80 - 0x0900;

/** The two Unicode blocks share one layout, so each letter moves by a fixed step. Dandas are shared. */
export function toKannada(text: string): string {
  return text.replace(/[\u0900-\u0963]/g, (letter) =>
    String.fromCharCode(letter.charCodeAt(0) + DEVANAGARI_TO_KANNADA),
  );
}

const VOWELS: Record<string, string> = {
  अ: 'a', आ: 'ā', इ: 'i', ई: 'ī', उ: 'u', ऊ: 'ū', ऋ: 'ṛ', ए: 'e', ऐ: 'ai', ओ: 'o', औ: 'au',
};
const VOWEL_SIGNS: Record<string, string> = {
  'ा': 'ā', 'ि': 'i', 'ी': 'ī', 'ु': 'u', 'ू': 'ū', 'ृ': 'ṛ', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au',
};
const CONSONANTS: Record<string, string> = {
  क: 'k', ख: 'kh', ग: 'g', घ: 'gh', ङ: 'ṅ',
  च: 'c', छ: 'ch', ज: 'j', झ: 'jh', ञ: 'ñ',
  ट: 'ṭ', ठ: 'ṭh', ड: 'ḍ', ढ: 'ḍh', ण: 'ṇ',
  त: 't', थ: 'th', द: 'd', ध: 'dh', न: 'n',
  प: 'p', फ: 'ph', ब: 'b', भ: 'bh', म: 'm',
  य: 'y', र: 'r', ल: 'l', व: 'v', श: 'ś', ष: 'ṣ', स: 's', ह: 'h',
};
const MARKS: Record<string, string> = { 'ं': 'ṃ', 'ः': 'ḥ', 'ँ': 'm̐', ऽ: '’' };
const VIRAMA = '्';

/** Standard scholarly romanisation (IAST). */
export function toRoman(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const letter = text[i];
    const consonant = CONSONANTS[letter];
    if (consonant) {
      const next = text[i + 1];
      const sign = VOWEL_SIGNS[next];
      out += consonant + (sign ?? (next === VIRAMA ? '' : 'a'));
      if (sign || next === VIRAMA) i++;
    } else {
      out += VOWELS[letter] ?? MARKS[letter] ?? letter;
    }
  }
  return out;
}
