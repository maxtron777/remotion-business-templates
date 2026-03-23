import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
} from 'remotion';
import { colours, fonts, spacing, fontSize } from '../../styles/theme';
import type { BrandedIntroProps } from './schema';

/**
 * Branded Intro / Bumper Template
 *
 * A short (5–10 second) branded intro for videos.
 *
 * Structure:
 * 1. Animated gradient background (continuous)
 * 2. Logo scales in with spring (frames 0–20)
 * 3. Brand name types in (frames 20–50)
 * 4. Tagline fades in beneath (frames 45–onwards)
 * 5. Subtle animated gradient orbs for visual interest
 *
 * Designed for 1920x1080 (16:9) — standard video bumper.
 * Duration: 210 frames (7 seconds at 30fps)
 */
export const BrandedIntro: React.FC<BrandedIntroProps> = ({
  brandName,
  tagline,
  logoUrl,
  brandColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // --- Logo spring animation ---
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 60, mass: 0.8 },
  });

  const logoOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Brand name typewriter ---
  const nameStart = 25;
  const charsPerFrame = 0.6;
  const nameCharsVisible = Math.min(
    Math.floor(Math.max(0, (frame - nameStart) * charsPerFrame)),
    brandName.length
  );

  const nameOpacity = interpolate(frame - nameStart, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Blinking cursor for typewriter
  const cursorVisible =
    frame >= nameStart &&
    frame < nameStart + brandName.length / charsPerFrame + 30;
  const cursorBlink = Math.round(((frame - nameStart) % 16) / 8) === 0;

  // --- Tagline fade ---
  const taglineStart = 55;
  const taglineOpacity = interpolate(
    frame - taglineStart,
    [0, 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const taglineSlide = interpolate(
    frame - taglineStart,
    [0, 20],
    [12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // --- Animated gradient orbs ---
  const orb1X = interpolate(frame, [0, 210], [0, 120], {
    extrapolateRight: 'clamp',
  });
  const orb1Y = interpolate(frame, [0, 210], [0, -60], {
    extrapolateRight: 'clamp',
  });
  const orb2X = interpolate(frame, [0, 210], [0, -80], {
    extrapolateRight: 'clamp',
  });
  const orb2Y = interpolate(frame, [0, 210], [0, 40], {
    extrapolateRight: 'clamp',
  });

  // --- Underline animation beneath brand name ---
  const underlineWidth = interpolate(
    frame - (nameStart + brandName.length / charsPerFrame),
    [0, 15],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0A0F',
        fontFamily: fonts.heading,
        overflow: 'hidden',
      }}
    >
      {/* Animated gradient orbs for visual depth */}
      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${brandColor}40 0%, transparent 70%)`,
          top: height * 0.2 + orb1Y,
          left: width * 0.15 + orb1X,
          filter: 'blur(60px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}35 0%, transparent 70%)`,
          bottom: height * 0.15 + orb2Y,
          right: width * 0.1 + orb2X,
          filter: 'blur(50px)',
        }}
      />

      {/* Subtle grid pattern overlay */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content — centred vertically */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: spacing.lg,
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            marginBottom: spacing.md,
          }}
        >
          <Img
            src={logoUrl}
            style={{
              maxWidth: 240,
              maxHeight: 80,
              objectFit: 'contain',
            }}
          />
        </div>

        {/* Brand name — typewriter effect */}
        <div
          style={{
            opacity: nameOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: fontSize.display,
              fontWeight: 800,
              color: colours.white,
              letterSpacing: -1,
              lineHeight: 1.1,
            }}
          >
            {brandName.slice(0, nameCharsVisible)}
            {cursorVisible && (
              <span
                style={{
                  opacity: cursorBlink ? 1 : 0,
                  color: brandColor,
                  fontWeight: 300,
                }}
              >
                |
              </span>
            )}
          </div>

          {/* Animated underline */}
          <div
            style={{
              height: 3,
              width: `${underlineWidth}%`,
              background: `linear-gradient(90deg, ${brandColor}, ${accentColor})`,
              borderRadius: 2,
              marginTop: spacing.sm,
            }}
          />
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineSlide}px)`,
            fontSize: fontSize.xl,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.6)',
            letterSpacing: 2,
            textTransform: 'uppercase',
            marginTop: spacing.sm,
          }}
        >
          {tagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
