/**
 * Header nav. Reads `mainNav` from `config/nav.ts` so the page wizard can
 * append items there without ever editing this component.
 */

import Link from 'next/link'
import { mainNav, type NavItem } from '@/config/nav'
import { site } from '@/config/site'

export function Nav() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg text-brand">
          {site.name}
        </Link>
        <ul className="flex items-center gap-6 text-sm">
          {mainNav.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </ul>
      </div>
    </header>
  )
}

function NavLink({ item }: { item: NavItem }) {
  const hasChildren = item.children && item.children.length > 0
  return (
    <li className="relative group">
      <Link
        href={item.href}
        className="text-slate-700 hover:text-brand-accent transition"
      >
        {item.label}
      </Link>
      {hasChildren && (
        <ul className="absolute left-0 top-full mt-2 hidden group-hover:block bg-white border border-slate-200 rounded-lg shadow-lg min-w-[200px] py-2 z-10">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
