import { site } from '@/config/site'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About',
  description: `Learn about ${site.name}.`,
  path: '/about',
})

export default function AboutPage() {
  return (
    <article className="prose max-w-3xl">
      <h1>About {site.name}</h1>
      <p>{site.description}</p>
      <p>
        Replace this content with your real about-page copy. The myaieditor
        chat editor and Page Wizard can edit this file in place — or move
        the body into <code>content/about.mdx</code> and read it via the
        MDX helper if you prefer authoring in Markdown.
      </p>
    </article>
  )
}
