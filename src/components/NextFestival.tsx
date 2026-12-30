import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MoonDisc } from '@/components/MoonDisc';
import { kitById } from '@/data/kits';
import type { CalendarDate, Festival } from '@/data/types';
import { countdown, longDate } from '@/lib/dates';
import { formatInr } from '@/lib/price';
import { color, font, maxWidth } from '@/theme';

type Props = { festival?: Festival; today: CalendarDate };

/** The festival to get ready for, with its kit. */
export function NextFestival({ festival, today }: Props) {
  const kit = festival ? kitById(festival.kitId) : undefined;

  if (!festival || !kit) {
    return (
      <Text style={[styles.column, styles.date]}>
        The 2027 festivals are over. The next calendar will appear here when its dates are checked.
      </Text>
    );
  }

  return (
    <View style={styles.column}>
      <View style={styles.row}>
        <View style={styles.body}>
          <Text style={styles.countdown}>{countdown(today, festival.date)}</Text>
          <Text style={styles.name} accessibilityRole="header">
            {festival.name}
          </Text>
          <Text style={styles.nameKn}>{festival.nameKn}</Text>
          <Text style={styles.date}>{longDate(festival.date)}</Text>
        </View>
        <MoonDisc lunar={festival.lunar} size={72} />
      </View>
      <Link href={{ pathname: '/festival/[id]', params: { id: festival.id } }} asChild>
        <Pressable accessibilityRole="link" style={styles.buttonArea}>
          {({ pressed }) => (
            <View style={[styles.button, pressed && styles.buttonPressed]}>
              <Text style={styles.buttonText}>See the kit, {formatInr(kit.priceInr)}</Text>
            </View>
          )}
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  body: { flex: 1 },
  countdown: { fontFamily: font.semibold, fontSize: 18, lineHeight: 28, color: color.kumkum },
  name: { fontFamily: font.bold, fontSize: 28, lineHeight: 36, color: color.ink },
  nameKn: { fontFamily: font.medium, fontSize: 19, lineHeight: 30, color: color.ink },
  date: { fontFamily: font.regular, fontSize: 17, lineHeight: 26, color: color.inkSoft },
  buttonArea: { marginTop: 14, alignSelf: 'flex-start' },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 22,
    borderRadius: 24,
    backgroundColor: color.kumkum,
  },
  buttonPressed: { opacity: 0.8 },
  buttonText: { fontFamily: font.semibold, fontSize: 17, lineHeight: 24, color: color.sandal },
});
