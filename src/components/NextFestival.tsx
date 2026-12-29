import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MoonDisc } from '@/components/MoonDisc';
import { kitById } from '@/data/kits';
import type { CalendarDate, Festival } from '@/data/types';
import { countdown, longDate } from '@/lib/dates';
import { formatInr } from '@/lib/price';
import { color, font, maxWidth } from '@/theme';

type Props = { festival?: Festival; today: CalendarDate };

export function NextFestival({ festival, today }: Props) {
  const insets = useSafeAreaInsets();
  const kit = festival ? kitById(festival.kitId) : undefined;

  return (
    <View style={[styles.ground, { paddingTop: insets.top + 20 }]}>
      <View style={styles.column}>
        <Text style={styles.brand}>Aavya</Text>
        {festival && kit ? (
          <>
            <View style={styles.moon}>
              <MoonDisc lunar={festival.lunar} size={190} dark={color.kumkum} />
            </View>
            <Text style={styles.countdown}>{countdown(today, festival.date)}</Text>
            <Text style={styles.name} accessibilityRole="header">
              {festival.name}
            </Text>
            <Text style={styles.nameKn}>{festival.nameKn}</Text>
            <Text style={styles.date}>{longDate(festival.date)}</Text>
            <Link href={{ pathname: '/festival/[id]', params: { id: festival.id } }} asChild>
              <Pressable accessibilityRole="link" style={styles.buttonArea}>
                {({ pressed }) => (
                  <View style={[styles.button, pressed && styles.buttonPressed]}>
                    <Text style={styles.buttonText}>See the kit, {formatInr(kit.priceInr)}</Text>
                  </View>
                )}
              </Pressable>
            </Link>
          </>
        ) : (
          <Text style={styles.done}>
            The 2027 festivals are over. The next calendar will appear here when its dates are checked.
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ground: { backgroundColor: color.saffron, overflow: 'hidden', paddingBottom: 28 },
  column: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: 20 },
  brand: { fontFamily: font.bold, fontSize: 22, lineHeight: 30, color: color.sandal },
  moon: { position: 'absolute', top: -40, right: -40 },
  countdown: {
    marginTop: 112,
    fontFamily: font.semibold,
    fontSize: 18,
    lineHeight: 26,
    color: color.onSaffronSoft,
  },
  name: { fontFamily: font.bold, fontSize: 44, lineHeight: 50, letterSpacing: -0.6, color: color.sandal },
  nameKn: { fontFamily: font.medium, fontSize: 25, lineHeight: 38, color: color.sandal },
  date: { marginTop: 4, fontFamily: font.regular, fontSize: 17, lineHeight: 26, color: color.onSaffronSoft },
  buttonArea: { marginTop: 20, alignSelf: 'flex-start' },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 22,
    borderRadius: 24,
    backgroundColor: color.kumkum,
  },
  buttonPressed: { opacity: 0.8 },
  buttonText: { fontFamily: font.semibold, fontSize: 17, lineHeight: 24, color: color.sandal },
  done: { marginTop: 48, fontFamily: font.medium, fontSize: 22, lineHeight: 32, color: color.sandal },
});
