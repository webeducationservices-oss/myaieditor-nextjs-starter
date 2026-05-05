/**
 * MDX content reader. Supports three content collections out of the box:
 *   content/blog/*.mdx
 *   content/services/*.mdx
 *   content/locations/*.mdx
 *
 * The Blog Form / Page Wizard (when adapted for Next.js) writes new
 * .mdx files into these directories. They use frontmatter at the top
 * of each file for metadata.
 */

import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export type Collection = 'blog' | 'services' | 'locations'

export interface Frontmatter {
  title: string
  description?: string
  date?: string
  hero?: string
  author?: string
  category?: string
  tags?: string[]
  draft?: boolean
  // Location-specific
  city?: string
  state?: string
  // Service-specific
  pricing?: string
  duration?: string
  // Catch-all
  [key: string]: unknown
}

export interface ContentItem {
  slug: string
  collection: Collection
  frontmatter: Frontmatter
  body: string // raw MDX body (compile via next-mdx-remote in pages)
}

function collectionDir(collection: Collection): string {
  return path.join(process.cwd(), 'content', collection)
}

export function getAllSlugs(collection: Collection): string[] {
  const dir = collectionDir(collection)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx') && !f.startsWith('_') && !f.startsWith('.'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

export function getItem(collection: Collection, slug: string): ContentItem | null {
  const file = path.join(collectionDir(collection), `${slug}.mdx`)
  if (!fs.existsSync(file)) return null
  const raw = fs.readFileSync(file, 'utf8')
  const { data, content } = matter(raw)
  return {
    slug,
    collection,
    frontmatter: data as Frontmatter,
    body: content,
  }
}

export function getAllItems(collection: Collection): ContentItem[] {
  return getAllSlugs(collection)
    .map((slug) => getItem(collection, slug))
    .filter((item): item is ContentItem => item !== null && !item.frontmatter.draft)
    .sort((a, b) => {
      // Newest first by frontmatter.date if present, else alphabetical
      const aDate = a.frontmatter.date ? new Date(a.frontmatter.date).getTime() : 0
      const bDate = b.frontmatter.date ? new Date(b.frontmatter.date).getTime() : 0
      if (aDate !== bDate) return bDate - aDate
      return a.slug.localeCompare(b.slug)
    })
}
