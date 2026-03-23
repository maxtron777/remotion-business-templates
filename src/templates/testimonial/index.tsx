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
import { colours, fonts, spacing } from '../../styles/theme';
import type { TestimonialProps } from './schema';

/**
 * Client Testimonial Video Template
 *
 * Structure:
 * 1. Logo fade-in (frames 0–30)
 * 2. Client photo + name slide in (frames 25–onwards)
 * 3. Quote animates in word by word (frames 45–onwards)
 * 4. Brand outro with logo (final 40 frames)
 *
 * Designed for 1080x1080 (square) — ideal for Instagram and LinkedIn.
 */
export const Testimonial: React.FC<TestimonialProps> = ({
  clientName,
  clientTitle,
  clientPhoto,
  quote,
  brandColor,
  logoUrl,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Phase timing (in frames) ---
  const logoStart = 0;
  const clientStart = 25;
  const quoteStart = 50;
  const outroStart = duration - 45;

  // --- Outro fade ---
  const outroOpacity = interpolate(
    frame,
    [outroStart, outroStart + 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // --- Client photo animation ---
  const photoScale = spring({
    frame: frame - clientStart,
    fps,
    config: { damping: 14, stiffness: 80, mass: 0.6 },
  });

  const photoOpacity = interpolate(
    frame - clientStart,
    [0, 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // --- Quote marks decoration ---
  const quoteMarkOpacity = interpolate(
    frame - quoteStart,
    [0, 12],
    [0, 0.15],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colours.white,
        fontFamily: fonts.heading,
      }}
    >
      {/* Accent bar at top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: brandColor,
        }}
      />

      {/* Phase 1: Logo intro */}
      <Sequence from={logoStart} durationInFrames={outroStart}>
        <AbsoluteFill
          style={{
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: spacing.xxl,
          }}
        >
          <Logo src={logoUrl} maxWidth={180} maxHeight={60} animation="fade" />
        </AbsoluteFill>
      </Sequence>

      {/* Phase 2: Client photo and name */}
      <Sequence from={clientStart} durationInFrames={outroStart - clientStart}>
        <AbsoluteFill
          style={{
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 120,
          }}
        >
          {/* Client photo with circular crop */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: '50%',
              overflow: 'hidden',
              border: `4px solid ${brandColor}`,
              opacity: photoOpacity,
              transform: `scale(${photoScale})`,
              marginBottom: spacing.md,
            }}
          >
            <Img
              src={clientPhoto}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Client name */}
          <AnimatedText
            text={clientName}
            mode="fade"
            delay={10}
            fontSize={28}
            fontWeight={700}
            colour={colours.dark}
          />

          {/* Client title */}
          <AnimatedText
            text={clientTitle}
            mode="fade"
            delay={18}
            fontSize={18}
            fontWeight={400}
            colour={colours.muted}
            style={{ marginTop: spacing.xs }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Phase 3: Quote text — word by word */}
      <Sequence from={quoteStart} durationInFrames={outroStart - quoteStart}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: spacing.xxl,
            paddingTop: 320,
          }}
        >
          {/* Decorative opening quote mark */}
          <div
            style={{
              fontSize: 200,
              fontWeight: 900,
              color: brandColor,
              opacity: quoteMarkOpacity,
              position: 'absolute',
              top: 280,
              left: 60,
              lineHeight: 1,
              fontFamily: 'Georgia, serif',
            }}
          >
            &ldquo;
          </div>

          {/* Quote text */}
          <AnimatedText
            text={`"${quote}"`}
            mode="word-by-word"
            delay={0}
            stagger={3}
            fontSize={26}
            fontWeight={500}
            colour={colours.dark}
            lineHeight={1.6}
            maxWidth={800}
            style={{ position: 'relative', zIndex: 1 }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Phase 4: Outro — brand card */}
      <Sequence from={outroStart}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: brandColor,
            opacity: outroOpacity,
          }}
        >
          <Logo
            src={logoUrl}
            maxWidth={280}
            maxHeight={100}
            animation="scale"
            delay={5}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
