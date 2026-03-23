import { z } from 'zod';

/**
 * Zod schema for the Testimonial template props.
 * Used by Remotion Studio for input validation and the props editor.
 */
export const testimonialSchema = z.object({
  /** Full name of the client giving the testimonial */
  clientName: z.string().default('Jane Smith'),
  /** Client's job title or role */
  clientTitle: z.string().default('Marketing Director'),
  /** URL to the client's photo (square crop recommended) */
  clientPhoto: z.string().url().default('https://placehold.co/400x400/e2e8f0/64748b?text=Client'),
  /** The testimonial quote text */
  quote: z.string().default(
    'Working with this team transformed our business. The results exceeded every expectation we had.'
  ),
  /** Primary brand colour (hex) */
  brandColor: z.string().default('#2563EB'),
  /** URL to the company logo */
  logoUrl: z.string().url().default('https://placehold.co/300x80/2563eb/ffffff?text=LOGO'),
  /** Total duration in frames (at 30fps, 150 = 5 seconds) */
  duration: z.number().min(90).max(600).default(180),
});

export type TestimonialProps = z.infer<typeof testimonialSchema>;
