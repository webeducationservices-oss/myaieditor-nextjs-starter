import { site } from '@/config/site'
import { buildMetadata } from '@/lib/seo'
import Link from 'next/link'

export const metadata = buildMetadata({
  title: site.slogan || 'Welcome',
  path: '/',
})

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-bold tracking-tight text-brand">
          {site.name}
        </h1>
        {site.slogan && (
          <p className="text-lg text-slate-600 mt-2">{site.slogan}</p>
        )}
        <p className="mt-6 text-slate-700 max-w-prose">{site.description}</p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-brand-accent text-white font-semibold rounded-md"
          >
            Get in touch
          </Link>
          <Link
            href="/services"
            className="px-5 py-2.5 border border-slate-300 rounded-md font-semibold"
          >
            Our services
          </Link>
        </div>
      </section>
    </div>
  )
}
