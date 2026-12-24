import { StyleSheet, Text } from 'react-native';

import { DATES_CHECKED_BY_PRIEST, PRICES_ARE_FINAL } from '@/data/release';
import { color, font } from '@/theme';

/** Tells anyone holding a test build what is not final yet. Disappears once both flags are on. */
export function ReleaseNote() {
  const lines = [
    DATES_CHECKED_BY_PRIEST ? null : 'Dates are for Karnataka and have not been checked by a priest yet.',
    PRICES_ARE_FINAL ? null : 'Kit contents and prices are placeholders.',
  ].filter((line) => line !== null);
  return lines.length > 0 ? <Text style={styles.note}>{lines.join(' ')}</Text> : null;
}

const styles = StyleSheet.create({
  note: { fontFamily: font.regular, fontSize: 15, lineHeight: 22, color: color.inkSoft },
});
