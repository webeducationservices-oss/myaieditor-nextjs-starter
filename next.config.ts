import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // myaieditor-aware: emits no extra subpaths so the wizards' URL
  // assumptions (clean slugs at the configured prefixes) hold.
}

export default nextConfig
