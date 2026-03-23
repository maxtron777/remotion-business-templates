import { z } from 'zod';

/**
 * Zod schema for the Branded Intro template props.
 */
export const brandedIntroSchema = z.object({
  /** The brand or company name */
  brandName: z.string().default('Acme Agency'),
  /** Tagline or slogan displayed beneath the brand name */
  tagline: z.string().default('Results that speak for themselves'),
  /** URL to the brand logo */
  logoUrl: z
    .string()
    .url()
    .default('https://placehold.co/300x80/ffffff/2563eb?text=LOGO'),
  /** Primary brand colour (hex) */
  brandColor: z.string().default('#2563EB'),
  /** Secondary / accent colour (hex) */
  accentColor: z.string().default('#7C3AED'),
});

export type BrandedIntroProps = z.infer<typeof brandedIntroSchema>;
