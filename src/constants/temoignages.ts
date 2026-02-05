export interface Temoignage {
  nom: string;
  entreprise: string;
  texte: string;
  note: number;
}

export const TEMOIGNAGES: Temoignage[] = [
  {
    nom: 'Sophie Martin',
    entreprise: 'E-commerce Fashion',
    texte: 'Service impeccable, nos clients sont toujours satisfaits de la rapidité de livraison.',
    note: 5,
  },
  {
    nom: 'Pierre Dubois',
    entreprise: 'Tech Store',
    texte: 'La traçabilité en temps réel est un vrai plus pour notre activité. Très professionnel.',
    note: 5,
  },
  {
    nom: 'Marie Laurent',
    entreprise: 'Artisan Local',
    texte: 'Un partenaire de confiance pour mes livraisons quotidiennes. Je recommande vivement.',
    note: 5,
  },
];
