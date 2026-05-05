/**
 * SINGLE SOURCE OF TRUTH for site navigation.
 *
 * The myaieditor "Create a New Page" wizard appends new entries here
 * instead of editing nav components directly. Any header / footer / mobile
 * nav component should import from this file.
 *
 * Children become a dropdown under the parent in the rendered nav.
 * Order matters — items render in array order.
 */

export interface NavItem {
  label: string
  href: string
  // Optional dropdown children. The page wizard adds new service /
  // location pages as children of an existing parent (e.g. "Services").
  children?: NavItem[]
  // If true, this entry shows in the footer but not the main nav.
  footerOnly?: boolean
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      // Page wizard appends service pages here, e.g.:
      // { label: 'Tree Removal', href: '/services/tree-removal' },
    ],
  },
  {
    label: 'Service Areas',
    href: '/locations',
    children: [
      // Location pages get appended here.
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const footerNav: NavItem[] = [
  { label: 'Privacy', href: '/privacy', footerOnly: true },
  { label: 'Terms', href: '/terms', footerOnly: true },
]
