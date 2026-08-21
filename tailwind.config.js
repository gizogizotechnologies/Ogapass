/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ogapass: {
          blue: {
            DEFAULT: '#0D50E8',
            dark: '#083BB0',
            light: '#EBF2FF',
            subtle: '#F0F5FF',
          },
          green: {
            DEFAULT: '#10B981',
            dark: '#059669',
            light: '#E6F9F0',
            emerald: '#16A34A',
          },
          orange: {
            DEFAULT: '#F97316',
            amber: '#F59E0B',
            light: '#FFF7ED',
          },
          dark: '#0F172A',
          gray: {
            50: '#F8FAFC',
            100: '#F1F5F9',
            200: '#E2E8F0',
            300: '#CBD5E1',
            400: '#94A3B8',
            500: '#64748B',
            600: '#475569',
            700: '#334155',
            800: '#1E293B',
            900: '#0F172A',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px -2px rgba(0, 0, 0, 0.06), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 10px 25px -5px rgba(13, 80, 232, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
        'passport': '0 20px 40px -15px rgba(13, 80, 232, 0.15), 0 0 0 1px rgba(13, 80, 232, 0.08)',
        'float': '0 8px 30px rgba(13, 80, 232, 0.35)',
      }
    },
  },
  plugins: [],
}
