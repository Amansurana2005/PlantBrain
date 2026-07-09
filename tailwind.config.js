/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          bg: '#0B0C0E',
          surface: '#121418',
          surfaceLight: '#1B1E24',
          surfaceLighter: '#252A32',
          border: '#242930',
          borderLight: '#353C47',
          amber: '#E2861F',
          amberLight: '#F5A33C',
          amberDim: '#BA6D14',
          cyan: '#1FADB3',
          cyanLight: '#3CD0D7',
          cyanDim: '#13797E',
          green: '#10B981',
          greenDim: '#07865B',
          red: '#EF4444',
          redDim: '#991B1B',
          gray: {
            50: '#F9FAFB',
            100: '#F3F4F6',
            200: '#E5E7EB',
            300: '#D1D5DB',
            400: '#9CA3AF',
            500: '#6B7280',
            600: '#4B5563',
            700: '#374151',
            800: '#1F2937',
            900: '#111827',
            950: '#030712',
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      }
    },
  },
  plugins: [],
}
