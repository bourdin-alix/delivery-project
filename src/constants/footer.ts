export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Avantages', href: '#avantages' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_CONTACT = {
  email: 'contact@deliverypro.com',
  phone: '+33 1 23 45 67 89',
};

export const COMPANY_INFO = {
  name: 'Stanislas Delivery',
  description: 'Votre partenaire de confiance pour tous vos besoins de livraison.',
  year: new Date().getFullYear(),
};
