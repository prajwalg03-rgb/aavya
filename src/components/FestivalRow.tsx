import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MoonDisc } from '@/components/MoonDisc';
import { kitById } from '@/data/kits';
import type { Festival } from '@/data/types';
import { dayOfMonth, shortDate, weekday } from '@/lib/dates';
import { formatInr } from '@/lib/price';
import { color, font, maxWidth } from '@/theme';

type Props = { festival: Festival; past: boolean };

export function FestivalRow({ festival, past }: Props) {
  const kit = kitById(festival.kitId);
  return (
    <Link href={{ pathname: '/festival/[id]', params: { id: festival.id } }} asChild>
      <Pressable accessibilityRole="link">
        {({ pressed }) => (
          <View style={[styles.row, pressed && styles.pressed]}>
            <View style={styles.day}>
              <Text style={[styles.number, past && styles.soft]}>{dayOfMonth(festival.date)}</Text>
              <Text style={styles.weekday}>{weekday(festival.date).slice(0, 3)}</Text>
            </View>
            <View style={styles.body}>
              <Text style={[styles.name, past && styles.soft]}>{festival.name}</Text>
              <Text style={styles.nameKn}>{festival.nameKn}</Text>
              {festival.differs ? (
                <Text style={styles.differs}>Some almanacs say {shortDate(festival.differs.otherDate)}</Text>
              ) : null}
              {kit ? (
                <Text style={styles.kit}>
                  {kit.name}, {formatInr(kit.priceInr)}
                </Text>
              ) : null}
            </View>
            <MoonDisc lunar={festival.lunar} size={34} />
          </View>
        )}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    maxWidth,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  pressed: { backgroundColor: color.line },
  day: { width: 62 },
  number: { fontFamily: font.semibold, fontSize: 34, lineHeight: 38, color: color.ink },
  weekday: { fontFamily: font.regular, fontSize: 15, lineHeight: 20, color: color.inkSoft },
  body: { flex: 1, paddingRight: 14 },
  name: { fontFamily: font.semibold, fontSize: 19, lineHeight: 25, color: color.ink },
  nameKn: { fontFamily: font.regular, fontSize: 16, lineHeight: 25, color: color.ink },
  differs: { fontFamily: font.medium, fontSize: 15, lineHeight: 22, color: color.kumkum },
  kit: { fontFamily: font.regular, fontSize: 15, lineHeight: 22, color: color.inkSoft },
  soft: { color: color.inkSoft },
});
