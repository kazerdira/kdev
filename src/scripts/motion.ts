// Site-wide motion: smooth scrolling, titles that rise line by line, sections that appear as you scroll,
// cards that tilt towards the pointer, magnetic buttons, parallax, counters and word bands.
//
// Hooks used in the pages (all optional, nothing breaks without this script):
//   .title-xl, .title-lg, [data-split]   title revealed line by line ([data-split="non"] to opt out)
//   [data-reveal]                        appears when scrolled to: "" (rise), "scale", "left", "right", "clip"
//   [data-stagger]                       its children appear one after the other
//   [data-parallax="0.2"]                moves slower or faster than the scroll
//   [data-tilt] / [data-spot]            tilts towards the pointer / light that follows it
//   [data-magnetic], .button--primary    pulled slightly towards the pointer
//   [data-count="128"]                   number that counts up
//   [data-marquee="40"]                  endless band (seconds per loop), faster while scrolling
//   [data-vu]                            gets the class "is-vu" while on screen (for CSS animations)
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const html = document.documentElement;
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
const souris = matchMedia('(hover: hover) and (pointer: fine)').matches;

// CSS animations that should only run while visible (also used when motion is reduced: the class still marks state).
const vu = new IntersectionObserver(
  (entrees) => entrees.forEach((e) => e.target.classList.toggle('is-vu', e.isIntersecting)),
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('[data-vu]').forEach((el) => vu.observe(el));

function demarrer() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  // If the safety timer in Base.astro already gave up, the content is visible: skip the entrances.
  const entrees = html.classList.contains('motion');
  html.classList.add('motion-ok');

  const lenis = souris ? defilementDoux() : undefined;
  barreProgression();
  enTete();
  if (entrees) {
    titres();
    apparitions();
  }
  parallaxe();
  compteurs();
  bandes();
  if (souris) {
    inclinaisons();
    magnetiques();
  }
  // Images loading late change the page height: keep the trigger positions right.
  window.addEventListener('load', () => ScrollTrigger.refresh());
  return lenis;
}

/* Smooth wheel scrolling, and same-page links that glide to their target below the sticky header. */
function defilementDoux() {
  const lenis = new Lenis({ autoRaf: false, duration: 1.15, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.classList.contains('skip-link') || a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2) return;
    const cible = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    const entete = document.querySelector<HTMLElement>('.site-header');
    lenis.scrollTo(cible, { offset: -((entete?.offsetHeight ?? 60) + 28), duration: 1.3 });
    history.pushState(null, '', a.hash);
    // Keyboard users continue from the target, as with a normal anchor.
    if (!cible.matches('a, button, input, select, textarea, [tabindex]')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  });
  return lenis;
}

function barreProgression() {
  const barre = document.querySelector('.progress');
  if (!barre) return;
  gsap.to(barre, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } });
}

function enTete() {
  const entete = document.querySelector('.site-header');
  if (!entete) return;
  ScrollTrigger.create({ start: 40, end: 'max', onToggle: (s) => entete.classList.toggle('is-scrolled', s.isActive) });
}

/* Titles rise line by line from behind a mask. Re-split automatically if the width or the fonts change. */
function titres() {
  const cibles = gsap.utils.toArray<HTMLElement>('.title-xl, .title-lg, [data-split]').filter((el) => el.dataset.split !== 'non');
  document.fonts.ready.then(() => {
    cibles.forEach((el) => {
      gsap.set(el, { opacity: 1 });
      const auDessus = el.getBoundingClientRect().top < innerHeight; // already on screen: play now
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'ligne',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            rotate: 2.5,
            transformOrigin: '0% 100%',
            duration: 1.15,
            stagger: 0.1,
            ease: 'expo.out',
            delay: auDessus ? 0.08 : 0,
            scrollTrigger: auDessus ? undefined : { trigger: el, start: 'top 88%', once: true },
          }),
      });
    });
  });
}

const DEPART: Record<string, gsap.TweenVars> = {
  '': { y: 42 },
  scale: { scale: 0.92, y: 24 },
  left: { x: -56 },
  right: { x: 56 },
  clip: { clipPath: 'inset(0% 0% 100% 0% round 18px)', y: 0 },
};

function apparitions() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const depart = DEPART[el.dataset.reveal ?? ''] ?? DEPART[''];
    gsap.set(el, depart);
    gsap.to(el, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      ...(el.dataset.reveal === 'clip' ? { clipPath: 'inset(0% 0% 0% 0% round 18px)', clearProps: 'clipPath' } : {}),
      duration: el.dataset.reveal === 'clip' ? 1.4 : 1.1,
      delay: Number(el.dataset.delay ?? 0),
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((parent) => {
    const enfants = [...parent.children] as HTMLElement[];
    gsap.set(enfants, { y: 46, scale: 0.97 });
    gsap.to(enfants, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.05,
      stagger: Number(parent.dataset.stagger) || 0.09,
      ease: 'expo.out',
      scrollTrigger: { trigger: parent, start: 'top 86%', once: true },
    });
  });
}

function parallaxe() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const v = Number(el.dataset.parallax) || 0.15;
    gsap.fromTo(el, { y: () => -v * 120 }, {
      y: () => v * 120,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  });
}

function compteurs() {
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const fin = Number(el.dataset.count);
    const format = new Intl.NumberFormat('fr-FR');
    const etat = { n: 0 };
    el.textContent = format.format(0);
    gsap.to(etat, {
      n: fin,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => { el.textContent = format.format(Math.round(etat.n)); },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

function bandes() {
  gsap.utils.toArray<HTMLElement>('[data-marquee]').forEach((el) => {
    const piste = el.querySelector('.marquee-track');
    if (!piste) return;
    const sens = el.dataset.sens === 'inverse' ? 1 : -1;
    const boucle = gsap.fromTo(piste, { xPercent: sens < 0 ? 0 : -50 }, {
      xPercent: sens < 0 ? -50 : 0,
      ease: 'none',
      duration: Number(el.dataset.marquee) || 40,
      repeat: -1,
    });
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (s) => (s.isActive ? boucle.play() : boucle.pause()),
      onUpdate: (s) => {
        const elan = 1 + Math.min(Math.abs(s.getVelocity()) / 350, 6);
        gsap.to(boucle, { timeScale: elan, duration: 0.2, overwrite: true });
        gsap.to(boucle, { timeScale: 1, duration: 1.4, delay: 0.25, ease: 'power2.out' });
      },
    });
  });
}

/* Cards lean towards the pointer and a soft light follows it. */
function inclinaisons() {
  gsap.utils.toArray<HTMLElement>('[data-tilt], [data-spot]').forEach((el) => {
    const incline = el.hasAttribute('data-tilt');
    const force = Number(el.dataset.tilt) || 7;
    const rx = incline ? gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3' }) : undefined;
    const ry = incline ? gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3' }) : undefined;
    if (incline) gsap.set(el, { transformPerspective: 1000 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      rx?.((0.5 - y / r.height) * force);
      ry?.((x / r.width - 0.5) * force);
    });
    el.addEventListener('pointerleave', () => { rx?.(0); ry?.(0); });
  });
}

function magnetiques() {
  gsap.utils.toArray<HTMLElement>('[data-magnetic], .button--primary').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * 0.22);
      my((e.clientY - r.top - r.height / 2) * 0.32);
    });
    el.addEventListener('pointerleave', () => { mx(0); my(0); });
  });
}

// Last, so every constant above is defined when it runs.
if (!reduit) demarrer();
