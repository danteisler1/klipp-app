import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:           '#0e0c0a',
        surface:      '#161410',
        card:         '#1c1916',
        border:       '#2a2520',
        gold:         '#c9a84c',
        'gold-light': '#e2c47a',
        'gold-muted': '#7a6030',
        ink:          '#fdfaf6',
        muted:        '#8a7f72',
        dim:          '#4a4540',
        accent:       '#d4905a',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Times New Roman', 'serif'],
        sans:  ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        xl2: '24px',
        pill: '100px',
      },
    },
  },
  plugins: [],
}

export default config
