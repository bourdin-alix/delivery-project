# DeliveryPro - Site de Livraison

Site web de présentation pour une entreprise de livraison, construit avec React + TypeScript + Vite.

## 🚀 Démarrage

```bash
# Installation
npm install

# Dev server
npm run dev

# Build production
npm run build

# Preview build
npm run preview
```

## 🎨 Design System

Le projet utilise un design system personnalisé avec la couleur principale **#54EAFD** (bleu cyan).

### Structure

```
src/
├── design-system/
│   ├── tokens/          # Couleurs, typographie, espacements
│   └── components/      # Button, Card, Container, Section, Input, Textarea
├── constants/           # Données externalisées
└── components/          # Composants de l'app
```

### Utilisation

```tsx
import { Button, Card, Section, Container } from './design-system';

<Section background="white">
  <Container>
    <Card hover>
      <h3>Titre</h3>
      <Button variant="primary">Cliquez ici</Button>
    </Card>
  </Container>
</Section>
```

Documentation complète : `src/design-system/README.md`

## 📦 Stack

- **React 19** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **Framer Motion** - Animations
- **React Hook Form** + **Zod** - Formulaires
- **React Icons** - Icônes

## 📁 Structure

- `src/design-system/` - Système de design réutilisable
- `src/constants/` - Données (services, témoignages, etc.)
- `src/components/layout/` - Header, Footer
- `src/components/sections/` - Sections de la page (Hero, Services, Contact...)
