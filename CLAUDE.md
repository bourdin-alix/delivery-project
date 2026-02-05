# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev          # Start Vite dev server (default: http://localhost:5173)

# Build
npm run build        # TypeScript compilation + Vite production build
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint
```

## Architecture

### Single-Page Application Structure

This is a one-page React app (`App.tsx`) with a fixed Header, sequential sections, and a Footer. All sections are rendered in a single render tree:

```
Header (fixed, transparent overlay on Hero)
  ↓
Hero (full-screen with animated background)
  ↓
Services
  ↓
Avantages
  ↓
Partenaires
  ↓
Temoignages
  ↓
Contact
  ↓
Footer
```

Navigation uses anchor links (`#services`, `#avantages`, etc.) with smooth scroll enabled in `src/index.css`.

### Design System (`src/design-system/`)

Centralized design system with two main exports:

1. **Tokens** (`tokens/`): Design primitives
   - `colors.ts` - Brand color #54EAFD (cyan blue) + semantic colors
   - `typography.ts` - Font sizes, weights, line heights
   - `spacing.ts` - Margin/padding scale
   - `effects.ts` - Shadows, transitions, borders

2. **Components** (`components/`): Reusable UI primitives
   - `Button` - Primary/secondary/outline variants with sizes
   - `Card` - Containers with optional hover effects
   - `Container` - Max-width wrapper for content
   - `Section` - Full-width section with background variants (white/gray)
   - `Input` / `Textarea` - Form controls (integrated with React Hook Form)
   - `Logo` - Configurable logo component with size, color, and hover props

**Import pattern**: Always import from `'./design-system'` or `'../../design-system'`, never from subdirectories.

```tsx
import { Button, Card, Section, Container, Logo } from './design-system';
import { colors, typography, spacing } from './design-system/tokens';
```

### Constants (`src/constants/`)

All static content is externalized to TypeScript files:
- `services.ts` - Service offerings
- `avantages.ts` - Company benefits
- `partenaires.ts` - Partner logos
- `temoignages.ts` - Customer testimonials
- `contact.ts` - Contact form configuration
- `footer.ts` - Footer links, contact info, company info (name: "Stanislas Delivery")

**Pattern**: Export typed arrays/objects. Components import and map over them.

### Component Organization

- `components/layout/` - Header (fixed with smooth scroll) and Footer
- `components/sections/` - Page sections, each with a unique `id` attribute for anchor navigation

### Styling Approach

- **Tailwind CSS v4** for all styling
- **Framer Motion** for animations (Hero uses initial/animate/transition pattern)
- **Smooth scroll** enabled globally via `html { scroll-behavior: smooth; }`
- **Primary color**: `#54EAFD` (referenced as `text-[#54EAFD]` or via design tokens)

### Hero Section Specifics

The Hero has special animation behavior:
- Background image overlay fades from dark (85% opacity) to lighter (30% opacity) over 2.5s
- Text content animates from blurred/dark (`blur(30px) brightness(0.1)`) to sharp/bright over 2.5s
- Both animations run simultaneously with `ease-out` timing for a cohesive "lights turning on" effect

### Form Handling

Contact form uses React Hook Form + Zod for validation. Form controls (Input, Textarea) are design system components that integrate with react-hook-form's register/error props.

## Key Patterns

**Adding new sections**: Create in `components/sections/`, add to `App.tsx` render, ensure it has an `id` attribute, wrap content in `<Section>` and `<Container>` from design system.

**Modifying content**: Edit the appropriate file in `src/constants/` rather than hardcoding in components.

**Using the Logo**: The `<Logo>` component accepts `size` ('sm'|'md'|'lg'|'xl'), `color` ('original'|'white'|'black'), `hoverEffect` ('none'|'scale'|'colorChange'|'both'), and optional `href` for clickable logos.
