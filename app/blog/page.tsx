import Link from 'next/link'
import { getAllItems } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Blog',
  description: 'Latest articles and updates.',
  path: '/blog',
})

export default function BlogIndex() {
  const posts = getAllItems('blog')
  return (
    <section>
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      {posts.length === 0 ? (
        <p className="text-slate-600">No posts yet.</p>
      ) : (
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.slug} className="border-b border-slate-200 pb-6">
              <Link
                href={`/blog/${p.slug}`}
                className="text-xl font-semibold text-brand hover:text-brand-accent"
              >
                {p.frontmatter.title}
              </Link>
              {p.frontmatter.date && (
                <div className="text-xs text-slate-500 mt-1">
                  {new Date(p.frontmatter.date).toLocaleDateString()}
                </div>
              )}
              {p.frontmatter.description && (
                <p className="mt-2 text-slate-700">{p.frontmatter.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
