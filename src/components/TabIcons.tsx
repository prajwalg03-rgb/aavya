import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

type Props = { color: ColorValue; size: number; focused: boolean };

/** A lit diya, for the daily verse. */
export function LampIcon({ color, size, focused }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5c2 2.4 3 4 3 5.6a3 3 0 0 1-6 0c0-1.6 1-3.2 3-5.6Z"
        fill={focused ? color : 'none'}
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d="M2.5 14h19c-.9 4.2-4.5 7-9.5 7s-8.6-2.8-9.5-7Z"
        fill={focused ? color : 'none'}
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** A crescent, for the Panchanga and festivals. */
export function MoonIcon({ color, size, focused }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20.5 14.5A9 9 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11Z"
        fill={focused ? color : 'none'}
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
