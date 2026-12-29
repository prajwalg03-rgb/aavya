import { SectionList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FestivalRow } from '@/components/FestivalRow';
import { NextFestival } from '@/components/NextFestival';
import { ReleaseNote } from '@/components/ReleaseNote';
import { festivals } from '@/data/festivals';
import { groupByMonth, nextFestival } from '@/lib/dates';
import { useToday } from '@/lib/useToday';
import { color, font, maxWidth } from '@/theme';

const months = groupByMonth(festivals);

export default function CalendarScreen() {
  const insets = useSafeAreaInsets();
  const today = useToday();

  return (
    <SectionList
      sections={months}
      keyExtractor={(festival) => festival.id}
      initialNumToRender={festivals.length}
      stickySectionHeadersEnabled
      contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      ListHeaderComponent={
        <>
          <NextFestival festival={nextFestival(festivals, today)} today={today} />
          <View style={styles.intro}>
            <Text style={styles.title} accessibilityRole="header">
              Festivals in 2027
            </Text>
            <ReleaseNote />
          </View>
        </>
      }
      renderSectionHeader={({ section }) => (
        <View style={styles.monthBar}>
          <Text style={styles.month} accessibilityRole="header">
            {section.title}
          </Text>
        </View>
      )}
      renderItem={({ item }) => <FestivalRow festival={item} past={item.date < today} />}
    />
  );
}

const styles = StyleSheet.create({
  intro: { width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 28, gap: 4 },
  title: { fontFamily: font.bold, fontSize: 26, lineHeight: 34, color: color.ink },
  monthBar: {
    backgroundColor: color.sandal,
    borderBottomWidth: 1,
    borderBottomColor: color.line,
    paddingTop: 18,
  },
  month: {
    width: '100%',
    maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingBottom: 6,
    fontFamily: font.semibold,
    fontSize: 17,
    lineHeight: 24,
    color: color.kumkum,
  },
});
