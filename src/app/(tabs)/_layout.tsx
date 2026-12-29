import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LampIcon, MoonIcon } from '@/components/TabIcons';
import { color, font } from '@/theme';

/** Taller than the standard bar, which cuts off the tails of letters in this typeface. */
const BAR_HEIGHT = 60;

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: color.sandal },
        tabBarActiveTintColor: color.saffron,
        tabBarInactiveTintColor: color.inkSoft,
        tabBarLabelStyle: { fontFamily: font.semibold, fontSize: 13, lineHeight: 18 },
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
        options={{ title: 'Today', tabBarIcon: (props) => <LampIcon {...props} /> }}
      />
      <Tabs.Screen
        name="festivals"
        options={{ title: 'Festivals', tabBarIcon: (props) => <MoonIcon {...props} /> }}
      />
    </Tabs>
  );
}
