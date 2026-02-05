# Design System

Système de design centralisé pour le projet de livraison.

## Structure

```
design-system/
├── tokens/           # Tokens de design (couleurs, espacements, etc.)
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   ├── effects.ts
│   └── index.ts
├── components/       # Composants UI réutilisables
│   ├── Button/
│   ├── Card/
│   ├── Container/
│   ├── Section/
│   └── index.ts
└── index.ts         # Point d'entrée principal
```

## Tokens

### Couleurs

La couleur principale de la marque est **#54EAFD** (bleu cyan lumineux).

```tsx
import { colors } from '@/design-system/tokens';

// Utilisation
<div style={{ color: colors.brand.primary }} />
```

### Typographie

```tsx
import { typography } from '@/design-system/tokens';

<h1 className={typography.heading.h1}>Titre</h1>
<p className={typography.body.large}>Texte</p>
```

### Effets

```tsx
import { shadows, transitions } from '@/design-system/tokens';

<div className={`${shadows.brand.md} ${transitions.base}`} />
```

## Composants

### Button

Composant de bouton avec plusieurs variantes et tailles.

```tsx
import { Button } from '@/design-system';

// Variantes : primary (défaut), secondary, outline, ghost
<Button variant="primary">Cliquez ici</Button>
<Button variant="secondary" size="lg">Grand bouton</Button>

// Avec lien
<Button href="#contact">Contactez-nous</Button>
```

**Props :**
- `variant?: 'primary' | 'secondary' | 'outline' | 'ghost'` - Style du bouton
- `size?: 'sm' | 'md' | 'lg'` - Taille du bouton
- `fullWidth?: boolean` - Bouton pleine largeur
- `href?: string` - Si fourni, rend un lien `<a>` au lieu d'un `<button>`

### Card

Conteneur de carte avec effet hover optionnel.

```tsx
import { Card } from '@/design-system';

<Card hover padding="md">
  <h3>Titre de la carte</h3>
  <p>Contenu...</p>
</Card>
```

**Props :**
- `hover?: boolean` - Active l'effet hover
- `padding?: 'sm' | 'md' | 'lg'` - Taille du padding

### Container

Conteneur responsive avec largeur maximale.

```tsx
import { Container } from '@/design-system';

<Container size="lg">
  <h1>Contenu centré</h1>
</Container>
```

**Props :**
- `size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'` - Largeur maximale

### Section

Section de page avec espacement et arrière-plan.

```tsx
import { Section } from '@/design-system';

<Section background="white" spacing="md">
  <h2>Contenu de la section</h2>
</Section>
```

**Props :**
- `background?: 'white' | 'gray' | 'dark' | 'transparent'` - Couleur d'arrière-plan
- `spacing?: 'sm' | 'md' | 'lg'` - Espacement vertical

## Exemple d'utilisation

```tsx
import { Section, Container, Card, Button } from '@/design-system';
import { typography } from '@/design-system/tokens';

export default function MyComponent() {
  return (
    <Section background="gray">
      <Container>
        <h2 className={typography.heading.h2}>Titre</h2>

        <div className="grid grid-cols-3 gap-8">
          <Card hover>
            <h3 className={typography.heading.h4}>Carte 1</h3>
            <p>Contenu...</p>
            <Button variant="primary">En savoir plus</Button>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
```

## Bonnes pratiques

1. **Toujours utiliser les tokens** au lieu de valeurs hardcodées
2. **Privilégier les composants du design system** plutôt que du HTML/CSS custom
3. **Étendre les composants** si nécessaire plutôt que de les modifier
4. **Maintenir la cohérence** : même espacement, mêmes couleurs partout

## Migration

Pour migrer un composant existant :

1. Remplacer les boutons par `<Button>`
2. Utiliser `<Section>` et `<Container>` pour la structure
3. Remplacer les cartes par `<Card>`
4. Utiliser les tokens de typographie pour les textes
5. Remplacer les couleurs hardcodées par la couleur brand `#54EAFD`
