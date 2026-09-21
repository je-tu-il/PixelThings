/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          dark: '#060911',
          card: '#0c111d',
          surface: '#121927',
          border: '#1e293b',
          teal: '#0d9488',
          cyan: '#06b6d4',
          accent: '#14b8a6',
          muted: '#64748b',
        },
        venture: {
          print: '#0284c7',
          shield: '#2563eb',
          cipher: '#4f46e5',
          mind: '#d97706',
          forge: '#059669',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '6px',
        'lg': '8px',
        'xl': '12px',
      }
    },
  },
  plugins: [],
}
