import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import type { Place } from '@/data/places';
import { toCalendarDate } from '@/lib/dates';
import { dateAt } from '@/lib/placeTime';

/** Today on this phone, or at a place, refreshed whenever the app comes back to the front. */
export function useToday(place?: Place) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setNow(new Date());
    });
    return () => subscription.remove();
  }, []);
  return place ? dateAt(place, now) : toCalendarDate(now);
}
