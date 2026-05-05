import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getItem, getAllSlugs } from '@/lib/content'
import { serviceSchema, jsonLdScript } from '@/lib/schemas'
import { buildMetadata } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllSlugs('services').map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const item = getItem('services', slug)
  if (!item) return {}
  return buildMetadata({
    title: item.frontmatter.title,
    description: item.frontmatter.description,
    path: `/services/${slug}`,
  })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const item = getItem('services', slug)
  if (!item) notFound()

  return (
    <article className="prose max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            serviceSchema({
              name: item.frontmatter.title,
              description: item.frontmatter.description || '',
              slug,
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
