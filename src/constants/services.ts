import { FaTruck, FaBox, FaClock } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface Service {
  icon: IconType;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    icon: FaTruck,
    title: 'Livraison Express',
    description: 'Livraison en 24h partout en France pour vos colis urgents.',
  },
  {
    icon: FaBox,
    title: 'Livraison Standard',
    description: 'Solution économique avec délai de 2-3 jours ouvrés.',
  },
  {
    icon: FaClock,
    title: 'Livraison Programmée',
    description: 'Choisissez votre créneau horaire de livraison.',
  },
];
