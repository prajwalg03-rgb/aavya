import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

import { languages, stages } from '@/data/strings';
import type { Language, StageId } from '@/data/types';

const LANGUAGE_KEY = 'verse.language';
const STAGE_KEY = 'verse.stage';

type Settings = { language: Language; stage: StageId };

const defaults: Settings = { language: 'en', stage: 'students' };

async function load(): Promise<Settings> {
  const [language, stage] = await Promise.all([
    AsyncStorage.getItem(LANGUAGE_KEY),
    AsyncStorage.getItem(STAGE_KEY),
  ]);
  return {
    language: languages.find(({ id }) => id === language)?.id ?? defaults.language,
    stage: stages.find(({ id }) => id === stage)?.id ?? defaults.stage,
  };
}

/** A choice that cannot be saved still applies until the app closes. */
function save(key: string, value: string) {
  AsyncStorage.setItem(key, value).catch(() => {});
}

/** The reader's language and life stage, remembered on this phone. Null until they are read. */
export function useVerseSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    load().then(setSettings, () => setSettings(defaults));
  }, []);

  return {
    settings,
    setLanguage: (language: Language) => {
      setSettings((now) => now && { ...now, language });
      save(LANGUAGE_KEY, language);
    },
    setStage: (stage: StageId) => {
      setSettings((now) => now && { ...now, stage });
      save(STAGE_KEY, stage);
    },
  };
}
