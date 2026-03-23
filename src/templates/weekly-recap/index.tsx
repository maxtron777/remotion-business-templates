import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { Logo } from '../../components/Logo';
import { AnimatedText } from '../../components/AnimatedText';
import { CountUp } from '../../components/CountUp';
import { colours, fonts, spacing, fontSize } from '../../styles/theme';
import type { WeeklyRecapProps } from './schema';

// --- Phase durations (in frames) ---
const TITLE_DURATION = 50;
const METRICS_DURATION = 90;
const HIGHLIGHTS_DURATION = 80;
const CLOSING_DURATION = 40;

/**
 * Weekly Recap / Business Metrics Video Template
 *
 * Structure:
 * 1. Title card with logo and reporting period (0–50)
 * 2. Metrics grid with animated counters and change indicators (50–140)
 * 3. Highlights list — items animate in sequentially (140–220)
 * 4. Closing card with logo (220–260)
 *
 * Designed for 1920x1080 (16:9) — ideal for LinkedIn, YouTube, or internal comms.
 * Duration: 260 frames (~8.7 seconds at 30fps)
 */
export const WeeklyRecap: React.FC<WeeklyRecapProps> = ({
  title,
  period,
  metrics,
  highlights,
  brandColor,
  logoUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase start frames
  const titleStart = 0;
  const metricsStart = TITLE_DURATION;
  const highlightsStart = metricsStart + METRICS_DURATION;
  const closingStart = highlightsStart + HIGHLIGHTS_DURATION;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colours.light,
        fontFamily: fonts.heading,
      }}
    >
      {/* Phase 1: Title card */}
      <Sequence from={titleStart} durationInFrames={TITLE_DURATION}>
        <TitleCard
          title={title}
          period={period}
          logoUrl={logoUrl}
          brandColor={brandColor}
        />
      </Sequence>

      {/* Phase 2: Metrics grid */}
      <Sequence from={metricsStart} durationInFrames={METRICS_DURATION}>
        <MetricsGrid metrics={metrics} brandColor={brandColor} />
      </Sequence>

      {/* Phase 3: Highlights */}
      <Sequence from={highlightsStart} durationInFrames={HIGHLIGHTS_DURATION}>
        <HighlightsSlide
          highlights={highlights}
          brandColor={brandColor}
        />
      </Sequence>

      {/* Phase 4: Closing */}
      <Sequence from={closingStart} durationInFrames={CLOSING_DURATION}>
        <ClosingCard brandColor={brandColor} logoUrl={logoUrl} />
      </Sequence>
    </AbsoluteFill>
  );
};

// --- Sub-components ---

const TitleCard: React.FC<{
  title: string;
  period: string;
  logoUrl: string;
  brandColor: string;
}> = ({ title, period, logoUrl, brandColor }) => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brandColor,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: bgOpacity,
      }}
    >
      <Logo
        src={logoUrl}
        maxWidth={200}
        maxHeight={70}
        animation="scale"
      />

      <AnimatedText
        text={title}
        mode="fade"
        delay={10}
        fontSize={fontSize.xxxl}
        fontWeight={800}
        colour={colours.white}
        style={{ marginTop: spacing.xl }}
      />

      <AnimatedText
        text={period}
        mode="fade"
        delay={20}
        fontSize={fontSize.lg}
        fontWeight={400}
        colour="rgba(255,255,255,0.7)"
        style={{ marginTop: spacing.sm }}
      />
    </AbsoluteFill>
  );
};

const MetricsGrid: React.FC<{
  metrics: WeeklyRecapProps['metrics'];
  brandColor: string;
}> = ({ metrics, brandColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colours.light,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xxxl,
      }}
    >
      {/* Section title */}
      <AnimatedText
        text="Key Metrics"
        mode="fade"
        fontSize={fontSize.xxl}
        fontWeight={700}
        colour={colours.dark}
        style={{
          position: 'absolute',
          top: spacing.xxxl,
        }}
      />

      {/* Metrics grid — 2x2 layout */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: spacing.xl,
          maxWidth: 900,
        }}
      >
        {metrics.slice(0, 4).map((metric, index) => {
          const cardDelay = 10 + index * 8;

          const cardScale = spring({
            frame: frame - cardDelay,
            fps,
            config: { damping: 14, stiffness: 100, mass: 0.5 },
          });

          const cardOpacity = interpolate(
            frame - cardDelay,
            [0, 10],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={index}
              style={{
                backgroundColor: colours.white,
                borderRadius: 12,
                padding: `${spacing.xl}px ${spacing.xxl}px`,
                minWidth: 380,
                textAlign: 'center',
                transform: `scale(${cardScale})`,
                opacity: cardOpacity,
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: `1px solid ${colours.border}`,
              }}
            >
              {/* Metric label */}
              <div
                style={{
                  fontSize: fontSize.md,
                  fontWeight: 500,
                  color: colours.muted,
                  marginBottom: spacing.sm,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
              >
                {metric.label}
              </div>

              {/* Animated counter */}
              <CountUp
                value={metric.value}
                delay={cardDelay + 5}
                duration={40}
                decimals={metric.value % 1 !== 0 ? 1 : 0}
                prefix={metric.prefix || ''}
                suffix={metric.suffix || ''}
                fontSize={fontSize.display}
                fontWeight={800}
                colour={colours.dark}
              />

              {/* Change indicator */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: spacing.xs,
                  marginTop: spacing.sm,
                  fontSize: fontSize.md,
                  fontWeight: 600,
                  color: metric.isPositive
                    ? colours.positive
                    : colours.negative,
                }}
              >
                <span>{metric.isPositive ? '\u25B2' : '\u25BC'}</span>
                <span>
                  {metric.isPositive ? '+' : ''}
                  {metric.change}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const HighlightsSlide: React.FC<{
  highlights: string[];
  brandColor: string;
}> = ({ highlights, brandColor }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colours.white,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xxxl,
      }}
    >
      {/* Section title */}
      <AnimatedText
        text="Highlights"
        mode="fade"
        fontSize={fontSize.xxl}
        fontWeight={700}
        colour={colours.dark}
        style={{
          position: 'absolute',
          top: spacing.xxxl,
        }}
      />

      {/* Highlights list */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.lg,
          maxWidth: 800,
        }}
      >
        {highlights.map((highlight, index) => {
          const itemDelay = 10 + index * 12;

          const itemOpacity = interpolate(
            frame - itemDelay,
            [0, 12],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          const slideX = interpolate(
            frame - itemDelay,
            [0, 12],
            [-30, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: spacing.md,
                opacity: itemOpacity,
                transform: `translateX(${slideX}px)`,
              }}
            >
              {/* Numbered circle */}
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  backgroundColor: brandColor,
                  color: colours.white,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontSize: fontSize.md,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </div>

              {/* Highlight text */}
              <span
                style={{
                  fontSize: fontSize.xl,
                  fontWeight: 500,
                  color: colours.dark,
                  lineHeight: 1.4,
                  paddingTop: 4,
                }}
              >
                {highlight}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ClosingCard: React.FC<{
  brandColor: string;
  logoUrl: string;
}> = ({ brandColor, logoUrl }) => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brandColor,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: bgOpacity,
      }}
    >
      <Logo
        src={logoUrl}
        maxWidth={260}
        maxHeight={90}
        animation="scale"
        delay={5}
      />

      <AnimatedText
        text="See you next week"
        mode="fade"
        delay={12}
        fontSize={fontSize.xl}
        fontWeight={400}
        colour="rgba(255,255,255,0.7)"
        style={{ marginTop: spacing.lg }}
      />
    </AbsoluteFill>
  );
};
