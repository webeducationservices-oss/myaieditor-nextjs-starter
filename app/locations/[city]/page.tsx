import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getItem, getAllSlugs } from '@/lib/content'
import { locationSchema, jsonLdScript } from '@/lib/schemas'
import { buildMetadata } from '@/lib/seo'

interface Props {
  params: Promise<{ city: string }>
}

export async function generateStaticParams() {
  return getAllSlugs('locations').map((city) => ({ city }))
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params
  const item = getItem('locations', city)
  if (!item) return {}
  return buildMetadata({
    title: item.frontmatter.title,
    description: item.frontmatter.description,
    path: `/locations/${city}`,
  })
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params
  const item = getItem('locations', city)
  if (!item) notFound()

  return (
    <article className="prose max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            locationSchema({
              city: item.frontmatter.city || item.frontmatter.title,
              state: item.frontmatter.state,
              description: item.frontmatter.description,
              slug: city,
            }),
          ),
        }}
      />
      <h1>{item.frontmatter.title}</h1>
      {item.frontmatter.description && (
        <p className="lead text-lg text-slate-600">{item.frontmatter.description}</p>
      )}
      <MDXRemote source={item.body} />
    </article>
  )
}
