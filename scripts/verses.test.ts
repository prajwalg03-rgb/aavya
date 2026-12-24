import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import sanskrit from '../src/data/gita-sanskrit.json';
import { languages, stages, verseStrings } from '../src/data/strings';
import type { Language, Localized } from '../src/data/types';
import { versesByStage } from '../src/data/verses';
import { toKannada, toRoman } from '../src/lib/script';
import { sanskritLines, verseForDay } from '../src/lib/verse';

const all = Object.values(versesByStage).flat();

const LETTERS: Record<Language, RegExp> = {
  kn: /[\u0c80-\u0cff]/,
  hi: /[\u0900-\u0963]/,
  en: /[A-Za-z]/,
};

function assertInOwnScript(text: Localized, what: string) {
  for (const { id } of languages) {
    for (const other of languages) {
      assert.equal(LETTERS[other.id].test(text[id]), other.id === id, `${what}, ${id}: ${text[id]}`);
    }
  }
}

test('each life stage has ten verses and no verse is used twice', () => {
  for (const { id } of stages) assert.equal(versesByStage[id].length, 10, id);
  assert.equal(new Set(all.map((v) => v.ref)).size, all.length);
});

test('every verse has its Sanskrit, and none is left over', () => {
  assert.deepEqual(all.map((v) => v.ref).sort(), Object.keys(sanskrit).sort());
  for (const { ref } of all) {
    const lines = sanskritLines(ref);
    assert.equal(lines.length, 2, ref);
    for (const line of lines) assert.match(line, /^[\u0900-\u0963 ]+$/, ref);
  }
});

test('every text is written in all three languages, each in its own script', () => {
  for (const { ref, meaning, today, note } of all) {
    assertInOwnScript(meaning, `${ref} meaning`);
    assertInOwnScript(today, `${ref} today`);
    if (note) assertInOwnScript(note, `${ref} note`);
  }
  for (const { id, name } of stages) assertInOwnScript(name, id);
  for (const [key, text] of Object.entries(verseStrings)) assertInOwnScript(text, key);
});

test('the verse moves on each day, starts over after ten, and works before 2027', () => {
  const refs = versesByStage.business.map((v) => v.ref);
  assert.equal(verseForDay('business', '2027-01-01').ref, refs[0]);
  assert.equal(verseForDay('business', '2027-01-10').ref, refs[9]);
  assert.equal(verseForDay('business', '2027-01-11').ref, refs[0]);
  assert.equal(verseForDay('business', '2026-12-31').ref, refs[9]);
  assert.equal(verseForDay('business', '2026-12-22').ref, refs[0]);
});

test('Sanskrit in Kannada script and in roman letters', () => {
  assert.equal(toKannada('कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।'), 'ಕರ್ಮಣ್ಯೇವಾಧಿಕಾರಸ್ತೇ ಮಾ ಫಲೇಷು ಕದಾಚನ ।');
  assert.equal(toRoman('कर्मण्येवाधिकारस्ते मा फलेषु कदाचन'), 'karmaṇyevādhikāraste mā phaleṣu kadācana');
  assert.equal(toRoman('दुःखं सङ्गोऽस्त्वकर्मणि'), 'duḥkhaṃ saṅgo’stvakarmaṇi');
  for (const { ref } of all) {
    for (const line of sanskritLines(ref)) {
      assert.match(toKannada(line), /^[\u0c80-\u0cff ]+$/, ref);
      assert.doesNotMatch(toRoman(line), /[\u0900-\u097f]/, ref);
    }
  }
});

test('the checking sheet has every verse as it is in the app', () => {
  const sheet = readFileSync('docs/gita-verses.md', 'utf8');
  for (const { ref, meaning, today } of all) {
    for (const text of [...sanskritLines(ref), ...Object.values(meaning), ...Object.values(today)]) {
      assert.ok(sheet.includes(text), `${ref}: run npm run generate`);
    }
  }
});
