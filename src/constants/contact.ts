import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface ContactInfo {
  icon: IconType;
  title: string;
  content: string;
}

export const CONTACT_INFO: ContactInfo[] = [
  {
    icon: FaEnvelope,
    title: 'Email',
    content: 'contact@deliverypro.com',
  },
  {
    icon: FaPhone,
    title: 'Téléphone',
    content: '+33 1 23 45 67 89',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Adresse',
    content: '123 Avenue de la Livraison\n75001 Paris, France',
  },
];
