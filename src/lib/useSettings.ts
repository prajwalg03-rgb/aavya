import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';

import { places } from '@/data/places';
import { languages, stages } from '@/data/strings';
import type { Language, StageId } from '@/data/types';

const KEYS = { language: 'verse.language', stage: 'verse.stage', placeId: 'panchanga.place' };

type Settings = { language: Language; stage: StageId; placeId: string };

const defaults: Settings = { language: 'en', stage: 'students', placeId: places[0].id };

/** Kept outside the screens, so a choice made on one tab shows on the other. */
let settings: Settings | null = null;
let loading = false;
const listeners = new Set<() => void>();

function publish(next: Settings) {
  settings = next;
  listeners.forEach((listener) => listener());
}

async function read(): Promise<Settings> {
  const [language, stage, placeId] = await Promise.all([
    AsyncStorage.getItem(KEYS.language),
    AsyncStorage.getItem(KEYS.stage),
    AsyncStorage.getItem(KEYS.placeId),
  ]);
  return {
    language: languages.find(({ id }) => id === language)?.id ?? defaults.language,
    stage: stages.find(({ id }) => id === stage)?.id ?? defaults.stage,
    placeId: places.find(({ id }) => id === placeId)?.id ?? defaults.placeId,
  };
}

function load() {
  if (loading) return;
  loading = true;
  read().then(publish, () => publish(defaults));
}

/** A choice that cannot be saved still applies until the app closes. */
function set<Key extends keyof Settings>(key: Key, value: Settings[Key]) {
  if (!settings) return;
  publish({ ...settings, [key]: value });
  AsyncStorage.setItem(KEYS[key], value).catch(() => {});
}

const actions = {
  setLanguage: (language: Language) => set('language', language),
  setStage: (stage: StageId) => set('stage', stage),
  setPlace: (placeId: string) => set('placeId', placeId),
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const snapshot = () => settings;

/** The reader's choices, remembered on this phone. Null until they are read. */
export function useSettings() {
  const current = useSyncExternalStore(subscribe, snapshot, snapshot);
  useEffect(load, []);
  return { settings: current, ...actions };
}
