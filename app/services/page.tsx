import Link from 'next/link'
import { getAllItems } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Services',
  description: 'What we do.',
  path: '/services',
})

export default function ServicesIndex() {
  const services = getAllItems('services')
  return (
    <section>
      <h1 className="text-3xl font-bold mb-8">Our services</h1>
      {services.length === 0 ? (
        <p className="text-slate-600">No services published yet.</p>
      ) : (
        <ul className="grid sm:grid-cols-2 gap-6">
          {services.map((s) => (
            <li key={s.slug} className="border border-slate-200 rounded-xl p-6 hover:shadow transition">
              <Link
                href={`/services/${s.slug}`}
                className="text-xl font-semibold text-brand hover:text-brand-accent"
              >
                {s.frontmatter.title}
              </Link>
              {s.frontmatter.description && (
                <p className="mt-2 text-slate-700 text-sm">{s.frontmatter.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
