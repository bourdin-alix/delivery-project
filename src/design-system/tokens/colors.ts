/**
 * Design System - Color Tokens
 * Palette de couleurs centralisée pour le système de design
 */

export const colors = {
  // Couleurs de marque
  brand: {
    primary: '#54EAFD',
    primaryLight: '#7EEFFE',
    primaryDark: '#2DD4EC',
    primaryGlow: 'rgba(84, 234, 253, 0.3)',
  },

  // Couleurs UI
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#F3F4F6',
    dark: '#111827',
  },

  text: {
    primary: '#111827',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
    inverse: '#FFFFFF',
  },

  // États
  state: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Overlay et effets
  overlay: {
    light: 'rgba(255, 255, 255, 0.9)',
    medium: 'rgba(0, 0, 0, 0.3)',
    dark: 'rgba(0, 0, 0, 0.6)',
  },
} as const;

/**
 * Classes Tailwind correspondantes pour usage dans les composants
 */
export const colorClasses = {
  brand: {
    bg: 'bg-[#54EAFD]',
    text: 'text-[#54EAFD]',
    border: 'border-[#54EAFD]',
    hover: 'hover:bg-[#2DD4EC]',
  },
} as const;
