import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

type AnimationMode = 'word-by-word' | 'char-by-char' | 'fade' | 'typewriter';

interface AnimatedTextProps {
  /** The text content to animate */
  text: string;
  /** How the text should animate in */
  mode?: AnimationMode;
  /** Delay before animation starts (in frames) */
  delay?: number;
  /** Frames between each word/character appearing */
  stagger?: number;
  /** Font size in pixels */
  fontSize?: number;
  /** Font weight */
  fontWeight?: number | string;
  /** Text colour */
  colour?: string;
  /** Font family */
  fontFamily?: string;
  /** Text alignment */
  textAlign?: React.CSSProperties['textAlign'];
  /** Line height multiplier */
  lineHeight?: number;
  /** Maximum width constraint */
  maxWidth?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
}

/**
 * Versatile animated text component supporting multiple entrance animations.
 * Use word-by-word for quotes, char-by-char for dramatic reveals,
 * fade for subtle entrances, and typewriter for a typing effect.
 */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  mode = 'fade',
  delay = 0,
  stagger = 4,
  fontSize: size = 32,
  fontWeight = 600,
  colour = '#0F172A',
  fontFamily = 'Inter, system-ui, sans-serif',
  textAlign = 'center',
  lineHeight = 1.4,
  maxWidth,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /** Simple fade-in for the entire text block */
  if (mode === 'fade') {
    const opacity = interpolate(frame - delay, [0, 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const translateY = interpolate(frame - delay, [0, 20], [15, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <div
        style={{
          fontSize: size,
          fontWeight,
          color: colour,
          fontFamily,
          textAlign,
          lineHeight,
          maxWidth,
          opacity,
          transform: `translateY(${translateY}px)`,
          ...style,
        }}
      >
        {text}
      </div>
    );
  }

  /** Typewriter effect — characters appear one at a time with a cursor */
  if (mode === 'typewriter') {
    const charsVisible = Math.floor(
      interpolate(frame - delay, [0, text.length * stagger], [0, text.length], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    );

    const cursorOpacity = Math.round(((frame - delay) % 20) / 10) === 0 ? 1 : 0;

    return (
      <div
        style={{
          fontSize: size,
          fontWeight,
          color: colour,
          fontFamily,
          textAlign,
          lineHeight,
          maxWidth,
          ...style,
        }}
      >
        {text.slice(0, charsVisible)}
        <span style={{ opacity: cursorOpacity, color: colour }}>|</span>
      </div>
    );
  }

  // Split into tokens based on mode
  const tokens = mode === 'word-by-word' ? text.split(' ') : text.split('');
  const separator = mode === 'word-by-word' ? ' ' : '';

  return (
    <div
      style={{
        fontSize: size,
        fontWeight,
        color: colour,
        fontFamily,
        textAlign,
        lineHeight,
        maxWidth,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent:
          textAlign === 'center'
            ? 'center'
            : textAlign === 'right'
              ? 'flex-end'
              : 'flex-start',
        gap: mode === 'word-by-word' ? '0.3em' : 0,
        ...style,
      }}
    >
      {tokens.map((token, index) => {
        const tokenDelay = delay + index * stagger;

        const scale = spring({
          frame: frame - tokenDelay,
          fps,
          config: {
            damping: 15,
            stiffness: 120,
            mass: 0.4,
          },
        });

        const opacity = interpolate(
          frame - tokenDelay,
          [0, 8],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        );

        const translateY = interpolate(
          frame - tokenDelay,
          [0, 8],
          [10, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        );

        return (
          <span
            key={`${index}-${token}`}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
              whiteSpace: mode === 'char-by-char' ? 'pre' : undefined,
            }}
          >
            {token}
            {separator}
          </span>
        );
      })}
    </div>
  );
};
