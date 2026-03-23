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
import { Logo } from '../../components/Logo';
import { AnimatedText } from '../../components/AnimatedText';
import { colours, fonts, spacing, fontSize } from '../../styles/theme';
import type { SocialAdProps } from './schema';

/**
 * Social Media Advertisement Template
 *
 * Adapts to different platforms via the `platform` prop, which adjusts
 * the overall styling emphasis (the composition dimensions are set in Root.tsx).
 *
 * Structure:
 * 1. Background image with overlay fade-in (frames 0–15)
 * 2. Logo appears top-left/centre (frames 5–onwards)
 * 3. Headline animates in with impact (frames 15–onwards)
 * 4. Subheadline fades in (frames 35–onwards)
 * 5. CTA button bounces in (frames 55–onwards)
 *
 * Duration: 120 frames (4 seconds at 30fps)
 */
export const SocialAd: React.FC<SocialAdProps> = ({
  headline,
  subheadline,
  ctaText,
  ctaUrl,
  backgroundImage,
  brandColor,
  logoUrl,
  platform,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Whether the layout is landscape (Facebook/LinkedIn) or square (Instagram)
  const isLandscape = width > height;

  // --- Background parallax / zoom ---
  const bgScale = interpolate(frame, [0, 120], [1.05, 1.12], {
    extrapolateRight: 'clamp',
  });

  // --- Overlay opacity ---
  const overlayOpacity = interpolate(frame, [0, 15], [0.3, 0.7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- CTA button spring ---
  const ctaScale = spring({
    frame: frame - 55,
    fps,
    config: { damping: 10, stiffness: 100, mass: 0.5 },
  });

  const ctaOpacity = interpolate(frame - 55, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Gradient direction based on layout ---
  const gradientDirection = isLandscape ? 'to right' : 'to top';

  return (
    <AbsoluteFill style={{ fontFamily: fonts.heading }}>
      {/* Background image */}
      <AbsoluteFill style={{ transform: `scale(${bgScale})` }}>
        <Img
          src={backgroundImage}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>

      {/* Gradient overlay */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${gradientDirection}, rgba(0,0,0,${overlayOpacity}) 0%, rgba(0,0,0,${overlayOpacity * 0.3}) 100%)`,
        }}
      />

      {/* Coloured accent overlay */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, ${brandColor}33 0%, transparent 60%)`,
        }}
      />

      {/* Content layout */}
      <AbsoluteFill
        style={{
          justifyContent: isLandscape ? 'center' : 'flex-end',
          alignItems: isLandscape ? 'flex-start' : 'center',
          padding: isLandscape
            ? `${spacing.xxl}px ${spacing.xxxl}px`
            : `${spacing.xxl}px ${spacing.xl}px ${spacing.xxxl * 1.5}px`,
        }}
      >
        {/* Logo — positioned at top for square, inline for landscape */}
        <Sequence from={5}>
          <div
            style={{
              position: isLandscape ? 'absolute' : 'absolute',
              top: spacing.xl,
              left: isLandscape ? spacing.xl : undefined,
              right: isLandscape ? undefined : undefined,
              width: isLandscape ? undefined : '100%',
              display: 'flex',
              justifyContent: isLandscape ? 'flex-start' : 'center',
            }}
          >
            <Logo
              src={logoUrl}
              maxWidth={isLandscape ? 140 : 160}
              maxHeight={50}
              animation="fade"
            />
          </div>
        </Sequence>

        {/* Text content block */}
        <div
          style={{
            maxWidth: isLandscape ? '55%' : '90%',
            textAlign: isLandscape ? 'left' : 'center',
          }}
        >
          {/* Headline */}
          <Sequence from={15}>
            <AnimatedText
              text={headline}
              mode="word-by-word"
              stagger={3}
              fontSize={isLandscape ? fontSize.xxxl : fontSize.xxxl}
              fontWeight={800}
              colour={colours.white}
              lineHeight={1.15}
              textAlign={isLandscape ? 'left' : 'center'}
            />
          </Sequence>

          {/* Subheadline */}
          <Sequence from={35}>
            <AnimatedText
              text={subheadline}
              mode="fade"
              fontSize={isLandscape ? fontSize.lg : fontSize.lg}
              fontWeight={400}
              colour="rgba(255,255,255,0.85)"
              lineHeight={1.5}
              textAlign={isLandscape ? 'left' : 'center'}
              style={{ marginTop: spacing.lg }}
            />
          </Sequence>

          {/* CTA Button */}
          <Sequence from={55}>
            <div
              style={{
                marginTop: spacing.xl,
                display: 'flex',
                flexDirection: 'column',
                alignItems: isLandscape ? 'flex-start' : 'center',
                gap: spacing.sm,
                opacity: ctaOpacity,
                transform: `scale(${ctaScale})`,
              }}
            >
              <div
                style={{
                  backgroundColor: brandColor,
                  color: colours.white,
                  padding: `${spacing.md}px ${spacing.xl}px`,
                  borderRadius: 8,
                  fontSize: fontSize.lg,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                  boxShadow: `0 4px 20px ${brandColor}66`,
                }}
              >
                {ctaText}
              </div>

              {/* URL beneath button */}
              <span
                style={{
                  fontSize: fontSize.sm,
                  color: 'rgba(255,255,255,0.5)',
                  fontWeight: 400,
                }}
              >
                {ctaUrl}
              </span>
            </div>
          </Sequence>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
