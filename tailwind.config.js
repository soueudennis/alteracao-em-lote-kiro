/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
      colors: {
        blue: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
          950: '#172554',
        },
        neutral: {
          50:  '#F9FAFB',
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
        },
        success: {
          50:  '#F0FDF4',
          100: '#DCFCE7',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
        },
        error: {
          50:  '#FEF2F2',
          100: '#FEE2E2',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
        },
        warning: {
          50:  '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
        primary: {
          DEFAULT: '#2563EB',
          dark:    '#1D4ED8',
          light:   '#3B82F6',
          '10':    '#EFF6FF',
        },
        // SIDEBAR DARK - extrair cor exata do Figma DS
        // Placeholder: usar neutral-900 ate extrair valor exato
        sidebar: {
          DEFAULT: '#111827',  // TODO: Extrair do Figma DS
          text:    '#F9FAFB',  // TODO: Extrair do Figma DS
          active:  '#EFF6FF',  // TODO: Extrair do Figma DS
        },
        // STATUS BADGES - EXACT COLORS
        status: {
          'em-andamento': {
            bg: '#E8EEFB',
            text: '#1B4FD8',
            border: '#1B4FD8',
          },
          'aguardando-prazo': {
            bg: '#FEF3C7',
            text: '#D97706',
            border: '#D97706',
          },
          'suspenso': {
            bg: '#E8E8F0',
            text: '#3D3D5C',
            border: '#8A8AAD',
          },
          'arquivado': {
            bg: '#F4F4F8',
            text: '#8A8AAD',
            border: '#E8E8F0',
          },
        },
      },
      borderRadius: {
        sm:  '4px',
        md:  '6px',
        lg:  '8px',
        xl:  '12px',
        '2xl': '16px',
      },
      boxShadow: {
        '1': '0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)',
        '2': '0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10)',
        '3': '0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)',
      },
      spacing: {
        '0.5': '2px',
        '1':   '4px',
        '2':   '8px',
        '3':   '12px',
        '4':   '16px',
        '5':   '20px',
        '6':   '24px',
        '8':   '32px',
        '10':  '40px',
        '12':  '48px',
        '16':  '64px',
      },
    },
  },
  plugins: [],
}
