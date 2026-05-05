/**
 * JSON-LD schema builders. All read from `config/site.ts` so the Contact
 * Info wizard only has to update one file to refresh every schema.
 */

import { site, type Hours } from '@/config/site'

const dayNames: Record<keyof typeof site.hours, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
}

function hoursToOpeningSpec(): Array<{
  '@type': string
  dayOfWeek: string
  opens: string
  closes: string
}> {
  const specs: Array<{
    '@type': string
    dayOfWeek: string
    opens: string
    closes: string
  }> = []
  for (const day of Object.keys(site.hours) as Array<keyof typeof site.hours>) {
    const h: Hours = site.hours[day]
    if (h === 'closed') continue
    specs.push({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dayNames[day],
      opens: h.open,
      closes: h.close,
    })
  }
  return specs
}

function sameAs(): string[] {
  const s = site.social
  return [s.googleBusinessUrl, s.facebook, s.instagram, s.linkedin, s.youtube, s.twitter, s.tiktok]
    .filter((u): u is string => !!u && u.trim().length > 0)
}

/** Site-wide LocalBusiness (or subtype) schema — usually injected once in layout.tsx. */
export function localBusinessSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.telephone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      ...site.address,
    },
  }
  if (site.logoUrl) schema.logo = site.logoUrl
  if (site.slogan) schema.slogan = site.slogan
  if (site.geo) {
    schema.geo = { '@type': 'GeoCoordinates', ...site.geo }
  }
  const hours = hoursToOpeningSpec()
  if (hours.length > 0) schema.openingHoursSpecification = hours
  const same = sameAs()
  if (same.length > 0) schema.sameAs = same
  if (site.areaServed && site.areaServed.length > 0) schema.areaServed = site.areaServed
  if (site.priceRange) schema.priceRange = site.priceRange
  if (site.paymentAccepted && site.paymentAccepted.length > 0) {
    schema.paymentAccepted = site.paymentAccepted.join(', ')
  }
  if (site.currenciesAccepted) schema.currenciesAccepted = site.currenciesAccepted
  return schema
}

/** Article / BlogPosting schema for a single blog post. */
export function articleSchema(post: {
  title: string
  description?: string
  date: string
  slug: string
  hero?: string
  author?: string
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    image: post.hero,
    url: `${site.url}/blog/${post.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.url}/blog/${post.slug}` },
    author: { '@type': 'Person', name: post.author || site.name },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: site.logoUrl ? { '@type': 'ImageObject', url: site.logoUrl } : undefined,
    },
  }
}

/** Service schema for a single service page. */
export function serviceSchema(service: {
  name: string
  description: string
  slug: string
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: { '@type': site.schemaType, name: site.name },
    areaServed: site.areaServed,
    url: `${site.url}/services/${service.slug}`,
  }
}

/** Per-location LocalBusiness with location-specific address overrides. */
export function locationSchema(location: {
  city: string
  state?: string
  description?: string
  slug: string
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    name: `${site.name} — ${location.city}${location.state ? `, ${location.state}` : ''}`,
    description: location.description || site.description,
    url: `${site.url}/locations/${location.slug}`,
    telephone: site.telephone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      ...site.address,
      addressLocality: location.city,
      ...(location.state ? { addressRegion: location.state } : {}),
    },
    parentOrganization: { '@type': 'Organization', name: site.name, url: site.url },
  }
}

/** Convenience: render any schema as a <script> block. */
export function jsonLdScript(schema: Record<string, unknown> | Record<string, unknown>[]): string {
  return JSON.stringify(schema)
}
