import { Pressable, StyleSheet, Text, View } from 'react-native';

import { color } from '@/theme';

type Choice<Id extends string> = { id: Id; name: string; spoken?: string; fontFamily: string };

type Props<Id extends string> = {
  label: string;
  choices: Choice<Id>[];
  chosen: Id;
  onChoose: (id: Id) => void;
};

/** A row of options on the saffron ground, one of them chosen. */
export function ChoiceRow<Id extends string>({ label, choices, chosen, onChoose }: Props<Id>) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {choices.map(({ id, name, spoken, fontFamily }) => {
        const checked = id === chosen;
        return (
          <Pressable
            key={id}
            accessibilityRole="radio"
            accessibilityState={{ checked }}
            aria-checked={checked}
            accessibilityLabel={spoken ?? name}
            onPress={() => onChoose(id)}
            style={styles.area}
          >
            <View style={[styles.pill, checked && styles.checked]}>
              <Text style={[styles.text, { fontFamily }, checked && styles.checkedText]}>{name}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 6 },
  /** Keeps each touch target at least 44 points tall around a slimmer pill. */
  area: { minHeight: 46, justifyContent: 'center' },
  pill: {
    paddingHorizontal: 13,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: color.onSaffronSoft,
  },
  checked: { backgroundColor: color.turmeric, borderColor: color.turmeric },
  text: { fontSize: 16, lineHeight: 24, color: color.sandal },
  checkedText: { color: color.ink },
});
