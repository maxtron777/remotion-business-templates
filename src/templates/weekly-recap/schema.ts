import { z } from 'zod';

/**
 * Zod schema for the Weekly Recap template props.
 */
export const weeklyRecapSchema = z.object({
  /** Title displayed on the intro card */
  title: z.string().default('Weekly Performance Report'),
  /** The reporting period (e.g. "18 Mar – 24 Mar 2026") */
  period: z.string().default('18 Mar – 24 Mar 2026'),
  /** Array of business metrics to display */
  metrics: z
    .array(
      z.object({
        /** Metric label (e.g. "Revenue", "New Leads") */
        label: z.string(),
        /** Formatted display value (e.g. "$12,450", "342") */
        value: z.number(),
        /** Percentage change from previous period */
        change: z.number(),
        /** Whether the change is positive (green) or negative (red) */
        isPositive: z.boolean(),
        /** Optional prefix for the value (e.g. "$") */
        prefix: z.string().optional(),
        /** Optional suffix for the value (e.g. "%", "k") */
        suffix: z.string().optional(),
      })
    )
    .default([
      { label: 'Revenue', value: 12450, change: 12.5, isPositive: true, prefix: '$' },
      { label: 'New Leads', value: 342, change: 8.3, isPositive: true },
      { label: 'Conversion Rate', value: 4.2, change: -1.1, isPositive: false, suffix: '%' },
      { label: 'Active Clients', value: 28, change: 3, isPositive: true },
    ]),
  /** Key highlights or accomplishments for the week */
  highlights: z.array(z.string()).default([
    'Launched new landing page — 2x conversion uplift',
    'Onboarded 3 new clients in the property vertical',
    'Email open rates hit 42% (industry avg: 21%)',
  ]),
  /** Primary brand colour (hex) */
  brandColor: z.string().default('#2563EB'),
  /** URL to the company logo */
  logoUrl: z
    .string()
    .url()
    .default('https://placehold.co/300x80/2563eb/ffffff?text=LOGO'),
});

export type WeeklyRecapProps = z.infer<typeof weeklyRecapSchema>;
