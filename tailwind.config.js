/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#60A5FA',
          500: '#3B82F6', // Blue Accent (default modern)
          600: '#2563EB', // Focus Ring
        },
        surface: {
          50:  '#F9FAFB', // Heading Text
          100: '#E5E7EB', // Primary Text
          200: '#D1D5DB', 
          300: '#D1D5DB',
          400: '#9CA3AF', // Secondary Text
          500: '#6B7280', // Disabled Text
          600: '#374151', // Border Light
          700: '#273244', // Elevated Surface
          800: '#1F2933', // Surface / Card
          850: '#1F2937', // Border Subtle
          900: '#111827', // Secondary Background
          950: '#0F172A', // Primary Background
          hover: '#1E293B',
          active: '#334155',
        },
        success: { 400: '#4ade80', 500: '#22C55E', 600: '#16a34a' },
        warning: { 400: '#fbd38d', 500: '#F59E0B', 600: '#d97706' },
        danger:  { 400: '#f87171', 500: '#EF4444', 600: '#dc2626' },
        info:    { 400: '#38bdf8', 500: '#0EA5E9', 600: '#0284c7' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
};
