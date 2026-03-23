import { z } from 'zod';

/**
 * Zod schema for the Property Listing template props.
 */
export const propertyListingSchema = z.object({
  /** Name or title of the property */
  propertyName: z.string().default('Luxury Beachfront Villa'),
  /** Location / suburb / city */
  location: z.string().default('Santa Marta, Colombia'),
  /** Display price (formatted string to support any currency) */
  price: z.string().default('$350 / night'),
  /** Number of bedrooms */
  bedrooms: z.number().min(0).default(3),
  /** Number of bathrooms */
  bathrooms: z.number().min(0).default(2),
  /** Key features or amenities */
  features: z.array(z.string()).default([
    'Ocean view',
    'Private pool',
    'Air conditioning',
    'Free Wi-Fi',
    'Fully equipped kitchen',
    'Secure parking',
  ]),
  /** Array of property image URLs — first is used as hero */
  images: z
    .array(z.string().url())
    .min(1)
    .default([
      'https://placehold.co/1080x720/e2e8f0/64748b?text=Property+1',
      'https://placehold.co/1080x720/e2e8f0/64748b?text=Property+2',
      'https://placehold.co/1080x720/e2e8f0/64748b?text=Property+3',
    ]),
  /** Primary brand colour (hex) */
  brandColor: z.string().default('#2563EB'),
  /** URL to the company / agency logo */
  logoUrl: z.string().url().default('https://placehold.co/300x80/2563eb/ffffff?text=LOGO'),
});

export type PropertyListingProps = z.infer<typeof propertyListingSchema>;
