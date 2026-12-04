// The projects shown on the site. One entry feeds the cards, the Réalisations page and the project page.
import type { ImageMetadata } from 'astro';
import type { OffreId } from './offres';

import iconeScolara from '../assets/icones/scolara.webp';
import iconeBoard from '../assets/icones/scolara-board.webp';
import iconePlinth from '../assets/icones/plinth.webp';
import iconeTelegram from '../assets/icones/telegram.webp';

import cfCaisse from '../assets/projets/chez-feroudj/caisse.webp';
import cfPaiement from '../assets/projets/chez-feroudj/paiement.webp';
// Shop-window pictures use Braise, a fictional restaurant (src/assets/demo, made by outils/visuels-demo):
// the client's own visuals are not published without their agreement.
import demoPlanche from '../assets/demo/planche.webp';
import demoAvant from '../assets/demo/vitrine-origine.webp';
import demoApres from '../assets/demo/vitrine-preparee.webp';

import scAccueil from '../assets/projets/scolara/accueil.webp';
import scClasses from '../assets/projets/scolara/classes.webp';
import scTableau from '../assets/projets/scolara/tableau-blanc.webp';
import scRapports from '../assets/projets/scolara/rapports.webp';
import scOps from '../assets/projets/bots/scolara-ops.webp';

import bdTableau from '../assets/projets/scolara-board/tableau.webp';
import bdIdentite from '../assets/projets/scolara-board/studio-identite.webp';
import bdTransition from '../assets/projets/scolara-board/studio-transition.webp';

import plAccueil from '../assets/projets/plinth/accueil.webp';
import plPartie from '../assets/projets/plinth/partie.webp';
import plVille from '../assets/projets/plinth/ville-3d.webp';
import plBatiments from '../assets/projets/plinth/batiments.webp';
import plVue from '../assets/projets/plinth/vue-ville.webp';

export interface Capture {
  src: ImageMetadata;
  alt: string;
  legende?: string;
  /** How to frame it: a computer screen, a phone, or a plain picture. */
  cadre: 'ecran' | 'telephone' | 'image';
  /** Text in the browser bar of a screen frame, when it is not the project's website. */
  barre?: string;
}

export interface Projet {
  slug: string;
  titre: string;
  icone?: ImageMetadata;
  resume: string;
  offres: OffreId[];
  couverture: Capture;
  lien?: { href: string; label: string };
  enService: string;
  contexteTitre: string;
  contexte: string;
  realise: string[];
  captures: Capture[];
  technologies: string[];
  /**
   * How the project is shown under one offer, when it belongs to several: its own summary,
   * picture and highlights (e.g. the vitrines of Chez Feroudj rather than its caisse).
   */
  parOffre?: Partial<Record<OffreId, VueOffre>>;
  /** Interactive demo shown at the top of the project page instead of the main capture. */
  demo?: 'bots' | 'restaurant';
}

export interface VueOffre {
  resume: string;
  couverture: Capture;
  points?: string[];
}

export const PROJETS: Projet[] = [
  {
    slug: 'chez-feroudj',
    titre: 'Chez Feroudj',
    resume:
      'Un restaurant équipé et installé de A à Z : vitrines, borne et commande sur téléphone, caisse et terminal Smile&Pay, écrans en cuisine et suivi sur Telegram.',
    offres: ['commerces', 'vitrines', 'applications'],
    couverture: { src: cfCaisse, alt: 'Caisse de Chez Feroudj avec la liste des articles et le panier', cadre: 'ecran', barre: 'Caisse · Chez Feroudj' },
    lien: { href: 'https://commander.chezferoudj.fr/', label: 'Voir la commande en ligne' },
    enService: 'Installé au restaurant · commande en ligne sur commander.chezferoudj.fr',
    contexteTitre: 'Le besoin',
    contexte:
      'Un restaurant de restauration rapide voulait prendre les commandes au comptoir, sur une borne et depuis le téléphone des clients, les envoyer au bon poste en cuisine, et une devanture qui se lit depuis la rue.',
    realise: [
      'Vitrines, porte et panneaux aux dimensions exactes, avec le QR code qui ouvre la commande en ligne',
      'Vidéos des menus et publicités pour les TV du restaurant',
      'Borne de commande avec son propre terminal de paiement',
      'Commande depuis le téléphone, présentée en QR code à la caisse',
      'Caisse : scan des tickets, montant envoyé au terminal Smile&Pay, impression des tickets, tiroir-caisse',
      'Un écran par poste en cuisine : pizza, sandwich, cuisine, bar',
      'Écran clients avec les numéros en préparation et prêts',
      'Administration : carte, prix, stock et historique des commandes',
      'Bot Telegram pour les patrons : ventes, écrans et sauvegarde',
      'Installation sur place : ordinateurs, borne, tablettes verrouillées, imprimantes, TV, terminaux et réseau Wi-Fi',
      'Fonctionnement sans internet et sauvegardes automatiques',
    ],
    captures: [
      { src: cfCaisse, alt: 'Caisse avec la liste des articles, un panier à 13,50 € et le bouton Envoyer en cuisine', legende: 'La caisse : panier et envoi en cuisine', cadre: 'ecran', barre: 'Caisse · Chez Feroudj' },
      { src: cfPaiement, alt: 'Fenêtre de paiement par carte accepté à 11 € avec les options d’impression du ticket', legende: 'Paiement par carte accepté', cadre: 'ecran', barre: 'Caisse · Paiement par carte' },
    ],
    technologies: ['Go', 'React', 'Android', 'Protocole Concert (TPE)', 'API Telegram'],
    demo: 'restaurant',
    parOffre: {
      commerces: {
        resume:
          'Borne, commande sur téléphone, caisse reliée au terminal Smile&Pay, écrans en cuisine et en salle, TV : tout le système, fourni et installé sur place.',
        couverture: { src: cfCaisse, alt: 'Caisse de Chez Feroudj avec la liste des articles et le panier', cadre: 'ecran', barre: 'Caisse · Chez Feroudj' },
        points: [
          'Borne avec son propre terminal de paiement',
          'Commande depuis le téléphone, présentée en QR code à la caisse',
          'Caisse reliée au terminal Smile&Pay, avec imprimante et tiroir-caisse',
          'Un écran par poste en cuisine, l’écran clients en salle',
          'Fonctionne même sans internet',
        ],
      },
      vitrines: {
        resume:
          'Quatre compositions aux dimensions des vitres, une porte, des panneaux, et le QR code qui ouvre la commande en ligne.',
        couverture: { src: demoPlanche, alt: 'Quatre panneaux de 2,50 m pour Braise, une enseigne d’exemple : burgers, pizzas, tacos et menus', cadre: 'image' },
        points: [
          'Visuels créés puis passés en haute définition',
          'Recadrés au centimètre pour chaque vitre',
          'QR code net, qui ouvre la commande en ligne',
          'Vidéos des menus pour les TV du restaurant',
        ],
      },
      applications: {
        resume: 'Le logiciel du restaurant et le bot Telegram des patrons : ventes du jour, état des écrans et sauvegarde.',
        couverture: { src: cfCaisse, alt: 'Caisse du restaurant avec la liste des articles et le panier', cadre: 'ecran', barre: 'Caisse · Chez Feroudj' },
      },
    },
  },
  {
    slug: 'scolara',
    titre: 'Scolara',
    icone: iconeScolara,
    resume:
      'Plateforme de gestion pour les centres de cours : élèves, classes, présences, devoirs, paiements, cours en direct et rapports.',
    offres: ['applications'],
    couverture: { src: scAccueil, alt: 'Page d’accueil de Scolara', cadre: 'ecran' },
    lien: { href: 'https://scolara.net/', label: 'Ouvrir Scolara' },
    enService: 'En ligne sur scolara.net',
    contexteTitre: 'Le besoin',
    contexte:
      'Les centres de cours et les enseignants gèrent leurs élèves, leurs classes, les paiements et le suivi des familles avec des outils éparpillés. Scolara réunit tout dans un seul espace, rapide même sur une connexion lente.',
    realise: [
      'Classes avec code d’accès pour les élèves',
      'Présences, devoirs, quiz et notes',
      'Cours en direct : vidéo, partage d’écran, tableau blanc, chat et sondages',
      'Paiements, factures et abonnements des centres',
      'Rapports par période, par enseignant, par classe et par élève',
      'Messages aux familles par e-mail et Telegram',
      'Application Android pour les élèves et les enseignants',
      'Trois langues : français, anglais et arabe, avec l’écriture de droite à gauche',
      'Bot Telegram de supervision : état des services, sauvegardes et santé des serveurs',
    ],
    captures: [
      { src: scAccueil, alt: 'Page d’accueil publique de Scolara', legende: 'La page d’accueil', cadre: 'ecran' },
      { src: scClasses, alt: 'Classes dans l’espace enseignant de Scolara', legende: 'L’espace enseignant', cadre: 'ecran' },
      { src: scTableau, alt: 'Cours de mathématiques sur le tableau blanc intégré à Scolara', legende: 'Le tableau blanc en cours', cadre: 'ecran' },
      { src: scRapports, alt: 'Écran de rapports de Scolara', legende: 'Les rapports du centre', cadre: 'ecran' },
      { src: scOps, alt: 'Bot Scolara Ops avec les commandes Status, Applications, Backups et Health', legende: 'Le bot de supervision', cadre: 'telephone' },
    ],
    technologies: ['Go', 'PostgreSQL', 'LiveKit', 'Flutter'],
  },
  {
    slug: 'scolara-board',
    titre: 'Scolara Board',
    icone: iconeBoard,
    resume: 'Tableau blanc Android pour préparer un cours, l’enregistrer avec sa voix et l’exporter en vidéo.',
    offres: ['applications'],
    couverture: { src: bdTableau, alt: 'Tableau Scolara Board avec une parabole et des notes manuscrites', cadre: 'telephone' },
    lien: { href: 'https://play.google.com/store/apps/details?id=com.scolara.board', label: 'Voir sur Google Play' },
    enService: 'Publié sur Google Play',
    contexteTitre: 'Le besoin',
    contexte:
      'Les enseignants veulent expliquer un cours comme au tableau, puis le partager en vidéo à leurs élèves, avec une simple tablette.',
    realise: [
      'Tableau blanc pour écrire et dessiner au stylet ou au doigt',
      'Enregistrement du cours avec la voix',
      'Export en vidéo, prête à partager',
      'Studio : couleurs, logo et cartes de transition pour les vidéos',
      'Fonctionne hors ligne',
      'Publication sur Google Play',
    ],
    captures: [
      { src: bdTableau, alt: 'Tableau Scolara Board ouvert sur Android, avec une parabole, des notes manuscrites et les outils de dessin', legende: 'Le tableau', cadre: 'telephone' },
      { src: bdIdentite, alt: 'Réglages de l’identité visuelle et des couleurs dans le Studio', legende: 'Le Studio : identité visuelle', cadre: 'telephone' },
      { src: bdTransition, alt: 'Aperçu des cartes de transition vidéo dans le Studio', legende: 'Le Studio : cartes de transition', cadre: 'telephone' },
    ],
    technologies: ['Flutter', 'Android'],
  },
  {
    slug: 'plinth',
    titre: 'Plinth',
    icone: iconePlinth,
    resume: 'Jeu 3D jouable directement dans Telegram, avec défi du jour et classement.',
    offres: ['applications'],
    couverture: { src: plVue, alt: 'Vue de la ville en 3D dans Plinth', cadre: 'image' },
    lien: { href: 'https://t.me/PlinthGameBot', label: 'Jouer dans Telegram' },
    enService: 'Disponible dans Telegram : @PlinthGameBot',
    contexteTitre: 'L’idée',
    contexte:
      'Montrer qu’une Mini App Telegram peut offrir une vraie expérience en 3D, qui s’ouvre en un geste depuis une conversation, sans rien installer.',
    realise: [
      'Jeu en 3D qui s’ouvre directement dans Telegram',
      'Défi du jour, le même pour tous les joueurs',
      'Classements du jour et général',
      'Mode construction de monuments',
      'Partage dans les conversations et parrainage',
      'Scores vérifiés par le serveur contre la triche',
    ],
    captures: [
      { src: plAccueil, alt: 'Accueil de Plinth', legende: 'L’accueil', cadre: 'telephone' },
      { src: plPartie, alt: 'Partie de construction en cours', legende: 'Une partie', cadre: 'telephone' },
      { src: plVille, alt: 'Ville en trois dimensions', legende: 'La ville en 3D', cadre: 'telephone' },
      { src: plBatiments, alt: 'Bâtiments à collectionner dans Plinth', legende: 'Les bâtiments', cadre: 'telephone' },
    ],
    technologies: ['Three.js', 'SolidJS', 'Go', 'Python'],
  },
  {
    slug: 'bots-telegram',
    titre: 'Bots Telegram',
    icone: iconeTelegram,
    resume: 'Des bots qui envoient les chiffres du jour, l’état des serveurs et les sauvegardes, directement sur le téléphone.',
    offres: ['applications'],
    couverture: { src: scOps, alt: 'Bot Scolara Ops avec les commandes Status, Applications, Backups et Health', cadre: 'telephone' },
    enService: 'En service pour Chez Feroudj et Scolara',
    contexteTitre: 'Le besoin',
    contexte:
      'Les responsables veulent suivre leur activité et être prévenus d’un problème sans ouvrir un ordinateur.',
    realise: [
      'Chez Feroudj : ventes du jour, de la veille et de la semaine, commandes en cours, état des écrans',
      'Chez Feroudj : sauvegarde de la base envoyée sur demande',
      'Scolara Ops : état des services, applications, sauvegardes et santé des serveurs',
      'Scolara : messages aux familles, comme l’arrivée d’un élève',
      'Accès réservé : le bot ne répond qu’aux personnes autorisées',
    ],
    captures: [
      { src: scOps, alt: 'Bot Scolara Ops avec les commandes Status, Applications, Backups et Health', legende: 'Bot Scolara Ops', cadre: 'telephone' },
    ],
    technologies: ['Go', 'API Telegram'],
    demo: 'bots',
  },
];

export const projetParSlug = (slug: string) => PROJETS.find((p) => p.slug === slug);
export const projetsPour = (offre: OffreId) => PROJETS.filter((p) => p.offres.includes(offre));

// The before/after pair, used by the comparison slider.
export const IMPRESSION = {
  avant: demoAvant,
  apres: demoApres,
  avantAlt: 'Une image prévue pour l’écran, agrandie à la taille de la vitre : le QR code et les lettres sont flous.',
  apresAlt: 'Le même visuel préparé pour l’impression : QR code, prix et lettres nets.',
  legende: 'Exemple de vitrine de 129,5 × 87 cm, pour une enseigne fictive. À gauche, une image prévue pour l’écran agrandie à la taille de la vitre ; à droite, le fichier préparé pour l’imprimeur.',
};
