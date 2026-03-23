import { z } from 'zod';

/**
 * Zod schema for the Social Ad template props.
 */
export const socialAdSchema = z.object({
  /** Primary headline text */
  headline: z.string().default('Grow Your Business 3x Faster'),
  /** Supporting subheadline text */
  subheadline: z
    .string()
    .default('Data-driven marketing strategies that deliver measurable results.'),
  /** Call-to-action button text */
  ctaText: z.string().default('Get Started'),
  /** Call-to-action destination URL (displayed on screen) */
  ctaUrl: z.string().default('www.example.com'),
  /** Background image URL */
  backgroundImage: z
    .string()
    .url()
    .default('https://placehold.co/1200x1200/1e293b/64748b?text=Background'),
  /** Primary brand colour (hex) */
  brandColor: z.string().default('#2563EB'),
  /** URL to the company logo */
  logoUrl: z
    .string()
    .url()
    .default('https://placehold.co/300x80/ffffff/2563eb?text=LOGO'),
  /** Target social platform — adjusts aspect ratio and styling */
  platform: z
    .enum(['instagram', 'facebook', 'linkedin'])
    .default('instagram'),
});

export type SocialAdProps = z.infer<typeof socialAdSchema>;
