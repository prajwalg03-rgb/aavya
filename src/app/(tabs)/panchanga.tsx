import { useState } from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';

import { FestivalRow } from '@/components/FestivalRow';
import { NextFestival } from '@/components/NextFestival';
import { PanchangaDay } from '@/components/PanchangaDay';
import { ReleaseNote } from '@/components/ReleaseNote';
import { festivals } from '@/data/festivals';
import { inIndia, places } from '@/data/places';
import { addDays, daysBetween, groupByMonth, nextFestival } from '@/lib/dates';
import { useSettings } from '@/lib/useSettings';
import { useToday } from '@/lib/useToday';
import { color, font, maxWidth } from '@/theme';

const months = groupByMonth(festivals);

export default function PanchangaScreen() {
  const { settings, setPlace } = useSettings();
  const place = places.find(({ id }) => id === settings?.placeId) ?? places[0];
  const today = useToday(place);
  /** Counted from today, so the screen moves on by itself after midnight. */
  const [offset, setOffset] = useState(0);

  if (!settings) return <View style={styles.loading} />;

  const date = addDays(today, offset);
  /** Festival dates are for Karnataka, so they are not pinned to a day abroad. */
  const onThisDay = inIndia(place) ? festivals.filter((festival) => festival.date === date) : [];

  return (
    <SectionList
      sections={months}
      keyExtractor={(festival) => festival.id}
      initialNumToRender={festivals.length}
      stickySectionHeadersEnabled
      contentContainerStyle={{ paddingBottom: 32 }}
      ListHeaderComponent={
        <>
          <PanchangaDay
            place={place}
            date={date}
            today={today}
            language={settings.language}
            festival={onThisDay[0]}
            onDate={(next) => setOffset(daysBetween(today, next))}
            onPlace={setPlace}
          />
          <View style={styles.next}>
            <NextFestival festival={onThisDay[0] ?? nextFestival(festivals, today)} today={today} />
          </View>
          <View style={styles.intro}>
            <Text style={styles.title} accessibilityRole="header">
              Festivals in 2027
            </Text>
            {inIndia(place) ? null : (
              <Text style={styles.abroad}>
                These are the dates in Karnataka. Outside India a festival can fall a day earlier.
              </Text>
            )}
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
  loading: { flex: 1, backgroundColor: color.saffron },
  next: { marginTop: 32 },
  abroad: { fontFamily: font.medium, fontSize: 16, lineHeight: 25, color: color.kumkum },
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
