/**
 * Shared theme constants for all business templates.
 * Override these at the template level via props — these are sensible defaults.
 */

export const colours = {
  /** Primary brand colour — override via brandColor prop */
  primary: '#2563EB',
  /** Dark accent for headings and strong text */
  dark: '#0F172A',
  /** Light background */
  light: '#F8FAFC',
  /** White */
  white: '#FFFFFF',
  /** Muted text */
  muted: '#64748B',
  /** Success / positive metric */
  positive: '#16A34A',
  /** Danger / negative metric */
  negative: '#DC2626',
  /** Subtle border colour */
  border: '#E2E8F0',
} as const;

export const fonts = {
  /** Primary font stack — clean, professional sans-serif */
  heading: 'Inter, system-ui, -apple-system, sans-serif',
  /** Body font stack */
  body: 'Inter, system-ui, -apple-system, sans-serif',
  /** Monospace for numbers and code */
  mono: 'JetBrains Mono, Fira Code, monospace',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  display: 64,
} as const;

/**
 * Platform dimensions for social media templates.
 */
export const platformDimensions = {
  instagram: { width: 1080, height: 1080 },
  facebook: { width: 1200, height: 628 },
  linkedin: { width: 1200, height: 627 },
  youtube: { width: 1920, height: 1080 },
  tiktok: { width: 1080, height: 1920 },
} as const;

export type Platform = keyof typeof platformDimensions;
