import { site } from '@/config/site'
import { buildMetadata } from '@/lib/seo'
import { ContactForm } from '@/components/contact-form'

export const metadata = buildMetadata({
  title: 'Contact',
  description: `Contact ${site.name}.`,
  path: '/contact',
})

export default function ContactPage() {
  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact us</h1>
        <p className="mt-2 text-slate-600">
          We&rsquo;ll get back to you within one business day.
        </p>
        <dl className="mt-8 space-y-3 text-sm">
          <div>
            <dt className="font-semibold text-slate-900">Phone</dt>
            <dd>
              <a className="text-brand-accent hover:underline" href={`tel:${site.telephone}`}>
                {site.telephone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Email</dt>
            <dd>
              <a className="text-brand-accent hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Address</dt>
            <dd>
              {site.address.streetAddress}
              <br />
              {site.address.addressLocality}, {site.address.addressRegion}{' '}
              {site.address.postalCode}
            </dd>
          </div>
        </dl>
      </div>
      <div>
        <ContactForm />
      </div>
    </div>
  )
}
