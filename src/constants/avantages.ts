import { FaShieldAlt, FaBolt, FaMapMarkedAlt, FaHeadset } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface Avantage {
  icon: IconType;
  title: string;
  description: string;
}

export const AVANTAGES: Avantage[] = [
  {
    icon: FaShieldAlt,
    title: 'Sécurité garantie',
    description: 'Vos colis sont assurés et manipulés avec soin.',
  },
  {
    icon: FaBolt,
    title: 'Rapidité',
    description: 'Des délais de livraison optimisés pour votre satisfaction.',
  },
  {
    icon: FaMapMarkedAlt,
    title: 'Suivi en temps réel',
    description: 'Suivez votre colis à chaque étape de la livraison.',
  },
  {
    icon: FaHeadset,
    title: 'Support client',
    description: 'Une équipe disponible 7j/7 pour vous accompagner.',
  },
];
