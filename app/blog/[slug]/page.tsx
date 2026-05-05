import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getItem, getAllSlugs } from '@/lib/content'
import { articleSchema, jsonLdScript } from '@/lib/schemas'
import { buildMetadata } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllSlugs('blog').map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = getItem('blog', slug)
  if (!post) return {}
  return buildMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    path: `/blog/${slug}`,
    ogImage: post.frontmatter.hero,
  })
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = getItem('blog', slug)
  if (!post) notFound()

  return (
    <article className="prose max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            articleSchema({
              title: post.frontmatter.title,
              description: post.frontmatter.description,
              date: post.frontmatter.date || new Date().toISOString(),
              slug,
              hero: post.frontmatter.hero,
              author: post.frontmatter.author,
            }),
          ),
        }}
      />
      <h1>{post.frontmatter.title}</h1>
      {post.frontmatter.date && (
        <p className="text-sm text-slate-500">
          {new Date(post.frontmatter.date).toLocaleDateString()}
        </p>
      )}
      <MDXRemote source={post.body} />
    </article>
  )
}
