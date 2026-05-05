# myaieditor Next.js Starter

A Next.js (App Router) starter that's wired to be edited by **myaieditor.com**'s
structured wizards from day one — Update Contact Info, Page Wizard,
SEO Audit, and Blog Form all work natively against the conventions in
this repo.

## Quick start

```bash
git clone https://github.com/webeducationservices-oss/myaieditor-nextjs-starter.git my-new-site
cd my-new-site
npm install
npm run dev
```

## What to edit first

1. **`config/site.ts`** — your business name, NAP, hours, social links,
   schema type. Every page, schema, and metadata default reads from here.
2. **`config/nav.ts`** — top-level navigation. The Page Wizard appends
   here; you can also edit by hand.
3. **`content/blog/`, `content/services/`, `content/locations/`** —
   delete the example MDX files and add your own (or let the wizards
   create them for you).
4. **`components/contact-form.tsx`** — replace `__SITE_SLUG__` and
   `__RECAPTCHA_SITE_KEY__` with your real values once the site is
   registered with myaieditor.

## How myaieditor sees this template

| Wizard | What it touches in this repo |
|---|---|
| **Update Contact Info** | `config/site.ts` (single source of truth) |
| **Page Wizard** | `content/{services,locations,...}/*.mdx` + `config/nav.ts` |
| **Blog Form** | `content/blog/*.mdx` |
| **SEO Audit** | `app/**/page.tsx` (metadata exports) + rendered HTML |

The wizards do not edit components, layouts, or schemas directly — they
just update the config files and content directories. Schemas rebuild
automatically because `lib/schemas.ts` reads from `config/site.ts`.

## File map

```
config/site.ts            ← business identity (Contact Info wizard target)
config/nav.ts             ← navigation (Page Wizard target)
content/blog/*.mdx        ← Blog Form wizard target
content/services/*.mdx    ← Page Wizard (service type) target
content/locations/*.mdx   ← Page Wizard (location type) target
lib/schemas.ts            ← JSON-LD builders, all read from site.ts
lib/seo.ts                ← metadata defaults helper
lib/content.ts            ← MDX file reader
app/layout.tsx            ← injects site-wide LocalBusiness schema
app/page.tsx              ← homepage
app/blog/                 ← blog index + [slug]/page.tsx
app/services/             ← services index + [slug]/page.tsx
app/locations/            ← locations index + [city]/page.tsx
app/about/, app/contact/  ← static pages
components/                ← Nav, Footer, ContactForm
vercel.json               ← frame-ancestors so the editor can preview
```

## Why these conventions exist

The wizards used to assume every site was static HTML. That worked for
80% of sites, but Next.js sites broke them. Rather than build a different
adapter for every Next.js codebase, the editor agreed on a single convention
— this template — that any new Next.js client site adopts.

If you need to do something the conventions don't cover, the chat editor
still works for arbitrary file edits. The wizards are just the fast path
for the common cases.
