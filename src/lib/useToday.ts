import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { toCalendarDate } from '@/lib/dates';

/** Today on this phone, refreshed whenever the app comes back to the front. */
export function useToday() {
  const [today, setToday] = useState(() => toCalendarDate(new Date()));
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setToday(toCalendarDate(new Date()));
    });
    return () => subscription.remove();
  }, []);
  return today;
}
