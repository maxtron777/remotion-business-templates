import React from 'react';
import { Composition } from 'remotion';

import { Testimonial } from './templates/testimonial';
import { testimonialSchema } from './templates/testimonial/schema';

import { PropertyListing } from './templates/property-listing';
import { propertyListingSchema } from './templates/property-listing/schema';

import { SocialAd } from './templates/social-ad';
import { socialAdSchema } from './templates/social-ad/schema';

import { BrandedIntro } from './templates/branded-intro';
import { brandedIntroSchema } from './templates/branded-intro/schema';

import { WeeklyRecap } from './templates/weekly-recap';
import { weeklyRecapSchema } from './templates/weekly-recap/schema';

/**
 * Root composition — registers all business video templates with Remotion.
 *
 * Each composition has:
 * - Sensible default props (overridden via Remotion Studio or CLI)
 * - Appropriate dimensions for its use case
 * - A Zod schema for prop validation and the Studio props editor
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* --- Testimonial --- */}
      <Composition
        id="Testimonial"
        component={Testimonial}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1080}
        schema={testimonialSchema}
        defaultProps={{
          clientName: 'Jane Smith',
          clientTitle: 'Marketing Director',
          clientPhoto:
            'https://placehold.co/400x400/e2e8f0/64748b?text=Client',
          quote:
            'Working with this team transformed our business. The results exceeded every expectation we had.',
          brandColor: '#2563EB',
          logoUrl:
            'https://placehold.co/300x80/2563eb/ffffff?text=LOGO',
          duration: 180,
        }}
      />

      {/* --- Property Listing --- */}
      <Composition
        id="PropertyListing"
        component={PropertyListing}
        durationInFrames={225}
        fps={30}
        width={1080}
        height={1080}
        schema={propertyListingSchema}
        defaultProps={{
          propertyName: 'Luxury Beachfront Villa',
          location: 'Santa Marta, Colombia',
          price: '$350 / night',
          bedrooms: 3,
          bathrooms: 2,
          features: [
            'Ocean view',
            'Private pool',
            'Air conditioning',
            'Free Wi-Fi',
            'Fully equipped kitchen',
            'Secure parking',
          ],
          images: [
            'https://placehold.co/1080x720/e2e8f0/64748b?text=Property+1',
            'https://placehold.co/1080x720/e2e8f0/64748b?text=Property+2',
            'https://placehold.co/1080x720/e2e8f0/64748b?text=Property+3',
          ],
          brandColor: '#2563EB',
          logoUrl:
            'https://placehold.co/300x80/2563eb/ffffff?text=LOGO',
        }}
      />

      {/* --- Social Ad (Instagram — square) --- */}
      <Composition
        id="SocialAd-Instagram"
        component={SocialAd}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1080}
        schema={socialAdSchema}
        defaultProps={{
          headline: 'Grow Your Business 3x Faster',
          subheadline:
            'Data-driven marketing strategies that deliver measurable results.',
          ctaText: 'Get Started',
          ctaUrl: 'www.example.com',
          backgroundImage:
            'https://placehold.co/1200x1200/1e293b/64748b?text=Background',
          brandColor: '#2563EB',
          logoUrl:
            'https://placehold.co/300x80/ffffff/2563eb?text=LOGO',
          platform: 'instagram',
        }}
      />

      {/* --- Social Ad (Facebook — landscape) --- */}
      <Composition
        id="SocialAd-Facebook"
        component={SocialAd}
        durationInFrames={120}
        fps={30}
        width={1200}
        height={628}
        schema={socialAdSchema}
        defaultProps={{
          headline: 'Grow Your Business 3x Faster',
          subheadline:
            'Data-driven marketing strategies that deliver measurable results.',
          ctaText: 'Learn More',
          ctaUrl: 'www.example.com',
          backgroundImage:
            'https://placehold.co/1200x628/1e293b/64748b?text=Background',
          brandColor: '#2563EB',
          logoUrl:
            'https://placehold.co/300x80/ffffff/2563eb?text=LOGO',
          platform: 'facebook',
        }}
      />

      {/* --- Social Ad (LinkedIn — landscape) --- */}
      <Composition
        id="SocialAd-LinkedIn"
        component={SocialAd}
        durationInFrames={120}
        fps={30}
        width={1200}
        height={627}
        schema={socialAdSchema}
        defaultProps={{
          headline: 'Grow Your Business 3x Faster',
          subheadline:
            'Data-driven marketing strategies that deliver measurable results.',
          ctaText: 'Connect With Us',
          ctaUrl: 'www.example.com',
          backgroundImage:
            'https://placehold.co/1200x627/1e293b/64748b?text=Background',
          brandColor: '#2563EB',
          logoUrl:
            'https://placehold.co/300x80/ffffff/2563eb?text=LOGO',
          platform: 'linkedin',
        }}
      />

      {/* --- Branded Intro --- */}
      <Composition
        id="BrandedIntro"
        component={BrandedIntro}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
        schema={brandedIntroSchema}
        defaultProps={{
          brandName: 'Acme Agency',
          tagline: 'Results that speak for themselves',
          logoUrl:
            'https://placehold.co/300x80/ffffff/2563eb?text=LOGO',
          brandColor: '#2563EB',
          accentColor: '#7C3AED',
        }}
      />

      {/* --- Weekly Recap --- */}
      <Composition
        id="WeeklyRecap"
        component={WeeklyRecap}
        durationInFrames={260}
        fps={30}
        width={1920}
        height={1080}
        schema={weeklyRecapSchema}
        defaultProps={{
          title: 'Weekly Performance Report',
          period: '18 Mar – 24 Mar 2026',
          metrics: [
            {
              label: 'Revenue',
              value: 12450,
              change: 12.5,
              isPositive: true,
              prefix: '$',
            },
            {
              label: 'New Leads',
              value: 342,
              change: 8.3,
              isPositive: true,
            },
            {
              label: 'Conversion Rate',
              value: 4.2,
              change: -1.1,
              isPositive: false,
              suffix: '%',
            },
            {
              label: 'Active Clients',
              value: 28,
              change: 3,
              isPositive: true,
            },
          ],
          highlights: [
            'Launched new landing page — 2x conversion uplift',
            'Onboarded 3 new clients in the property vertical',
            'Email open rates hit 42% (industry avg: 21%)',
          ],
          brandColor: '#2563EB',
          logoUrl:
            'https://placehold.co/300x80/2563eb/ffffff?text=LOGO',
        }}
      />
    </>
  );
};
