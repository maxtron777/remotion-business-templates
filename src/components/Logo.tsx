import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
} from 'remotion';

interface LogoProps {
  /** URL of the logo image */
  src: string;
  /** Maximum width of the logo in pixels */
  maxWidth?: number;
  /** Maximum height of the logo in pixels */
  maxHeight?: number;
  /** Delay before the logo starts animating in (in frames) */
  delay?: number;
  /** Animation style */
  animation?: 'fade' | 'scale' | 'slide-up';
}

/**
 * Reusable logo component with configurable entrance animation.
 * Handles fade-in, scale-in, or slide-up transitions.
 */
export const Logo: React.FC<LogoProps> = ({
  src,
  maxWidth = 200,
  maxHeight = 80,
  delay = 0,
  animation = 'scale',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spring-based scale animation for a natural feel
  const scaleValue = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 80,
      mass: 0.5,
    },
  });

  // Opacity fades in over 15 frames after the delay
  const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Slide-up offset
  const translateY = interpolate(frame - delay, [0, 20], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Build transform based on animation type
  const getTransform = (): string => {
    switch (animation) {
      case 'scale':
        return `scale(${scaleValue})`;
      case 'slide-up':
        return `translateY(${translateY}px)`;
      case 'fade':
      default:
        return 'none';
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        transform: getTransform(),
      }}
    >
      <Img
        src={src}
        style={{
          maxWidth,
          maxHeight,
          objectFit: 'contain',
        }}
      />
    </div>
  );
};
