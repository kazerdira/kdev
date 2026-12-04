import type { ImageMetadata } from 'astro';
import illusApplications from '../assets/illustrations/offre-applications.png';
import illusCommerces from '../assets/illustrations/offre-commerces.png';
import illusVitrines from '../assets/illustrations/offre-vitrines.png';

export type OffreId = 'applications' | 'commerces' | 'vitrines';

export interface Offre {
  id: OffreId;
  nom: string;
  court: string; // label used on tags and filters
  href: string;
  accroche: string;
  points: string[];
  cta: string;
  illustration: ImageMetadata; // decorative 3D illustration on the home card
}

export const OFFRES: Offre[] = [
  {
    id: 'applications',
    nom: 'Logiciels & applications',
    court: 'Applications',
    href: '/applications/',
    accroche: 'Votre idée devient un outil qui fonctionne.',
    points: ['Plateformes web et logiciels métier', 'Applications Android', 'Bots et Mini Apps Telegram'],
    cta: 'Découvrir les applications',
    illustration: illusApplications,
  },
  {
    id: 'commerces',
    nom: 'Commerces & restaurants',
    court: 'Commerces',
    href: '/commerces/',
    accroche: 'Commande, borne, caisse et écrans, installés chez vous.',
    points: [
      'Commande sur borne et sur téléphone',
      'Caisse reliée au terminal Smile&Pay',
      'Écrans en cuisine, en salle et sur vos TV',
      'Matériel fourni et installé sur place',
    ],
    cta: 'Équiper mon commerce',
    illustration: illusCommerces,
  },
  {
    id: 'vitrines',
    nom: 'Vitrines & visuels',
    court: 'Vitrines',
    href: '/vitrines/',
    accroche: 'Des visuels nets, à la taille exacte de vos vitres.',
    points: ['Création ou amélioration de vos images', 'Relevé des mesures sur place', 'Impression et pose, ou fichiers seuls'],
    cta: 'Habiller ma vitrine',
    illustration: illusVitrines,
  },
];

export const offreParId = (id: OffreId) => OFFRES.find((o) => o.id === id)!;
