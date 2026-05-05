/**
 * Metadata default helper. The SEO Audit wizard updates fields per page
 * by editing each route's `metadata` export — but every route should
 * start from these defaults so site-wide changes only happen here.
 */

import type { Metadata } from 'next'
import { site } from '@/config/site'

interface BuildMetadataInput {
  title?: string
  description?: string
  path?: string // e.g. "/services/tree-removal" — used for canonical
  ogImage?: string
  noIndex?: boolean
}

export function buildMetadata(input: BuildMetadataInput = {}): Metadata {
  const title = input.title
    ? `${input.title} | ${site.name}`
    : site.name
  const description = input.description || site.description
  const url = input.path ? `${site.url}${input.path}` : site.url
  const ogImage = input.ogImage || site.defaultOgImage

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}
