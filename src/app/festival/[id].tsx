import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MoonDisc } from '@/components/MoonDisc';
import { ReleaseNote } from '@/components/ReleaseNote';
import { festivalById } from '@/data/festivals';
import { kitById } from '@/data/kits';
import tithiTimes from '@/data/tithi-times.json';
import { longDate, shortDate } from '@/lib/dates';
import { formatInr } from '@/lib/price';
import { describeLunarDay, tithiName } from '@/lib/tithi';
import { color, font, maxWidth } from '@/theme';

const windows: Partial<Record<string, { start: string; end: string }>> = tithiTimes;

function clock(time: string): string {
  const [date, hhmm] = time.split('T');
  const [hour, minute] = hhmm.split(':').map(Number);
  const suffix = hour < 12 ? 'am' : 'pm';
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${suffix}, ${shortDate(date)}`;
}

export default function FestivalScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const festival = festivalById(id);
  const kit = festival ? kitById(festival.kitId) : undefined;

  if (!festival || !kit) {
    return (
      <View style={styles.missing}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.text}>This festival is not in the 2027 calendar.</Text>
        <Link href="/festivals" style={styles.link}>
          See all festivals
        </Link>
      </View>
    );
  }

  const { lunar, differs, californiaDate } = festival;
  const window = windows[festival.id];

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
      <Stack.Screen options={{ title: festival.name, headerTitle: '' }} />
      <View style={styles.top}>
        <View style={[styles.column, styles.topRow]}>
          <View style={styles.topText}>
            <Text style={styles.name} accessibilityRole="header">
              {festival.name}
            </Text>
            <Text style={styles.nameKn}>{festival.nameKn}</Text>
            <Text style={styles.date}>{longDate(festival.date)}</Text>
          </View>
          <MoonDisc lunar={lunar} size={84} dark={color.kumkum} />
        </View>
      </View>

      <View style={[styles.column, styles.page]}>
        <Text style={styles.text}>{festival.about}</Text>

        {differs ? (
          <View style={styles.differs}>
            <Text style={styles.differsTitle}>Some almanacs say {longDate(differs.otherDate)}</Text>
            <Text style={styles.text}>{differs.note}</Text>
          </View>
        ) : null}

        {lunar && window ? (
          <View>
            <Text style={styles.strong}>{describeLunarDay(lunar)}</Text>
            <Text style={styles.text}>
              {tithiName(lunar.tithi)} runs from {clock(window.start)} to {clock(window.end)}, India time.
            </Text>
          </View>
        ) : null}

        {californiaDate ? (
          <Text style={styles.text}>In California, keep it on {longDate(californiaDate)}.</Text>
        ) : null}

        <View style={styles.kitHead}>
          <Text style={styles.kitName} accessibilityRole="header">
            {kit.name}
          </Text>
          <Text style={styles.price}>{formatInr(kit.priceInr)}</Text>
        </View>

        <Text style={styles.strong}>In the box</Text>
        <View style={styles.list}>
          {kit.packed.map((item) => (
            <View key={item.name} style={styles.item}>
              <Text style={[styles.text, styles.itemName]}>{item.name}</Text>
              <Text style={styles.quantity}>{item.quantity}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.strong, styles.gap]}>Buy fresh nearby</Text>
        <View style={styles.list}>
          {kit.fresh.map((item) => (
            <View key={item} style={styles.item}>
              <Text style={[styles.text, styles.itemName]}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.gap}>
          <Text style={styles.strong}>Ordering is not open yet.</Text>
          <ReleaseNote />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: 20 },
  top: { backgroundColor: color.saffron, paddingBottom: 26, paddingTop: 4 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  topText: { flex: 1 },
  name: { fontFamily: font.bold, fontSize: 34, lineHeight: 40, letterSpacing: -0.4, color: color.sandal },
  nameKn: { fontFamily: font.medium, fontSize: 22, lineHeight: 34, color: color.sandal },
  date: { fontFamily: font.regular, fontSize: 17, lineHeight: 26, color: color.onSaffronSoft },
  page: { paddingTop: 22, gap: 18 },
  text: { fontFamily: font.regular, fontSize: 17, lineHeight: 26, color: color.ink },
  strong: { fontFamily: font.semibold, fontSize: 17, lineHeight: 26, color: color.ink },
  differs: { borderLeftWidth: 3, borderLeftColor: color.kumkum, paddingLeft: 14 },
  differsTitle: { fontFamily: font.semibold, fontSize: 17, lineHeight: 26, color: color.kumkum },
  kitHead: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 16,
  },
  kitName: { flex: 1, fontFamily: font.bold, fontSize: 25, lineHeight: 32, color: color.ink },
  price: { fontFamily: font.bold, fontSize: 25, lineHeight: 32, color: color.kumkum },
  list: { marginTop: -12 },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: color.line,
  },
  itemName: { flex: 1 },
  quantity: { fontFamily: font.regular, fontSize: 16, lineHeight: 26, color: color.inkSoft },
  gap: { marginTop: 10 },
  missing: { flex: 1, padding: 20, gap: 12 },
  link: {
    fontFamily: font.semibold,
    fontSize: 17,
    lineHeight: 26,
    color: color.kumkum,
    textDecorationLine: 'underline',
  },
});
