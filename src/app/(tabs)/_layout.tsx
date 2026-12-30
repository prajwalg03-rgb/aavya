import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LampIcon, MoonIcon } from '@/components/TabIcons';
import { panchangaStrings } from '@/data/panchangaStrings';
import { useSettings } from '@/lib/useSettings';
import { color, fontsFor } from '@/theme';

/** Taller than the standard bar, which cuts off the tails of letters in this typeface. */
const BAR_HEIGHT = 60;

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const language = useSettings().settings?.language ?? 'en';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: color.sandal },
        tabBarActiveTintColor: color.saffron,
        tabBarInactiveTintColor: color.inkSoft,
        tabBarLabelStyle: { fontFamily: fontsFor(language).semibold, fontSize: 13, lineHeight: 18 },
        tabBarStyle: {
          height: BAR_HEIGHT + insets.bottom,
          paddingTop: 4,
          backgroundColor: color.sandal,
          borderTopColor: color.line,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: panchangaStrings.todayTab[language], tabBarIcon: (props) => <LampIcon {...props} /> }}
      />
      <Tabs.Screen
        name="panchanga"
        options={{ title: panchangaStrings.tab[language], tabBarIcon: (props) => <MoonIcon {...props} /> }}
      />
    </Tabs>
  );
}
