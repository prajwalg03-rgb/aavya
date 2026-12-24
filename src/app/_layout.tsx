import { AnekKannada_400Regular } from '@expo-google-fonts/anek-kannada/400Regular';
import { AnekKannada_500Medium } from '@expo-google-fonts/anek-kannada/500Medium';
import { AnekKannada_600SemiBold } from '@expo-google-fonts/anek-kannada/600SemiBold';
import { AnekKannada_700Bold } from '@expo-google-fonts/anek-kannada/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { color, font } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    AnekKannada_400Regular,
    AnekKannada_500Medium,
    AnekKannada_600SemiBold,
    AnekKannada_700Bold,
  });
  const ready = loaded || error !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: color.leaf },
          headerTintColor: color.rice,
          headerTitleStyle: { fontFamily: font.semibold },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: color.rice },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Aavya festivals 2027' }} />
        <Stack.Screen name="festival/[id]" options={{ title: '' }} />
      </Stack>
    </>
  );
}
