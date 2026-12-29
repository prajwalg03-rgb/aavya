import { AnekLatin_400Regular } from '@expo-google-fonts/anek-latin/400Regular';
import { AnekDevanagari_400Regular } from '@expo-google-fonts/anek-devanagari/400Regular';
import { AnekDevanagari_500Medium } from '@expo-google-fonts/anek-devanagari/500Medium';
import { AnekDevanagari_600SemiBold } from '@expo-google-fonts/anek-devanagari/600SemiBold';
import { AnekDevanagari_700Bold } from '@expo-google-fonts/anek-devanagari/700Bold';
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
    AnekDevanagari_400Regular,
    AnekDevanagari_500Medium,
    AnekDevanagari_600SemiBold,
    AnekDevanagari_700Bold,
    AnekLatin_400Regular,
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
          headerStyle: { backgroundColor: color.saffron },
          headerTintColor: color.sandal,
          headerTitleStyle: { fontFamily: font.semibold },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: color.sandal },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Aavya' }} />
        <Stack.Screen name="festival/[id]" options={{ title: '' }} />
      </Stack>
    </>
  );
}
