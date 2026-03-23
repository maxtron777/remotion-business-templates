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
import type { PropertyListingProps } from './schema';

// --- Constants ---
const HERO_DURATION = 60;
const FEATURE_DURATION = 60;
const PRICE_DURATION = 60;
const CTA_DURATION = 45;

/**
 * Property Listing Video Template
 *
 * Structure:
 * 1. Hero image with property name + location overlay (0–60)
 * 2. Feature slides with icons — cycles through images (60–120)
 * 3. Price card with bedroom/bathroom count (120–180)
 * 4. Contact CTA with logo (180–225)
 *
 * Designed for 1080x1080 (square) — ideal for Instagram and Facebook.
 */
export const PropertyListing: React.FC<PropertyListingProps> = ({
  propertyName,
  location,
  price,
  bedrooms,
  bathrooms,
  features,
  images,
  brandColor,
  logoUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase start frames
  const heroStart = 0;
  const featureStart = HERO_DURATION;
  const priceStart = featureStart + FEATURE_DURATION;
  const ctaStart = priceStart + PRICE_DURATION;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colours.dark,
        fontFamily: fonts.heading,
      }}
    >
      {/* Phase 1: Hero image with property name overlay */}
      <Sequence from={heroStart} durationInFrames={HERO_DURATION}>
        <HeroSlide
          image={images[0]}
          propertyName={propertyName}
          location={location}
          brandColor={brandColor}
        />
      </Sequence>

      {/* Phase 2: Features with cycling background images */}
      <Sequence from={featureStart} durationInFrames={FEATURE_DURATION}>
        <FeatureSlide
          features={features}
          images={images}
          brandColor={brandColor}
        />
      </Sequence>

      {/* Phase 3: Price card */}
      <Sequence from={priceStart} durationInFrames={PRICE_DURATION}>
        <PriceSlide
          price={price}
          bedrooms={bedrooms}
          bathrooms={bathrooms}
          brandColor={brandColor}
          image={images[images.length > 1 ? 1 : 0]}
        />
      </Sequence>

      {/* Phase 4: CTA with logo */}
      <Sequence from={ctaStart} durationInFrames={CTA_DURATION}>
        <CtaSlide
          brandColor={brandColor}
          logoUrl={logoUrl}
          location={location}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

// --- Sub-components ---

const HeroSlide: React.FC<{
  image: string;
  propertyName: string;
  location: string;
  brandColor: string;
}> = ({ image, propertyName, location, brandColor }) => {
  const frame = useCurrentFrame();

  // Ken Burns effect — slow zoom
  const scale = interpolate(frame, [0, HERO_DURATION], [1, 1.08], {
    extrapolateRight: 'clamp',
  });

  const overlayOpacity = interpolate(frame, [0, 15], [0, 0.55], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textOpacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textSlide = interpolate(frame, [10, 25], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      {/* Background image with Ken Burns zoom */}
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <Img
          src={image}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>

      {/* Dark overlay */}
      <AbsoluteFill
        style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
      />

      {/* Text overlay */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          padding: spacing.xxl,
          paddingBottom: spacing.xxxl,
        }}
      >
        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textSlide}px)`,
          }}
        >
          {/* Location tag */}
          <div
            style={{
              display: 'inline-block',
              backgroundColor: brandColor,
              color: colours.white,
              padding: `${spacing.xs}px ${spacing.md}px`,
              borderRadius: 4,
              fontSize: fontSize.sm,
              fontWeight: 600,
              marginBottom: spacing.sm,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            {location}
          </div>

          {/* Property name */}
          <div
            style={{
              fontSize: fontSize.xxxl,
              fontWeight: 800,
              color: colours.white,
              lineHeight: 1.1,
              textShadow: '0 2px 12px rgba(0,0,0,0.4)',
            }}
          >
            {propertyName}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const FeatureSlide: React.FC<{
  features: string[];
  images: string[];
  brandColor: string;
}> = ({ features, images, brandColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background image — cycle through available images
  const bgImageIndex = Math.min(
    Math.floor(frame / 30) % images.length,
    images.length - 1
  );

  return (
    <AbsoluteFill>
      {/* Blurred background image */}
      <AbsoluteFill>
        <Img
          src={images[bgImageIndex]}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(8px) brightness(0.3)',
            transform: 'scale(1.1)',
          }}
        />
      </AbsoluteFill>

      {/* Features grid */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: spacing.xxl,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.md,
            maxWidth: 800,
          }}
        >
          {/* Section title */}
          <AnimatedText
            text="Features & Amenities"
            mode="fade"
            fontSize={fontSize.xl}
            fontWeight={700}
            colour={colours.white}
            style={{ marginBottom: spacing.lg }}
          />

          {/* Feature items */}
          {features.slice(0, 6).map((feature, i) => {
            const itemDelay = 10 + i * 6;
            const itemOpacity = interpolate(
              frame - itemDelay,
              [0, 10],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const slideX = interpolate(
              frame - itemDelay,
              [0, 10],
              [-20, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: spacing.md,
                  opacity: itemOpacity,
                  transform: `translateX(${slideX}px)`,
                }}
              >
                {/* Bullet dot */}
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: brandColor,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: fontSize.lg,
                    color: colours.white,
                    fontWeight: 500,
                  }}
                >
                  {feature}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const PriceSlide: React.FC<{
  price: string;
  bedrooms: number;
  bathrooms: number;
  brandColor: string;
  image: string;
}> = ({ price, bedrooms, bathrooms, brandColor, image }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80, mass: 0.5 },
  });

  return (
    <AbsoluteFill>
      {/* Background */}
      <AbsoluteFill>
        <Img
          src={image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(0.25)',
            transform: 'scale(1.15)',
          }}
        />
      </AbsoluteFill>

      {/* Price card */}
      <AbsoluteFill
        style={{ justifyContent: 'center', alignItems: 'center' }}
      >
        <div
          style={{
            backgroundColor: colours.white,
            borderRadius: 16,
            padding: `${spacing.xxl}px ${spacing.xxxl}px`,
            textAlign: 'center',
            transform: `scale(${cardScale})`,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}
        >
          {/* Price */}
          <div
            style={{
              fontSize: fontSize.display,
              fontWeight: 800,
              color: brandColor,
              marginBottom: spacing.md,
            }}
          >
            {price}
          </div>

          {/* Divider */}
          <div
            style={{
              width: 60,
              height: 3,
              backgroundColor: brandColor,
              margin: `0 auto ${spacing.lg}px`,
              borderRadius: 2,
            }}
          />

          {/* Bed / Bath stats */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: spacing.xl,
              fontSize: fontSize.lg,
              color: colours.muted,
              fontWeight: 500,
            }}
          >
            <span>{bedrooms} Bedroom{bedrooms !== 1 ? 's' : ''}</span>
            <span style={{ color: colours.border }}>|</span>
            <span>{bathrooms} Bathroom{bathrooms !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const CtaSlide: React.FC<{
  brandColor: string;
  logoUrl: string;
  location: string;
}> = ({ brandColor, logoUrl, location }) => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 12], [0, 1], {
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
      <Logo src={logoUrl} maxWidth={260} maxHeight={90} animation="scale" delay={5} />

      <AnimatedText
        text="Book your stay today"
        mode="fade"
        delay={15}
        fontSize={fontSize.xxl}
        fontWeight={700}
        colour={colours.white}
        style={{ marginTop: spacing.lg }}
      />

      <AnimatedText
        text={location}
        mode="fade"
        delay={22}
        fontSize={fontSize.md}
        fontWeight={400}
        colour="rgba(255,255,255,0.8)"
        style={{ marginTop: spacing.sm }}
      />
    </AbsoluteFill>
  );
};
