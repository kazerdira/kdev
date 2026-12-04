// The site's icons come from Phosphor (https://phosphoricons.com, MIT licence).
// Each name used on the site maps to one Phosphor icon; the SVG is read at build time and inlined,
// so the browser downloads no icon library.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

export const ICONES = {
  // Navigation and actions
  check: 'check',
  arrow: 'arrow-right',
  back: 'arrow-left',
  down: 'arrow-down',
  out: 'arrow-up-right',
  external: 'arrow-square-out',

  // Contact channels
  whatsapp: 'whatsapp-logo',
  call: 'phone',
  telegram: 'telegram-logo',
  mail: 'envelope-simple',
  pin: 'map-pin',

  // Offers
  code: 'code',
  phone: 'device-mobile',
  window: 'browser',
  register: 'cash-register',
  vitrine: 'storefront',

  // Restaurant system and hardware
  qr: 'qr-code',
  kiosk: 'hand-tap',
  terminal: 'contactless-payment',
  kitchen: 'chef-hat',
  tablet: 'device-tablet',
  display: 'television-simple',
  tv: 'monitor-play',
  sliders: 'sliders-horizontal',
  send: 'paper-plane-tilt',
  offline: 'wifi-slash',
  wifi: 'wifi-high',
  database: 'database',
  shield: 'shield-check',

  // Vitrines
  brush: 'paint-brush',
  sparkle: 'sparkle',
  ruler: 'ruler',
  layout: 'frame-corners',
  printer: 'printer',
  sticker: 'sticker',
  video: 'film-strip',

  // Phone mock-ups (Telegram demo)
  dots: 'dots-three-vertical',
  smiley: 'smiley',
  clip: 'paperclip',
  mic: 'microphone',
  fileLock: 'file-lock',
} as const;

export type NomIcone = keyof typeof ICONES;
export type Graisse = 'regular' | 'bold' | 'duotone' | 'fill';

const require = createRequire(import.meta.url);
const cache = new Map<string, string>();

/** The inside of the icon's SVG (its paths), for an <svg viewBox="0 0 256 256">. */
export function contenuIcone(nom: NomIcone, graisse: Graisse): string {
  const fichier = ICONES[nom];
  const cle = `${fichier}:${graisse}`;
  let contenu = cache.get(cle);
  if (contenu === undefined) {
    const suffixe = graisse === 'regular' ? '' : `-${graisse}`;
    const chemin = require.resolve(`@phosphor-icons/core/assets/${graisse}/${fichier}${suffixe}.svg`);
    contenu = readFileSync(chemin, 'utf8')
      .replace(/^\s*<svg[^>]*>/, '')
      .replace(/<\/svg>\s*$/, '');
    cache.set(cle, contenu);
  }
  return contenu;
}
