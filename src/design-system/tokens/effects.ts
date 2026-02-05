/**
 * Design System - Effects Tokens
 * Ombres, glows et effets visuels
 */

export const shadows = {
  sm: 'shadow-sm',
  base: 'shadow',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',

  // Ombres personnalisées avec la couleur brand
  brand: {
    sm: 'shadow-[0_0_10px_rgba(84,234,253,0.2)]',
    md: 'shadow-[0_0_20px_rgba(84,234,253,0.3)]',
    lg: 'shadow-[0_0_30px_rgba(84,234,253,0.4)]',
  },
} as const;

export const transitions = {
  fast: 'transition duration-150',
  base: 'transition duration-200',
  slow: 'transition duration-300',
  all: 'transition-all duration-200',
} as const;

export const blur = {
  sm: 'backdrop-blur-sm',
  base: 'backdrop-blur',
  md: 'backdrop-blur-md',
  lg: 'backdrop-blur-lg',
} as const;
