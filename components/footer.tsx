import Link from 'next/link'
import { footerNav } from '@/config/nav'
import { site } from '@/config/site'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-slate-200 bg-slate-50 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-semibold text-brand mb-1">{site.name}</div>
          <div className="text-slate-600">{site.address.streetAddress}</div>
          <div className="text-slate-600">
            {site.address.addressLocality}, {site.address.addressRegion}{' '}
            {site.address.postalCode}
          </div>
        </div>
        <div>
          <div className="font-semibold mb-1">Contact</div>
          <a className="block text-slate-600 hover:text-brand-accent" href={`tel:${site.telephone}`}>
            {site.telephone}
          </a>
          <a className="block text-slate-600 hover:text-brand-accent" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <div>
          <div className="font-semibold mb-1">Links</div>
          <ul>
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-600 hover:text-brand-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-200">
        © {year} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
