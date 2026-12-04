// What the two Telegram bots answer, for the interactive demo on /realisations/bots-telegram/.
// The buttons, wording and layout are those of the real bots (ChezFerroudj server/internal/api/telegram_bot.go
// and scolara/telegrambot.go). The restaurant bot is shown under the name of Braise, a fictional restaurant,
// and the figures are sample data: the demo says so on screen.

export type Bulle =
  | { type: 'texte'; html: string; boutons?: BoutonBot[][] }
  | { type: 'fichier'; nom: string; taille: string; legende: string }
  | { type: 'toast'; texte: string };

export interface BoutonBot { label: string; action: string; lien?: boolean }

export interface Bot {
  id: 'restaurant' | 'scolara';
  nom: string;
  role: string;
  /** "inline": buttons under the bot's message. "reply": a keyboard under the input field. */
  clavier: 'inline' | 'reply';
  ecrit: string; // "typing…" in the bot's language
  boutons: BoutonBot[][];
  accueil: (d: Date) => Bulle[];
  repondre: (action: string, d: Date) => Bulle[];
}

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const deux = (n: number) => String(n).padStart(2, '0');
const jour = (d: Date) => `${JOURS[d.getDay()]} ${deux(d.getDate())}/${deux(d.getMonth() + 1)}`;
const avant = (d: Date, n: number) => new Date(d.getTime() - n * 86_400_000);

/* ---------- Restaurant: the owners' bot (as at Chez Feroudj, shown as "Braise") ---------- */

const MENU_RESTAURANT: BoutonBot[][] = [
  [{ label: '📊 Aujourd’hui', action: 'jour' }, { label: '📅 Hier', action: 'hier' }],
  [{ label: '📈 7 jours', action: 'semaine' }, { label: '🍕 En cours', action: 'encours' }],
  [{ label: '🖥️ Écrans', action: 'ecrans' }, { label: '💾 Sauvegarde', action: 'sauvegarde' }],
  [{ label: '🔊 Tester la TV', action: 'tv' }],
];

const SEMAINE = [118, 97, 104, 126, 141, 132, 86];

const restaurant: Bot = {
  id: 'restaurant',
  nom: 'Braise',
  role: 'bot',
  clavier: 'inline',
  ecrit: 'écrit…',
  boutons: MENU_RESTAURANT,
  accueil: () => [
    { type: 'texte', html: '✅ <b>Braise</b> : ce Telegram est lié.\nChaque matin, le bilan de la veille et la sauvegarde chiffrée arrivent ici.' },
    { type: 'texte', html: 'Braise — que voulez-vous voir ?', boutons: MENU_RESTAURANT },
  ],
  repondre: (action, d) => {
    const texte = (html: string): Bulle[] => [{ type: 'texte', html, boutons: MENU_RESTAURANT }];
    switch (action) {
      case 'jour':
        return texte(`📊 <b>Aujourd’hui</b> — ${jour(d)}\n\nCommandes : <b>86</b>\nEn cours : 4\n\n🏆 Menu Tacos ×21 · Big Burger ×14 · Pizza Reine ×12 · Menu Bowl ×9 · Menu Chicken ×7`);
      case 'hier':
        return texte(`📊 <b>Hier</b> — ${jour(avant(d, 1))}\n\nCommandes : <b>132</b> (annulées : 2)\n\n🏆 Menu Tacos ×34 · Big Burger ×22 · Pizza Reine ×19 · Menu Bacon ×15 · Menu Bowl ×11`);
      case 'semaine': {
        const lignes = SEMAINE.map((n, i) => `${jour(avant(d, 6 - i))} : <b>${n}</b> cmd`).join('\n');
        const total = SEMAINE.reduce((a, b) => a + b, 0);
        return texte(`📈 <b>7 derniers jours</b>\n\n${lignes}\n\nTotal : <b>${total}</b> commandes`);
      }
      case 'encours':
        return texte('🍕 <b>En cours</b> (4)\n\n#211 · prête à servir · 9 min\n#212 · en préparation · 6 min\n#213 · en préparation · 4 min\n#214 · en attente · 1 min');
      case 'ecrans':
        return texte(
          '🖥️ <b>Écrans</b>\n\n' +
            '<b>Bar</b> : ✅ en ligne\n<b>Borne</b> : ✅ en ligne · 🖨️ Imprimante borne (prête)\n' +
            '<b>Caisse</b> : ✅ en ligne · 🖨️ Imprimante caisse (prête)\n<b>Cuisine</b> : ✅ en ligne\n' +
            '<b>Écran clients</b> : ✅ en ligne\n<b>Pizza</b> : ✅ en ligne\n<b>Sandwich</b> : ✅ en ligne\n<b>TV salle</b> : vu il y a 3 min',
        );
      case 'sauvegarde': {
        const nom = `braise-${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}-${deux(d.getHours())}${deux(d.getMinutes())}.sauvegarde`;
        return [
          {
            type: 'fichier',
            nom,
            taille: '2,4 Mo',
            legende: `💾 <b>Sauvegarde demandée</b>\nChiffrée : elle ne s’ouvre qu’avec la phrase secrète (Admin → Telegram), par <code>resto.exe -dechiffrer ${nom}</code>.`,
          },
          { type: 'texte', html: 'Braise — que voulez-vous voir ?', boutons: MENU_RESTAURANT },
        ];
      }
      case 'tv':
        return texte('🔊 Les TV et les haut-parleurs jouent l’annonce d’essai (si leur son est activé).');
      default:
        return [];
    }
  },
};

/* ---------- Scolara Ops: the platform's operations console (in English, as in production) ---------- */

const CLAVIER_SCOLARA: BoutonBot[][] = [
  [{ label: '📊 Status', action: 'status' }, { label: '📋 Applications', action: 'applications' }],
  [{ label: '💾 Backups', action: 'backups' }, { label: '❤️ Health', action: 'health' }],
];

const candidature = (id: number, nom: string, ecole: string, ville: string, profs: number, eleves: number): Bulle => ({
  type: 'texte',
  html: `👤 <b>${nom}</b>\n🏫 ${ecole}\n📧 ${nom.split(' ')[0].toLowerCase()}@exemple.com\n📱 05 •• •• •• ${10 + id}\n📍 ${ville}\n👥 ${profs} teachers · ${eleves} students`,
  boutons: [[{ label: '✓ Review & choose trial', action: `revoir:${id}`, lien: true }, { label: '✗ Reject', action: `rejeter:${id}` }]],
});

const scolara: Bot = {
  id: 'scolara',
  nom: 'Scolara ops',
  role: 'bot',
  clavier: 'reply',
  ecrit: 'typing…',
  boutons: CLAVIER_SCOLARA,
  accueil: () => [{ type: 'texte', html: '🛠️ <b>Scolara ops</b>\nOperator console. Use the keyboard below.' }],
  repondre: (action) => {
    switch (action) {
      case 'status':
        return [{
          type: 'texte',
          html: '📊 <b>Status</b>\n\nCenters: 12\nStudents: 1 486\nTeachers: 94 active · 3 suspended · 1 expired\nExpiring ≤7d: 2\nLive credit: 1 low · 0 depleted · 0 deficit\n⏳ Pending applications: 2',
        }];
      case 'applications':
        return [
          { type: 'texte', html: '📋 <b>2 pending application(s)</b>' },
          candidature(1, 'Sara B.', 'École Ibn Sina', 'Alger', 6, 120),
          candidature(2, 'Karim M.', 'Centre Al Nour', 'Oran', 4, 85),
        ];
      case 'backups':
        return [{
          type: 'texte',
          html:
            '💾 <b>Backups</b>\n\nDirectory: <code>/data/backups</code>\nKeeping: 7 daily generations\n\n' +
            'Database dumps: 7\nComplete sets: 7\nNewest: 3h12m ago (48 MB)\nStatus: ✅ fresh and complete\n' +
            'Newest dump: ✅ readable — just checked with <code>pg_restore --list</code>\n' +
            'Newest set: ✅ database + uploads; checksums match\nUploads: ✅ readable — 3 812 files',
        }];
      case 'health':
        return [{
          type: 'texte',
          html: '❤️ <b>Health</b>\n\nUptime: 18d 4h\nDatabase: ✅ ok\nSchema: ✅ up to date\nLiveKit events: ✅ signed event 2m ago\nDisk (/data): 38% used',
        }];
      default:
        return [];
    }
  },
};

export const BOTS = { restaurant, scolara } as const;
export type BotId = keyof typeof BOTS;
