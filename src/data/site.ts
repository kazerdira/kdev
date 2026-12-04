// Everything about the studio itself, in one place.
// Contact channels are empty until they are chosen: components only show the ones that are filled.

interface Site {
  nom: string;
  description: string;
  zone: string;
  legal: { raisonSociale: string; statut: string; siret: string };
  contact: { telephone: string; whatsapp: string; email: string; telegram: string };
  formulaire: { action: string; cle: string };
}

export const SITE: Site = {
  nom: 'Rexlys',
  description:
    'Rexlys, studio numérique : logiciels et applications sur mesure, commande, borne et caisse pour les restaurants, vitrines et visuels grand format.',
  zone: 'Sur place dans le Val-de-Marne et l’est parisien. À distance partout en France.',

  legal: {
    raisonSociale: 'FAR Global Services',
    statut: 'Entrepreneur individuel',
    siret: '931 481 683 00015',
  },

  contact: {
    telephone: '07 51 41 40 97', // shown as written; links use lienTel() below
    whatsapp: '', // chiffres seulement, ex. '33612345678'
    email: 'contact@rexlys.fr',
    telegram: '', // nom d'utilisateur sans @
  },

  // Le formulaire de contact passe par Web3Forms, qui envoie chaque demande par e-mail à contact@rexlys.fr.
  // La clé est publique par nature (elle figure dans la page) ; une nouvelle se demande sur web3forms.com.
  // action vide = formulaire affiché mais désactivé.
  formulaire: {
    action: 'https://api.web3forms.com/submit',
    cle: '94e47ec1-da14-48ff-aaee-bdc11f7ef3a2',
  },
};

/** tel: link for a French number written "07 51 41 40 97": international form, so it also works from abroad. */
export const lienTel = (numero: string) => `tel:${numero.replace(/[^\d+]/g, '').replace(/^0/, '+33')}`;

export const NAV = [
  { href: '/applications/', label: 'Applications' },
  { href: '/commerces/', label: 'Commerces' },
  { href: '/vitrines/', label: 'Vitrines' },
  { href: '/realisations/', label: 'Réalisations' },
] as const;
