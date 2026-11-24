import type { BrandConfig } from './brand.ts';

/**
 * Social card of LOSTimer: the one image used for link previews and for the GitHub social preview.
 * Edit the values below and run `npm run brand`; the layout itself is in brand.ts.
 * Paths are relative to the folder that holds `public/`.
 */
export default {
  name: 'LOSTimer',
  // The wordmark as HTML. The families are the ones listed in `fonts`; an accent letter is a coloured span.
  wordmark: `<span style="font-family:Oswald;font-weight:700;letter-spacing:.01em">LOSTimer</span>`,
  wordmarkSize: 150,
  // One short creative line, specific to this project.
  line: 'Enter the numbers. Push the button.',
  background: '#050805',
  // Accent: rules, diamonds, first glow and most lights. Secondary: second glow and some lights.
  primary: '#2fe34a',
  secondary: '#e8a020',
  // The icon tile shown on the card.
  icon: 'public/favicons/android-chrome-512x512.png',
  bodyFont: 'Mono',
  fonts: [
    { family: 'Oswald', file: 'scripts/brand/fonts/oswald-700-normal.woff2', weight: 700 },
    { family: 'Mono', file: 'scripts/brand/fonts/share-tech-mono-400-normal.woff2', weight: 400 },
  ],
  output: 'public/og-image.jpg',
} satisfies BrandConfig;
