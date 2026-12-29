import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChoiceRow } from '@/components/ChoiceRow';
import { VERSES_CHECKED } from '@/data/release';
import { languages, stages, verseStrings } from '@/data/strings';
import { toKannada, toRoman } from '@/lib/script';
import { useToday } from '@/lib/useToday';
import { useVerseSettings } from '@/lib/useVerseSettings';
import { sanskritLines, verseForDay } from '@/lib/verse';
import { color, devanagari, font, fontsFor, maxWidth, romanFont } from '@/theme';

/** Keeps the closing danda on the line of the last word. */
const NBSP = '\u00a0';

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const today = useToday();
  const { settings, setLanguage, setStage } = useVerseSettings();

  if (!settings) return <View style={styles.loading} />;

  const { language, stage } = settings;
  const face = fontsFor(language);
  const verse = verseForDay(stage, today);
  const [first, second] = sanskritLines(verse.ref);
  const inScript = language === 'kn' ? toKannada : (text: string) => text;

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={[styles.ground, { paddingTop: insets.top + 20 }]}>
        <View style={styles.column}>
          <View style={styles.top}>
            <Text style={styles.brand}>Aavya</Text>
            <ChoiceRow
              label="Language"
              choices={languages.map((item) => ({ ...item, fontFamily: fontsFor(item.id).medium }))}
              chosen={language}
              onChoose={setLanguage}
            />
          </View>
          <ChoiceRow
            label="Life stage"
            choices={stages.map(({ id, name }) => ({ id, name: name[language], fontFamily: face.medium }))}
            chosen={stage}
            onChoose={setStage}
          />

          <Text style={[styles.heading, { fontFamily: face.semibold }]} accessibilityRole="header">
            {verseStrings.heading[language]}
          </Text>
          <Text
            style={[styles.sanskrit, { fontFamily: language === 'kn' ? font.semibold : devanagari.semibold }]}
          >
            {inScript(first)}
            {`${NBSP}।\n`}
            {inScript(second)}
            {`${NBSP}॥`}
          </Text>
          {language === 'en' ? (
            <Text style={styles.roman}>
              {toRoman(first)}
              {'\n'}
              {toRoman(second)}
            </Text>
          ) : null}
          <Text style={[styles.source, { fontFamily: face.regular }]}>
            {verseStrings.source[language]} {verse.ref}
          </Text>
        </View>
      </View>

      <View style={[styles.column, styles.page]}>
        <View>
          <Text style={[styles.label, { fontFamily: face.semibold }]} accessibilityRole="header">
            {verseStrings.meaning[language]}
          </Text>
          <Text style={[styles.meaning, { fontFamily: face.regular }]}>{verse.meaning[language]}</Text>
          {verse.note ? (
            <Text style={[styles.note, styles.gap, { fontFamily: face.regular }]}>{verse.note[language]}</Text>
          ) : null}
        </View>

        <View style={styles.today}>
          <Text style={[styles.label, { fontFamily: face.semibold }]} accessibilityRole="header">
            {verseStrings.today[language]}
          </Text>
          <Text style={[styles.action, { fontFamily: face.medium }]}>{verse.today[language]}</Text>
        </View>

        {VERSES_CHECKED ? null : (
          <Text style={[styles.note, { fontFamily: face.regular }]}>{verseStrings.unchecked[language]}</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: color.saffron },
  ground: { backgroundColor: color.saffron, paddingBottom: 28 },
  column: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: 20 },
  brand: { fontFamily: font.bold, fontSize: 22, lineHeight: 30, color: color.sandal },
  top: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heading: { marginTop: 26, fontSize: 18, lineHeight: 28, color: color.onSaffronSoft },
  sanskrit: { marginTop: 6, fontSize: 25, lineHeight: 42, color: color.sandal },
  roman: {
    marginTop: 12,
    fontFamily: romanFont,
    fontSize: 17,
    lineHeight: 27,
    color: color.onSaffronSoft,
  },
  source: { marginTop: 12, fontSize: 16, lineHeight: 26, color: color.onSaffronSoft },
  page: { paddingTop: 24, gap: 26 },
  label: { fontSize: 17, lineHeight: 28, color: color.kumkum },
  meaning: { marginTop: 2, fontSize: 20, lineHeight: 32, color: color.ink },
  gap: { marginTop: 8 },
  today: { borderLeftWidth: 3, borderLeftColor: color.saffron, paddingLeft: 14 },
  action: { fontSize: 18, lineHeight: 29, color: color.ink },
  note: { fontSize: 15, lineHeight: 24, color: color.inkSoft },
});
