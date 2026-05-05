import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.mdx',
  ],
  theme: {
    extend: {
      // Brand customization happens here per site. Defaults are neutral.
      colors: {
        brand: {
          DEFAULT: '#0f172a',
          accent: '#3b82f6',
        },
      },
    },
  },
  plugins: [typography],
}
export default config
