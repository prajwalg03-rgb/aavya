import { Link } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { ChoiceRow } from '@/components/ChoiceRow';
import { MoonDisc } from '@/components/MoonDisc';
import {
  karanaLabel,
  lunarMonths,
  nakshatras,
  panchangaStrings as words,
  tithiLabel,
  weekdays,
  yogas,
} from '@/data/panchangaStrings';
import { places, type Place } from '@/data/places';
import { PANCHANGA_CHECKED } from '@/data/release';
import type { CalendarDate, Festival, Language } from '@/data/types';
import { addDays, weekdayIndex } from '@/lib/dates';
import { panchangaFor } from '@/lib/panchanga';
import { clockText, dateText, periodText, spanLines } from '@/lib/panchangaText';
import { wallClock } from '@/lib/placeTime';
import { color, font, fontsFor, maxWidth } from '@/theme';

type Props = {
  place: Place;
  date: CalendarDate;
  today: CalendarDate;
  language: Language;
  /** The festival kept on this date, if there is one. */
  festival?: Festival;
  onDate: (date: CalendarDate) => void;
  onPlace: (placeId: string) => void;
};

export function PanchangaDay({ place, date, today, language, festival, onDate, onPlace }: Props) {
  const insets = useSafeAreaInsets();
  const [choosingPlace, setChoosingPlace] = useState(false);
  const day = useMemo(() => panchangaFor(place, date), [place, date]);

  const face = fontsFor(language);
  const tithi = day.tithi[0].index;
  const month = `${day.extraMonth ? `${words.extra[language]} ` : ''}${lunarMonths[day.month][language]}`;
  const half = (tithi < 15 ? words.waxing : words.waning)[language];
  const vara = weekdays[weekdayIndex(date)][language];
  const clock = (moment: Date) => clockText(wallClock(place, moment), language);
  const lines = (spans: typeof day.tithi, name: Parameters<typeof spanLines>[1]) =>
    spanLines(spans, name, place, date, language);

  const row = (label: string, values: string[]) => (
    <View key={label} style={styles.row}>
      <Text style={[styles.rowLabel, { fontFamily: face.regular }]}>{label}</Text>
      <View style={styles.rowValues}>
        {values.map((value) => (
          <Text key={value} style={[styles.rowValue, { fontFamily: face.medium }]}>
            {value}
          </Text>
        ))}
      </View>
    </View>
  );
  const heading = (text: string) => (
    <Text style={[styles.heading, { fontFamily: face.semibold }]} accessibilityRole="header">
      {text}
    </Text>
  );

  return (
    <>
      <View style={[styles.ground, { paddingTop: insets.top + 20 }]}>
        <View style={styles.column}>
          <View style={styles.top}>
            <Text style={styles.brand}>Aavya</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: choosingPlace }}
              aria-expanded={choosingPlace}
              accessibilityLabel={`${words.place[language]}: ${place.name[language]}`}
              onPress={() => setChoosingPlace(!choosingPlace)}
              style={styles.placeButton}
            >
              <Text style={[styles.placeText, { fontFamily: face.semibold }]}>{place.name[language]}</Text>
              <Chevron points={choosingPlace ? 'up' : 'down'} size={18} />
            </Pressable>
          </View>
          {choosingPlace ? (
            <ChoiceRow
              label={words.place[language]}
              choices={places.map(({ id, name }) => ({ id, name: name[language], fontFamily: face.medium }))}
              chosen={place.id}
              onChoose={(id) => {
                setChoosingPlace(false);
                onPlace(id);
              }}
            />
          ) : null}

          <View style={styles.dateBar}>
            <DayButton label={words.previousDay[language]} onPress={() => onDate(addDays(date, -1))}>
              <Chevron points="left" size={24} />
            </DayButton>
            <View style={styles.dateText}>
              <Text style={[styles.weekday, { fontFamily: face.semibold }]}>{vara}</Text>
              <Text style={[styles.date, { fontFamily: face.regular }]}>{dateText(date, language)}</Text>
            </View>
            <DayButton label={words.followingDay[language]} onPress={() => onDate(addDays(date, 1))}>
              <Chevron points="right" size={24} />
            </DayButton>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroText}>
              {date === today ? (
                <Text style={[styles.soft, styles.isToday, { fontFamily: face.semibold }]}>{words.today[language]}</Text>
              ) : (
                <Pressable accessibilityRole="button" onPress={() => onDate(today)} style={styles.back}>
                  <Text style={[styles.soft, styles.backText, { fontFamily: face.semibold }]}>
                    {words.backToToday[language]}
                  </Text>
                </Pressable>
              )}
              <Text style={[styles.tithi, { fontFamily: face.bold }]} accessibilityRole="header">
                {tithiLabel(tithi)[language]}
              </Text>
              <Text style={[styles.month, { fontFamily: face.medium }]}>
                {month}, {half}
              </Text>
            </View>
            <MoonDisc
              lunar={{ month: lunarMonths[day.month].en, tithi: tithi + 1, observedAt: 'sunrise' }}
              label={`${month}, ${half}, ${tithiLabel(tithi)[language]}`}
              size={96}
            />
          </View>

          {festival ? (
            <Link href={{ pathname: '/festival/[id]', params: { id: festival.id } }} asChild>
              <Pressable accessibilityRole="link" style={styles.festival}>
                <Text style={styles.festivalText}>{language === 'kn' ? festival.nameKn : festival.name}</Text>
                <Chevron points="right" size={20} stroke={color.ink} />
              </Pressable>
            </Link>
          ) : null}

          <View style={styles.sun}>
            {([['sunrise', day.sunrise], ['sunset', day.sunset]] as const).map(([key, moment]) => (
              <View key={key} style={styles.sunHalf}>
                <Text style={[styles.sunLabel, { fontFamily: face.regular }]}>{words[key][language]}</Text>
                <Text style={[styles.sunTime, { fontFamily: face.semibold }]}>{clock(moment)}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={[styles.column, styles.page]}>
        <View>
          {heading(words.avoid[language])}
          {row(words.rahu[language], [periodText(day.rahu, place, language)])}
          {row(words.yamaganda[language], [periodText(day.yamaganda, place, language)])}
          {row(words.gulika[language], [periodText(day.gulika, place, language)])}
        </View>
        <View>
          {heading(words.limbs[language])}
          {row(words.tithi[language], lines(day.tithi, tithiLabel))}
          {row(words.weekday[language], [vara])}
          {row(words.nakshatra[language], lines(day.nakshatra, (i) => nakshatras[i]))}
          {row(words.yoga[language], lines(day.yoga, (i) => yogas[i]))}
          {row(words.karana[language], lines(day.karana, karanaLabel))}
        </View>
        {PANCHANGA_CHECKED ? null : (
          <Text style={[styles.note, { fontFamily: face.regular }]}>{words.unchecked[language]}</Text>
        )}
      </View>
    </>
  );
}

function DayButton({ label, onPress, children }: { label: string; onPress: () => void; children: ReactNode }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.dayButton}>
      {children}
    </Pressable>
  );
}

const CHEVRONS = {
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  up: 'M5 15l7-7 7 7',
  down: 'M5 9l7 7 7-7',
};

type ChevronProps = { points: keyof typeof CHEVRONS; size: number; stroke?: string };

function Chevron({ points, size, stroke = color.sandal }: ChevronProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d={CHEVRONS[points]}
        stroke={stroke}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  ground: { backgroundColor: color.saffron, paddingBottom: 24 },
  column: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: 20 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { fontFamily: font.bold, fontSize: 22, lineHeight: 30, color: color.sandal },
  placeButton: { minHeight: 46, flexDirection: 'row', alignItems: 'center', gap: 6 },
  placeText: { fontSize: 17, lineHeight: 26, color: color.sandal },
  dateBar: {
    marginTop: 10,
    marginHorizontal: -10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  dateText: { flex: 1, alignItems: 'center' },
  weekday: { fontSize: 20, lineHeight: 30, color: color.sandal },
  date: { fontSize: 17, lineHeight: 26, color: color.onSaffronSoft },
  hero: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 16 },
  heroText: { flex: 1 },
  soft: { fontSize: 17, lineHeight: 26, color: color.onSaffronSoft },
  isToday: { paddingVertical: 9 },
  back: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { textDecorationLine: 'underline' },
  tithi: { fontSize: 38, lineHeight: 54, color: color.sandal },
  month: { fontSize: 18, lineHeight: 28, color: color.sandal },
  festival: {
    marginTop: 14,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: color.turmeric,
  },
  festivalText: { flex: 1, fontFamily: font.semibold, fontSize: 18, lineHeight: 28, color: color.ink },
  sun: { marginTop: 18, flexDirection: 'row', gap: 16 },
  sunHalf: { flex: 1 },
  sunLabel: { fontSize: 16, lineHeight: 25, color: color.onSaffronSoft },
  sunTime: { fontSize: 21, lineHeight: 32, color: color.sandal },
  page: { paddingTop: 24, gap: 26 },
  heading: { fontSize: 18, lineHeight: 28, color: color.kumkum, marginBottom: 2 },
  row: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: color.line,
  },
  rowLabel: { width: 104, fontSize: 16, lineHeight: 26, color: color.inkSoft },
  rowValues: { flex: 1 },
  rowValue: { fontSize: 17, lineHeight: 26, color: color.ink },
  note: { fontSize: 15, lineHeight: 24, color: color.inkSoft },
});
