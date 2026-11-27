/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /**
       * Landing-page editorial pairing.
       *
       * Deliberately NOT wired to `font-heading`: that class is used 113 times
       * across the site but was never defined, so it has always been a no-op.
       * Defining it would restyle every case study at once. These are new
       * tokens, applied only by the landing page components.
       *
       *   display  the big statements. One weight, set large and light.
       *   ui       everything else on the landing page: body, labels, buttons.
       */
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        ui: ['Inter', 'system-ui', 'sans-serif'],

        // The rebuild's two faces, from the Figma variables. `grotesk`
        // carries everything structural; `mono` is the tracked-out label.
        grotesk: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },

      /**
       * Type scale, named as in Figma.
       *
       * Figma reports letterSpacing on these styles as a PERCENTAGE of the
       * font size, not px: Display reads "-3.5" in the variables but renders
       * at -2.52px (3.5% of 72). Each value below is the computed px,
       * cross-checked against what Figma emits (Metric -1.54px, Label 0.48px).
       */
      fontSize: {
        'v3-display': ['72px', { lineHeight: '1.02', letterSpacing: '-2.52px', fontWeight: '500' }],
        'v3-h1': ['56px', { lineHeight: '1.04', letterSpacing: '-1.68px', fontWeight: '500' }],
        'v3-h2': ['42px', { lineHeight: '1.08', letterSpacing: '-1.05px', fontWeight: '500' }],
        'v3-h3': ['24px', { lineHeight: '1.25', letterSpacing: '-0.24px', fontWeight: '600' }],
        'v3-h4': ['18px', { lineHeight: '1.35', letterSpacing: '0', fontWeight: '600' }],
        'v3-metric': ['44px', { lineHeight: '1', letterSpacing: '-1.54px', fontWeight: '500' }],
        'v3-body-l': ['19px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'v3-body': ['15px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'v3-body-s': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'v3-label': ['12px', { lineHeight: '1.4', letterSpacing: '0.48px', fontWeight: '500' }],
      },
      /**
       * Light-theme semantic palette.
       *
       * The site was built dark with hardcoded values (bg-black, text-white,
       * bg-white/5, #d6f928). These names replace them so the theme lives in
       * one place rather than across ~2,000 class occurrences.
       *
       * Note the ink scale inverts the old one: on dark, gray-300 was the
       * prominent tone and gray-600 the faintest. On light it is the reverse,
       * so a straight class swap would have flipped every emphasis on the site.
       */
      colors: {
        // Page and panel surfaces, lightest to most recessed.
        surface: '#FFFFFF',
        'surface-2': '#F7F7F4',
        'surface-3': '#EFEFEA',

        // Warm stone, for the landing page's alternating bands. surface-2 is a
        // neutral grey — next to white it reads as "slightly dirty" rather than
        // as a deliberate tone. This has enough yellow to read as paper.
        // Every ink tone clears AA on it (ink 16.7:1, accent-ink 5.0:1).
        cream: '#F6F3EC',

        // Text, most prominent to faintest. The two quietest tones are darker
        // than a direct swap from the dark theme would suggest: #9AA3AE read
        // fine as dim text on black but only hits 2.6:1 on white.
        ink: '#101418',
        'ink-soft': '#283039',
        'ink-muted': '#4B5563',
        'ink-faint': '#5F6670',
        'ink-ghost': '#666D77',

        // Hairlines.
        line: 'rgba(0,0,0,0.10)',
        'line-soft': 'rgba(0,0,0,0.06)',
        'line-strong': 'rgba(0,0,0,0.16)',

        // Brand lime. Legible as a FILL with dark text on it, but only ~1.4:1
        // against white — so anything that was text or a border in the dark
        // theme uses accent-ink (~5.5:1 on white, passes AA).
        accent: '#D6F928',
        'accent-ink': '#5E7000',

        // Rebuild palette, copied verbatim from the Figma variables and
        // keeping Figma's names so any value traces back without a lookup.
        // Namespaced so the pages that keep the old design are untouched.
        'v3-text': '#0e0e10',
        'v3-text-2': '#56575c',
        'v3-text-3': '#6e6f74',
        'v3-paper': '#ffffff',
        'v3-sunk': '#f4f4f1',
        'v3-inverse': '#0e0e10',
        'v3-on-inverse': '#ededea',
        'v3-on-inverse-muted': '#a3a3a9',
        'v3-border': '#e4e4e0',
        'v3-border-strong': '#0e0e10',
        'v3-border-inverse': '#2a2a2e',

        // The one accent. `redline` is the pure fill; `redline-text` the
        // darkened cut for type on paper (#ff4d00 is only ~2.6:1 on white);
        // `redline-on-dark` the lifted cut for the inverse band.
        'v3-redline': '#ff4d00',
        'v3-redline-text': '#d63f00',
        'v3-redline-on-dark': '#ff6a2b',
      },
      animation: {
        'infinite-scroll': 'infinite-scroll 35s linear infinite',
      },
      keyframes: {
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}

