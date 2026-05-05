/**
 * SINGLE SOURCE OF TRUTH for this site's identity.
 *
 * The myaieditor "Update Contact Info" wizard reads and writes this file
 * directly. Every component, layout, schema helper, and metadata default
 * should import from here instead of hardcoding strings.
 *
 * Add fields freely; just keep the existing keys present so the wizard's
 * adapter knows where to write.
 */

export type Hours =
  | { open: string; close: string }
  | 'closed'

export interface SiteConfig {
  // ── Identity ────────────────────────────────────────────────
  name: string
  legalName?: string
  description: string
  slogan?: string
  schemaType: string // e.g. "LocalBusiness", "Dentist", "Restaurant"
  url: string         // canonical production URL, no trailing slash
  logoUrl?: string    // absolute URL preferred

  // ── Contact ────────────────────────────────────────────────
  telephone: string
  email: string
  alternatePhone?: string
  fax?: string

  // ── Location ───────────────────────────────────────────────
  address: {
    streetAddress: string
    addressLocality: string
    addressRegion: string
    postalCode: string
    addressCountry: string // ISO 2-letter (default 'US')
  }
  geo?: { latitude: string; longitude: string }
  areaServed?: string[]

  // ── Hours (per weekday) ────────────────────────────────────
  hours: {
    monday: Hours
    tuesday: Hours
    wednesday: Hours
    thursday: Hours
    friday: Hours
    saturday: Hours
    sunday: Hours
  }

  // ── Online presence ────────────────────────────────────────
  social: {
    googleBusinessUrl?: string
    facebook?: string
    instagram?: string
    linkedin?: string
    youtube?: string
    twitter?: string
    tiktok?: string
  }

  // ── Business details ───────────────────────────────────────
  priceRange?: string // '$', '$$', '$$$', '$$$$'
  paymentAccepted?: string[]
  currenciesAccepted?: string

  // ── Default Open Graph ─────────────────────────────────────
  defaultOgImage?: string // absolute URL
}

export const site: SiteConfig = {
  name: 'Your Business Name',
  description:
    'Short 1–2 sentence description. Used in meta description fallbacks and JSON-LD.',
  slogan: 'Optional tagline shown alongside the logo.',
  schemaType: 'LocalBusiness',
  url: 'https://example.com',
  logoUrl: 'https://example.com/images/logo.png',

  telephone: '+1-555-555-5555',
  email: 'info@example.com',

  address: {
    streetAddress: '123 Main St',
    addressLocality: 'Springfield',
    addressRegion: 'IL',
    postalCode: '62701',
    addressCountry: 'US',
  },
  geo: { latitude: '39.7817', longitude: '-89.6501' },
  areaServed: ['Springfield', 'Decatur', 'Bloomington'],

  hours: {
    monday: { open: '09:00', close: '17:00' },
    tuesday: { open: '09:00', close: '17:00' },
    wednesday: { open: '09:00', close: '17:00' },
    thursday: { open: '09:00', close: '17:00' },
    friday: { open: '09:00', close: '17:00' },
    saturday: 'closed',
    sunday: 'closed',
  },

  social: {
    googleBusinessUrl: '',
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  priceRange: '$$',
  paymentAccepted: ['Cash', 'Credit Card', 'Debit Card'],
  currenciesAccepted: 'USD',

  defaultOgImage: 'https://example.com/images/og-image.jpg',
}
