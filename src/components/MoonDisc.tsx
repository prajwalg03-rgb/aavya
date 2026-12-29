import Svg, { Circle, Path } from 'react-native-svg';

import type { LunarDay } from '@/data/types';
import { describeLunarDay, litMoonPath } from '@/lib/tithi';
import { color } from '@/theme';

type Props = { lunar?: LunarDay; size: number; dark?: string };

/** The moon as it stands on the festival's tithi, or a full sun for solar festivals. */
export function MoonDisc({ lunar, size, dark = color.kumkum }: Props) {
  const lit = lunar ? litMoonPath(lunar.tithi, 48) : null;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="-50 -50 100 100"
      accessibilityRole="image"
      accessibilityLabel={lunar ? describeLunarDay(lunar) : 'Follows the sun'}
    >
      <Circle r={48} fill={lunar ? dark : color.turmeric} />
      {lit ? <Path d={lit} fill={color.turmeric} /> : null}
    </Svg>
  );
}
