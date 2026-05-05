import Link from 'next/link'
import { getAllItems } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Service Areas',
  description: 'Where we serve.',
  path: '/locations',
})

export default function LocationsIndex() {
  const locations = getAllItems('locations')
  return (
    <section>
      <h1 className="text-3xl font-bold mb-8">Service areas</h1>
      {locations.length === 0 ? (
        <p className="text-slate-600">No locations published yet.</p>
      ) : (
        <ul className="grid sm:grid-cols-3 gap-4">
          {locations.map((l) => (
            <li key={l.slug}>
              <Link
                href={`/locations/${l.slug}`}
                className="block border border-slate-200 rounded-xl p-4 hover:shadow transition"
              >
                <span className="font-semibold text-brand">{l.frontmatter.title}</span>
                {l.frontmatter.state && (
                  <span className="text-slate-500 text-sm ml-1">, {l.frontmatter.state}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
