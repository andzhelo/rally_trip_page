// Entry script for the padel trips page: scroll-driven flight between stops,
// the globe picker for all destinations, and the trip matcher.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { createEarth } from './earth';

interface ClientStop {
  id: string;
  lat: number;
  lon: number;
  name: string;
  country: string;
  line: string;
  range: string;
  vibes: string[];
  time: string;
  km: string;
  photo: string;
}

interface ClientData {
  locale: string;
  home: { lat: number; lon: number };
  stops: ClientStop[];
  /** Ids of the stops the scroll flight visits, in order. */
  tour: string[];
}

const data: ClientData = JSON.parse(document.getElementById('trips-data')!.textContent!);
// `?motion=off` gives a still page for screenshots and reviews.
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).get('motion') === 'off';
const $ = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
const $$ = <T extends Element>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

gsap.registerPlugin(ScrollTrigger);

const stopEls = $$<HTMLElement>('.stop');
const rail = $<HTMLElement>('.rail');
const railLinks = $$<HTMLAnchorElement>('.rail a');
const veil = $<HTMLElement>('.veil')!;
const indexLink = $<HTMLElement>('.index-open');
const tourIndex = data.tour.map((id) => data.stops.findIndex((s) => s.id === id));

// three.js is large: load it after the page text is on screen.
let earth: ReturnType<typeof createEarth> = null;
import('./earth').then((module) => {
  earth = module.createEarth({
    canvas: $<HTMLCanvasElement>('#earth')!,
    home: data.home,
    stops: data.stops,
    tour: tourIndex,
    rtl: document.documentElement.dir === 'rtl',
    animate: !still,
  });
  sync();
});

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | undefined;
if (!still) {
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- The flight ---------- */
// Share of each stop's scroll spent on: flying, diving, opening the photograph.
const FLIGHT = [0.04, 0.62];
const DIVE = [0.56, 0.84];
const triggers: ScrollTrigger[] = [];
const progress = stopEls.map(() => 0);
let afterRoute = false;
// The "all destinations" section: which stop is picked, and how far the camera has dived onto it.
let exploring = false;
let pick = -1;
let placeOpen = false;
const place = { dive: 0 };
const isWide = () => window.innerWidth > window.innerHeight;

function setActive(index: number) {
  railLinks.forEach((link, i) => link.setAttribute('aria-current', String(i === index)));
  rail?.classList.toggle('is-on', index >= 0 && !afterRoute);
}

function sync() {
  let index = -1;
  for (let i = 0; i < progress.length; i++) if (progress[i] > 0) index = i;
  setActive(exploring ? -1 : index);
  indexLink?.classList.toggle('is-off', exploring || afterRoute);
  if (!earth) return;
  if (exploring && !afterRoute) {
    // Globe beside the list on wide screens, above it on phones.
    earth.pause(placeOpen);
    earth.set({ index: -1, flight: 0, dive: place.dive, aside: isWide() ? 1 : -1, explore: true, pick });
    return;
  }
  if (index < 0) {
    earth.pause(false);
    earth.set({ index: -1, flight: 0, dive: 0, aside: 1, explore: false, pick: -1 });
    return;
  }
  const p = progress[index];
  // The canvas is hidden once this stop's photograph is fully open and the next has not begun.
  earth.pause(afterRoute || (p > 0.9 && p < 1));
  earth.set({
    index,
    flight: smooth(clamp01((p - FLIGHT[0]) / (FLIGHT[1] - FLIGHT[0]))),
    dive: clamp01((p - DIVE[0]) / (DIVE[1] - DIVE[0])),
    aside: index === 0 ? 1 - smooth(clamp01(p / 0.3)) : 0,
    explore: false,
    pick: -1,
  });
}

if (still) {
  document.documentElement.classList.add('is-static');
} else {
  gsap.to('.hero__copy, .hero__cue', {
    opacity: 0,
    y: -60,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: true },
  });

  stopEls.forEach((el, i) => {
    const photo = $<HTMLElement>('.stop__photo', el)!;
    const image = $<HTMLElement>('.stop__photo img', el)!;
    const info = $<HTMLElement>('.stop__info', el)!;
    const leg = $<HTMLElement>('.stop__leg', el)!;

    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          progress[i] = self.progress;
          sync();
        },
      },
    });
    triggers.push(timeline.scrollTrigger!);

    timeline
      // Where we are heading, shown while the globe turns.
      .fromTo(leg, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.14)
      .to(leg, { opacity: 0, duration: 0.08 }, 0.6)
      // Arrival: the photograph opens from the stop itself, at the centre of the screen.
      .fromTo(photo, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.22, ease: 'power2.in' }, 0.66)
      .fromTo(image, { scale: 1.35 }, { scale: 1.08, duration: 0.34, ease: 'power1.out' }, 0.66)
      .fromTo(info, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' }, 0.86)
      .set({}, {}, 1);

    // Leaving: the photograph drifts slower than the page as it is carried away.
    gsap.fromTo(
      image,
      { yPercent: 0 },
      { yPercent: 14, ease: 'none', immediateRender: false, scrollTrigger: { trigger: el, start: 'bottom bottom', end: 'bottom top', scrub: true } },
    );
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

ScrollTrigger.create({
  trigger: '.all',
  start: 'top bottom',
  end: 'bottom top',
  onToggle: (self) => {
    exploring = self.isActive;
    sync();
  },
});

ScrollTrigger.create({
  trigger: '.match',
  start: 'top top',
  onToggle: (self) => {
    afterRoute = self.isActive;
    sync();
  },
  end: 'max',
});
window.addEventListener('resize', sync);

/* ---------- Jumps: rail, index, matcher, anchors ---------- */
function scrollToY(y: number, duration = 0) {
  if (lenis) lenis.scrollTo(y, duration ? { duration, easing: (t: number) => 1 - Math.pow(1 - t, 3) } : { immediate: true, force: true });
  else window.scrollTo({ top: y });
}

// In-page jumps go into the browser history, so Back returns to where the visitor was
// instead of leaving the page.
history.scrollRestoration = 'manual';
function remember(targetY: number, hash = '') {
  history.replaceState({ ...history.state, y: window.scrollY }, '');
  history.pushState({ y: targetY }, '', hash || location.pathname + location.search);
}

function veilTo(y: number) {
  if (still || Math.abs(y - window.scrollY) < window.innerHeight * 2.5) {
    scrollToY(y, still ? 0 : 1.2);
    return;
  }
  gsap
    .timeline()
    .to(veil, { opacity: 1, duration: 0.3 })
    .add(() => scrollToY(y))
    .to(veil, { opacity: 0, duration: 0.5 }, '+=0.1');
}

function flyToStop(id: string) {
  const index = data.tour.indexOf(id);
  const trigger = triggers[index];
  if (!trigger) {
    // Not on the scroll tour (or no scroll motion): open it from the globe instead.
    goToPlace(id);
    return;
  }
  const length = trigger.end - trigger.start;
  const takeOff = trigger.start + length * 0.1;
  const landed = trigger.start + length * 0.96;
  const nearby = Math.abs(window.scrollY - landed) < length * 1.2;
  remember(landed);
  if (nearby) {
    scrollToY(landed, 2.2);
    return;
  }
  // Far away: cut to the start of this leg behind a short fade, then fly it.
  gsap
    .timeline()
    .to(veil, { opacity: 1, duration: 0.3, ease: 'power1.out' })
    .add(() => scrollToY(takeOff))
    .to(veil, { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, '+=0.1')
    .add(() => scrollToY(landed, 3), '-=0.3');
}

/* ---------- All destinations: pick on the globe, open as a photograph ---------- */
const allSection = $<HTMLElement>('.all')!;
const items = $$<HTMLButtonElement>('[data-pick]');
const dialog = $<HTMLDialogElement>('[data-place]')!;
const placeImage = $<HTMLImageElement>('[data-place-img]')!;
const placeInfo = $<HTMLElement>('.stop__info', dialog)!;
let opening: gsap.core.Timeline | undefined;

function setPick(index: number) {
  pick = index;
  items.forEach((item, i) => item.setAttribute('aria-current', String(i === index)));
  sync();
}

function fillPlace(stop: ClientStop) {
  placeImage.srcset = `/photos/${stop.id}-960.webp 960w, /photos/${stop.id}-1920.webp 1920w`;
  placeImage.sizes = '100vw';
  placeImage.src = `/photos/${stop.id}-1920.webp`;
  placeImage.alt = stop.photo;
  $('[data-place-city]', dialog)!.textContent = stop.name;
  $('[data-place-country]', dialog)!.textContent = stop.country;
  $('[data-place-km]', dialog)!.textContent = stop.km;
  $('[data-place-line]', dialog)!.textContent = stop.line;
}

/** Circle clip centred on the globe, so the photograph grows out of the picked place. */
function iris(radius: string) {
  const c = earth?.centre() ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  return `circle(${radius} at ${Math.round(c.x)}px ${Math.round(c.y)}px)`;
}

function openPlace(index: number) {
  const stop = data.stops[index];
  if (!stop || placeOpen) return;
  opening?.kill();
  setPick(index);
  fillPlace(stop);
  // Back closes the photograph.
  history.pushState({ y: window.scrollY, place: true }, '');
  if (still) {
    placeOpen = true;
    dialog.showModal();
    sync();
    return;
  }
  // The globe turns to the place and the camera drops toward it, then the photograph opens.
  opening = gsap
    .timeline()
    .to(place, { dive: 1, duration: 0.9, ease: 'power2.in', onUpdate: sync }, 0.35)
    .add(() => {
      lenis?.stop();
      dialog.showModal();
    }, 0.95)
    .fromTo(dialog, { clipPath: () => iris('0px') }, { clipPath: () => iris('150vmax'), duration: 0.9, ease: 'power2.inOut' }, 0.95)
    .fromTo(placeImage, { scale: 1.3 }, { scale: 1.06, duration: 1.4, ease: 'power2.out' }, 0.95)
    .fromTo(placeInfo, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.45)
    .add(() => {
      placeOpen = true;
      sync();
    });
}

function closePlace(immediate = false) {
  if (!dialog.open) return;
  opening?.kill();
  placeOpen = false;
  const done = () => {
    dialog.close();
    gsap.set(dialog, { clearProps: 'clipPath' });
    lenis?.start();
  };
  if (still || immediate) {
    place.dive = 0;
    done();
    sync();
    return;
  }
  sync();
  opening = gsap
    .timeline()
    .to(dialog, { clipPath: () => iris('0px'), duration: 0.55, ease: 'power2.inOut' })
    .add(done)
    .to(place, { dive: 0, duration: 0.8, ease: 'power2.out', onUpdate: sync }, 0.15);
}

/** From anywhere on the page: go to the globe section, then open the place. */
function goToPlace(id: string) {
  const index = data.stops.findIndex((s) => s.id === id);
  if (index < 0) return;
  const y = allSection.getBoundingClientRect().top + window.scrollY;
  if (Math.abs(y - window.scrollY) < 4) {
    openPlace(index);
    return;
  }
  remember(y);
  if (still) {
    scrollToY(y);
    openPlace(index);
    return;
  }
  gsap
    .timeline()
    .to(veil, { opacity: 1, duration: 0.3 })
    .add(() => {
      scrollToY(y);
      setPick(index);
    })
    .to(veil, { opacity: 0, duration: 0.5 }, '+=0.1')
    .add(() => openPlace(index), '-=0.1');
}

items.forEach((item, index) => {
  item.addEventListener('click', () => openPlace(index));
  // Looking at a name turns the globe to it before anything is chosen.
  const preview = () => !dialog.open && !opening?.isActive() && setPick(index);
  item.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && preview());
  item.addEventListener('focus', preview);
});

// The markers on the globe can be picked directly.
allSection.addEventListener('click', (event) => {
  if ((event.target as Element).closest('.all__inner')) return;
  const hit = earth?.nearest(event.clientX, event.clientY, 28) ?? -1;
  if (hit >= 0) openPlace(hit);
});
allSection.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || (event.target as Element).closest('.all__inner')) return;
  const hit = earth?.nearest(event.clientX, event.clientY, 28) ?? -1;
  allSection.style.cursor = hit >= 0 ? 'pointer' : '';
});

// Closing goes through the history entry that opening added, so Back and the button agree.
const leavePlace = () => (history.state?.place ? history.back() : closePlace());
$('[data-place-close]')!.addEventListener('click', leavePlace);
dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  leavePlace();
});

window.addEventListener('popstate', (event) => {
  if (dialog.open) {
    closePlace();
    return;
  }
  if (typeof event.state?.y === 'number') veilTo(event.state.y);
});

document.addEventListener('click', (event) => {
  const target = event.target as Element;
  const jump = target.closest<HTMLAnchorElement>('[data-jump]');
  if (jump) {
    event.preventDefault();
    flyToStop(jump.dataset.jump!);
    return;
  }
  const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link) return;
  const destination = document.getElementById(link.hash.slice(1));
  if (!destination) return;
  event.preventDefault();
  closePlace(true);
  const y = destination.getBoundingClientRect().top + window.scrollY;
  remember(y, link.hash);
  // Far sections are reached behind a fade instead of scrolling through every stop.
  veilTo(y);
  destination.setAttribute('tabindex', '-1');
  destination.focus({ preventScroll: true });
});

/* ---------- Trip matcher ---------- */
const form = $<HTMLFormElement>('[data-match]');
if (form) {
  const hint = $<HTMLElement>('[data-match-hint]')!;
  const answer = $<HTMLElement>('[data-match-answer]')!;
  const city = $<HTMLElement>('[data-match-city]')!;
  const why = $<HTMLElement>('[data-match-why]')!;
  const go = $<HTMLButtonElement>('[data-match-go]')!;
  let matched: ClientStop | undefined;

  form.addEventListener('change', () => {
    const choice = new FormData(form);
    const range = choice.get('range');
    const vibe = choice.get('vibe');
    const time = choice.get('time');
    if (!range || !vibe || !time) return;

    let bestScore = -1;
    for (const stop of data.stops) {
      const score = (stop.range === range ? 4 : 0) + (stop.vibes.includes(String(vibe)) ? 2 : 0) + (stop.time === time ? 1 : 0);
      if (score > bestScore) {
        bestScore = score;
        matched = stop;
      }
    }
    if (!matched) return;
    hint.hidden = true;
    answer.hidden = false;
    city.textContent = matched.name;
    why.textContent = `${matched.country}. ${matched.line}`;
    if (!still) gsap.fromTo(answer, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', overwrite: true });
  });

  go.addEventListener('click', () => matched && flyToStop(matched.id));
}

sync();
