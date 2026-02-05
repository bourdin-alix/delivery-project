/**
 * Design System - Spacing Tokens
 * Système d'espacement cohérent basé sur une échelle de 4px
 */

export const spacing = {
  // Espacement de base (en rem)
  xs: '0.5rem',    // 8px
  sm: '0.75rem',   // 12px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
  '4xl': '6rem',   // 96px
  '5xl': '8rem',   // 128px
} as const;

export const section = {
  padding: {
    mobile: 'py-12 px-4',
    desktop: 'py-20 px-4',
  },
  gap: 'gap-8 md:gap-12',
} as const;
