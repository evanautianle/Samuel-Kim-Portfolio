/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      colors: {
        // Brand colors - Film portfolio palette
        background: '#101010',
        'background-secondary': '#1B1B1B',
        text: '#F5F3EF',
        'text-secondary': '#A5A5A5',
        accent: '#B78A63',
        border: '#303030',
      },
      fontFamily: {
        // Typography family
        heading: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        label: ['var(--font-dm-sans)', 'sans-serif'],
      },
      fontSize: {
        // Responsive typography scale
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
      },
      spacing: {
        // Consistent spacing scale
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem',
      },
      borderRadius: {
        'none': '0',
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '1rem',
        'xl': '1.5rem',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #101010 0%, #1B1B1B 100%)',
        'gradient-accent': 'linear-gradient(135deg, #B78A63 0%, #D4A574 100%)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '300ms',
        'slow': '500ms',
      },
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              '--tw-prose-links': '#B78A63',
              '--tw-prose-bold': 'var(--text)',
              '--tw-prose-counters': '#A5A5A5',
              '--tw-prose-bullets': '#B78A63',
              '--tw-prose-hr': '#303030',
              '--tw-prose-th-borders': '#303030',
              '--tw-prose-td-borders': '#303030',
              '--tw-prose-code': '#B78A63',
              '--tw-prose-pre-bg': '#1B1B1B',
              '--tw-prose-pre-code': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
                fontFamily: 'var(--font-playfair)',
              },
              h2: {
                fontFamily: 'var(--font-playfair)',
              },
              h3: {
                fontFamily: 'var(--font-playfair)',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },
}

export default config
