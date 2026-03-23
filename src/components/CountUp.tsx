import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface CountUpProps {
  /** The target number to count up to */
  value: number;
  /** Delay before counting starts (in frames) */
  delay?: number;
  /** Duration of the count animation (in frames) */
  duration?: number;
  /** Number of decimal places to display */
  decimals?: number;
  /** Prefix (e.g. "$", "AU$") */
  prefix?: string;
  /** Suffix (e.g. "%", "k", "+") */
  suffix?: string;
  /** Font size in pixels */
  fontSize?: number;
  /** Font weight */
  fontWeight?: number | string;
  /** Text colour */
  colour?: string;
  /** Font family */
  fontFamily?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
}

/**
 * Animated number counter that counts from 0 to the target value.
 * Supports prefixes (currency symbols), suffixes (units), and decimal places.
 * Uses easeOut interpolation for a natural deceleration feel.
 */
export const CountUp: React.FC<CountUpProps> = ({
  value,
  delay = 0,
  duration = 30,
  decimals = 0,
  prefix = '',
  suffix = '',
  fontSize: size = 48,
  fontWeight = 700,
  colour = '#0F172A',
  fontFamily = 'Inter, system-ui, sans-serif',
  style = {},
}) => {
  const frame = useCurrentFrame();

  // Interpolate from 0 to target value with easeOut
  const currentValue = interpolate(
    frame - delay,
    [0, duration],
    [0, value],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: (t) => 1 - Math.pow(1 - t, 3), // cubic ease-out
    }
  );

  // Opacity fade-in at the start
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Format the number with locale-aware separators
  const formatted = currentValue.toLocaleString('en-AU', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span
      style={{
        fontSize: size,
        fontWeight,
        color: colour,
        fontFamily,
        opacity,
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
