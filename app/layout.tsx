import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { localBusinessSchema, jsonLdScript } from '@/lib/schemas'
import { buildMetadata } from '@/lib/seo'
import '../styles/globals.css'

export const metadata: Metadata = buildMetadata()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Site-wide LocalBusiness schema lives in <head>, so every page inherits it.
  // Per-page schemas (Article, Service, etc.) are added in their route's
  // page.tsx via additional <script> tags.
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(localBusinessSchema()) }}
        />
        {/* reCAPTCHA loader — needed for contact-form.tsx */}
        <script
          src="https://www.google.com/recaptcha/api.js?render=__RECAPTCHA_SITE_KEY__"
          async
          defer
        />
      </head>
      <body>
        <Nav />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
