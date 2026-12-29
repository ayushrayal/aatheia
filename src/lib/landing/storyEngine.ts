import { PEOPLE } from '../../data/landing/people';
import { STORY } from '../../data/landing/story';
import type { Who } from '../../data/landing/types';
import { ScrollTrigger, gsap } from '../motion';
import { find, findAll, isWide, move, pageTop, put } from './dom';
import { clamp, damp, ease, mix } from './math';

/*
 * The opening: both people change once, then the chosen person's half fills
 * the screen and the change replays step by step as the visitor scrolls. The
 * sample guide travels along and turns its own pages.
 *
 * React renders the markup (StorySection.tsx). This moves it, and only ever
 * touches transform, opacity and visibility while scrolling.
 */

/** Scroll distances, in units of the section: hero → full screen, then one per step. */
const HERO_LEG = 1;
const STEP_LEG = 0.66;
const TOTAL = HERO_LEG + STEP_LEG * 6 + 0.1;

interface Layer {
  box: HTMLElement;
  wall: HTMLElement;
  /** The photo, or its canvas once the edges have been faded into it. */
  picture: HTMLElement;
  image: HTMLImageElement;
  canvas: HTMLCanvasElement;
  feather: number;
  baking: boolean;
  revealing: boolean;
}

interface PersonView {
  panel: HTMLElement;
  hold: HTMLElement;
  body: HTMLElement;
  layers: Layer[];
  ratio: number;
  centre: number;
  /** Body width in px at the current size. */
  width: number;
  /** How far each layer has been revealed by the intro. */
  intro: number[];
}

interface Metrics {
  top: number;
  unit: number;
  W: number;
  H: number;
  wide: boolean;
  low: number;
  bodyHeight: number;
  heroHeight: number;
  cardWidth: number;
  cardHeight: number;
  cardStep: { x: number; y: number };
  cardHero: { x: number; y: number; scale: number };
}

export interface StoryEngine {
  /** Call after React has rendered the story for `who`. */
  setWho: (who: Who) => void;
  goToStep: (index: number) => void;
  replay: () => void;
  /** Resolves when both first photos are ready to show. */
  firstPhotosReady: () => Promise<unknown>;
  /** Measure, draw the first frame and start fading the photo edges. */
  begin: () => void;
  destroy: () => void;
}

export function createStoryEngine(
  root: HTMLElement,
  { calm, scrollTo }: { calm: boolean; scrollTo: (y: number) => void }
): StoryEngine {
  const stage = find(root, '.stage');
  const hero = {
    copy: find(root, '.hero-copy'),
    actions: find(root, '.act'),
    foot: find(root, '.hfoot'),
    shadeTop: find(root, '.shade.a'),
    shadeSide: find(root, '.shade.b'),
    sheet: find(root, '.sheet'),
    steps: find(root, '.steps'),
  };
  const card = find(root, '.card');
  const captions = find(root, '.cap');
  const wire = find(root, '.wire');
  const [wireA, wireB, wireDot] = findAll(wire, 'i, b');
  const film = find<HTMLVideoElement>(root, 'video');

  const view = (who: Who): PersonView => {
    const panel = find(root, `.panel[data-person="${who}"]`);
    const person = PEOPLE[who];
    const walls = findAll(panel, '.w');
    return {
      panel,
      hold: find(panel, '.hold'),
      body: find(panel, '.body'),
      ratio: person.ratio,
      centre: person.centre,
      width: 0,
      intro: person.stages.map((_, i) => (i ? 0 : 1)),
      layers: findAll(panel, '.lay').map((box, i) => {
        const image = find<HTMLImageElement>(box, 'img');
        const canvas = find<HTMLCanvasElement>(box, 'canvas');
        const baked = !canvas.hidden;
        return {
          box,
          image,
          canvas,
          wall: walls[i],
          picture: baked ? canvas : image,
          feather: person.stages[i].feather,
          baking: baked,
          revealing: false,
        };
      }),
    };
  };
  const people: Record<Who, PersonView> = { him: view('him'), her: view('her') };

  let who: Who = 'him';
  let pages: HTMLElement[] = [];
  let stepButtons: HTMLElement[] = [];
  let says: HTMLElement[] = [];
  let caps: HTMLElement[] = [];
  let M: Metrics | null = null;
  /** The guide card slides in from below: 0 → 1. */
  const enter = { v: 1 };
  let position = 0;
  let shownStep = -2;
  let begun = false;
  let alive = true;
  let intro: gsap.core.Timeline | null = null;

  /* ---------------------------- photo layers ---------------------------- */

  /** Reveal each layer from the head down. Only transforms move, so nothing is redrawn while scrolling. */
  function paint(p: PersonView, reveal: number[]) {
    let topmost = 0;
    reveal.forEach((v, i) => {
      if (v >= 1) topmost = i;
    });
    reveal.forEach((v, i) => {
      const layer = p.layers[i];
      const on = v > 0 && i >= topmost;
      const moving = v > 0 && v < 1;
      const y = moving ? (v - 1) * (1 + layer.feather) * 100 : 0;
      put(layer.box, 'visibility', on ? 'visible' : 'hidden');
      put(layer.wall, 'visibility', on ? 'visible' : 'hidden');
      put(layer.wall, 'opacity', i ? Math.round(v * 500) / 500 : 1);
      if (layer.revealing !== moving) {
        layer.revealing = moving;
        layer.box.classList.toggle('mv', moving);
      }
      if (on) {
        put(layer.box, 'transform', moving ? `translate3d(0,${y / (1 + layer.feather)}%,0)` : 'none');
        put(layer.picture, 'transform', moving ? `translate3d(0,${-y}%,0)` : 'none');
      }
    });
  }

  /** Fade a photo's edges once, into a canvas, instead of masking it on every frame. */
  async function bakeLayer(layer: Layer) {
    if (layer.baking) return;
    layer.baking = true;
    try {
      const { image, canvas } = layer;
      await image.decode();
      const w = image.naturalWidth;
      const h = image.naturalHeight;
      const draft = Object.assign(document.createElement('canvas'), { width: w, height: h });
      const g = draft.getContext('2d');
      if (!g) return;
      g.drawImage(image, 0, 0);
      g.globalCompositeOperation = 'destination-in';
      const fade = (x: number, y: number, stops: Array<[number, number]>) => {
        const gradient = g.createLinearGradient(0, 0, x, y);
        stops.forEach(([at, alpha]) => gradient.addColorStop(at, `rgba(0,0,0,${alpha})`));
        g.fillStyle = gradient;
        g.fillRect(0, 0, w, h);
      };
      fade(w, 0, [
        [0, 0],
        [0.09, 1],
        [0.91, 1],
        [1, 0],
      ]);
      fade(0, h, [
        [0, 0],
        [0.022, 1],
        [1, 1],
      ]);
      const bitmap = await createImageBitmap(draft);
      draft.width = 0;
      if (!alive) {
        layer.baking = false;
        return;
      }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('bitmaprenderer')?.transferFromImageBitmap(bitmap);
      put(canvas, 'transform', image.style.transform || 'none');
      canvas.hidden = false;
      image.style.display = 'none';
      layer.picture = canvas;
    } catch {
      layer.baking = false; // the CSS mask keeps doing the job
    }
  }

  const bake = (person: Who, only?: number[]) =>
    people[person].layers.forEach((layer, i) => {
      if (!only || only.includes(i)) void bakeLayer(layer);
    });

  /* ------------------------------- layout ------------------------------- */

  function measure() {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const wide = isWide();
    const pad = parseFloat(getComputedStyle(hero.foot).left);
    const heroTop = wide
      ? Math.min(340, Math.max(270, W * 0.17 + 60))
      : hero.actions.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 14;
    const low = wide ? 0 : 300;
    const cardWidth = wide ? Math.min(290, Math.max(210, W * 0.185), H * 0.35) : 94;
    const cardHeight = cardWidth * 1.4138;
    const captionSpace = Math.min(190, Math.max(112, H * 0.17));
    const cardStep = {
      x: W - pad - cardWidth,
      y: wide ? H - captionSpace - 118 - cardHeight : H - low - 30,
    };
    M = {
      top: pageTop(root),
      unit: (root.offsetHeight - H) / TOTAL,
      W,
      H,
      wide,
      low,
      bodyHeight: wide ? H * 0.89 : H - low - 62,
      heroHeight: Math.max(H - heroTop, 220),
      cardWidth,
      cardHeight,
      cardStep,
      cardHero: {
        scale: wide ? 0.82 : 1,
        x: W / 2 - cardWidth * (wide ? 0.41 : 0.5),
        y: H - cardHeight * (wide ? 0.82 : 1) - (wide ? 34 : 26),
      },
    };
    card.style.width = `${cardWidth}px`;
    card.style.height = `${cardHeight}px`;
    captions.style.width = `${cardWidth}px`;
    captions.style.top = `${cardStep.y + cardHeight + 16}px`;
    for (const p of Object.values(people)) {
      p.body.style.height = `${M.bodyHeight}px`;
      p.width = M.bodyHeight * p.ratio;
    }
  }

  function render() {
    if (!M) return;
    const m = M;
    const story = STORY[who];
    const y = position;
    /** Hero → full screen. */
    const e = ease(clamp(y / HERO_LEG));
    /** Progress through the steps, 0–6. */
    const t = (y - HERO_LEG) / STEP_LEG;
    const step = y < HERO_LEG * 0.86 ? -1 : clamp(Math.floor(t), 0, 5);
    const stageX = m.W * (m.wide ? 0.545 : 0.5);

    for (const key of ['him', 'her'] as const) {
      const p = people[key];
      const mine = key === who;
      const left = key === 'him';
      put(p.panel, 'visibility', !mine && e >= 1 ? 'hidden' : 'visible');
      if (!mine && e >= 1) continue;
      const heroX = left ? m.W * 0.25 : m.W * 0.75;
      const x = mine ? mix(heroX, stageX, e) : mix(heroX, left ? -m.W * 0.02 : m.W * 1.02, e);
      const scale = mix(m.heroHeight / m.bodyHeight, 1, mine ? e : e * 0.5);
      put(
        p.body,
        'transform',
        `${move(x - p.centre * p.width * scale, -(mine ? m.low * e : 0))} scale(${scale.toFixed(5)})`
      );
      const cut = m.W * (mine ? 0.5 - 0.5 * e : 0.5) * (left ? -1 : 1);
      put(p.panel, 'transform', move(cut, 0));
      put(p.hold, 'transform', move(-cut, 0));

      const back = 1 - ease(clamp((e - 0.3) / 0.5)); // the chosen one goes back to the start
      const reveal = p.layers.map((_, i) => {
        if (!i) return 1;
        const seen = p.intro[i];
        if (!mine || y < 0.02) return mine ? seen : Math.max(seen, y > 0.02 ? 1 : 0);
        if (calm) return t >= i || back > 0.5 ? 1 : 0;
        if (t > 0.7) return ease(clamp((t - (i - 0.3)) / 0.6));
        return t > 0 ? 0 : back;
      });
      paint(p, reveal);
    }

    put(hero.copy, 'opacity', 1 - clamp(e / 0.4));
    put(hero.copy, 'visibility', e > 0.4 ? 'hidden' : 'visible');
    put(hero.copy, 'transform', move(0, -90 * e));
    put(hero.foot, 'opacity', 1 - clamp(e / 0.2));
    put(hero.foot, 'visibility', e > 0.2 ? 'hidden' : 'visible');
    put(hero.shadeTop, 'opacity', 1 - e * 0.82);
    put(hero.shadeSide, 'opacity', e);
    put(hero.sheet, 'transform', `translate3d(0,${100 - 100 * clamp((e - 0.1) / 0.8)}%,0)`);

    // The guide travels with the visitor and turns its own pages.
    const from = m.cardHero;
    const to = m.cardStep;
    const gone = clamp((t - 4.9) / 0.3);
    const cardY = mix(from.y, to.y, e) + (1 - enter.v) * m.cardHeight * 1.2 - Math.sin(e * Math.PI) * 40;
    put(
      card,
      'transform',
      `${move(mix(from.x, to.x, e), cardY)} scale(${mix(from.scale, 1, e).toFixed(4)}) rotate(${mix(-5, 0, e).toFixed(3)}deg)`
    );
    put(card, 'opacity', 1 - gone);
    put(card, 'visibility', gone === 1 ? 'hidden' : 'visible');
    pages.forEach((page, i) => {
      const f = i === 4 ? 0 : clamp((t - (i + 0.7)) / 0.6);
      put(page, 'transform', f ? `rotateY(${(-118 * ease(f)).toFixed(2)}deg)` : 'none');
      put(page, 'opacity', 1 - clamp((f - 0.58) / 0.38));
      put(page, 'visibility', f >= 0.99 || i > t + 1.6 ? 'hidden' : 'visible');
    });

    drawWire(m, story.spots, t, stageX);

    stepButtons.forEach((button, i) => {
      const f = clamp(t - i).toFixed(4);
      if (button.dataset.fill !== f) {
        button.dataset.fill = f;
        button.style.setProperty('--f', f);
      }
    });
    put(hero.steps, 'opacity', clamp((e - 0.75) / 0.2));
    put(hero.steps, 'visibility', e < 0.7 ? 'hidden' : 'visible');

    if (step !== shownStep) {
      shownStep = step;
      [says, caps].forEach((list) => list.forEach((el, i) => el.classList.toggle('on', i === step)));
      stepButtons.forEach((button, i) => button.setAttribute('aria-current', String(i === step)));
    }
  }

  /** The line from the person to the page: it stays attached and glides from hair to beard to glasses to clothes. */
  function drawWire(m: Metrics, spots: Array<[number, number]>, t: number, stageX: number) {
    const k = clamp(Math.floor(t + 0.3), 1, 4);
    const q = ease(clamp((t - (k - 0.3)) / 0.6));
    const a = spots[Math.max(1, k - 1)];
    const b = spots[k];
    const shown = ease(clamp((t - 1.02) / 0.34)) * (1 - ease(clamp((t - 4.66) / 0.24)));
    if (shown <= 0.002) {
      put(wire, 'visibility', 'hidden');
      return;
    }
    const p = people[who];
    const spotX = mix(a[0], b[0], q);
    const spotY = mix(a[1], b[1], q);
    const x1 = stageX + (spotX - p.centre) * p.width;
    const y1 = m.H - m.low - m.bodyHeight * (1 - spotY);
    const x2 = m.wide ? m.cardStep.x - 14 : m.cardStep.x + m.cardWidth - 20;
    const y3 = m.wide ? m.cardStep.y + m.cardHeight * 0.3 : m.cardStep.y - 7;
    const y2 = m.wide ? y3 : Math.min(y3 - 16, y1 + (x2 - x1) * 0.42);
    const lengthA = Math.hypot(x2 - x1, y2 - y1);
    const lengthB = m.wide ? 0 : y3 - y2;
    const run = shown * (lengthA + lengthB);
    const drawnA = Math.min(run, lengthA);
    const drawnB = Math.max(0, run - lengthA);
    put(wire, 'visibility', 'visible');
    put(wireDot, 'transform', `${move(x1, y1)} scale(${Math.min(1, shown * 4).toFixed(3)})`);
    put(
      wireA,
      'transform',
      `${move(x1, y1)} rotate(${Math.atan2(y2 - y1, x2 - x1).toFixed(5)}rad) scaleX(${(drawnA / 100).toFixed(4)})`
    );
    put(wireB, 'transform', `${move(x2, y2)} rotate(90deg) scaleX(${(drawnB / 100).toFixed(4)})`);
  }

  /* -------------------------------- intro ------------------------------- */

  /** Both people change once, quickly. */
  function replay() {
    intro?.kill();
    const { him, her } = people;
    him.intro = him.intro.map((_, i) => (i ? 0 : 1));
    her.intro = her.intro.map((_, i) => (i ? 0 : 1));
    film.style.opacity = '0';
    const finish = () => {
      him.intro.fill(1);
      her.intro.fill(1);
      film.style.opacity = '0';
      enter.v = 1;
      render();
    };
    if (calm) {
      finish();
      return;
    }
    const tl = gsap.timeline({ onUpdate: render, onComplete: finish });
    intro = tl;
    tl.to(enter, { v: 1, duration: 1.1, ease: 'power3.out' }, 0.1);
    [1, 2, 3, 4].forEach((layer, k) =>
      tl.to(him.intro, { [layer]: 1, duration: 0.7, ease: 'none' }, 1 + k * 0.62)
    );
    tl.to(him.intro, { 5: 1, duration: 0.3 }, 3.6);
    tl.add(() => {
      film.currentTime = 0;
      film
        .play()
        .then(() => {
          if (tl.isActive()) film.style.opacity = '1';
        })
        .catch(() => undefined); // autoplay refused: the photos still change
    }, 1.2);
    tl.set(her.intro, { 4: 1 }, 2.8).set(film, { opacity: 0 }, 4.1);
  }

  /* -------------------------------- wiring ------------------------------ */

  const wanted = () => (M ? clamp((window.scrollY - M.top) / M.unit, 0, TOTAL) : 0);
  const followTime = window.matchMedia('(pointer:coarse)').matches ? 85 : 60;

  /** One gentle follow on top of the page's own scroll, tuned apart for wheel and finger. */
  const tick = (_time: number, delta: number) => {
    if (!M) return;
    const target = wanted();
    if (target === position) return;
    position = calm ? target : damp(position, target, Math.min(delta, 50), followTime);
    render();
  };
  const onRefresh = () => {
    measure();
    position = wanted();
    render();
  };
  gsap.ticker.add(tick);
  ScrollTrigger.addEventListener('refresh', onRefresh);

  return {
    setWho(next) {
      who = next;
      shownStep = -2;
      pages = findAll(card, '.pg');
      stepButtons = findAll(hero.steps, 'button');
      says = findAll(root, '.say > div');
      caps = findAll(captions, ':scope > div');
      pages.forEach((page) => void find<HTMLImageElement>(page, 'img').decode().catch(() => undefined));
      put(people[who].panel, 'zIndex', 1);
      put(people[who === 'him' ? 'her' : 'him'].panel, 'zIndex', 0);
      if (begun) bake(who);
      measure();
      render();
    },
    goToStep(index) {
      if (M) scrollTo(M.top + (HERO_LEG + (index + 0.5) * STEP_LEG) * M.unit);
    },
    replay,
    firstPhotosReady: () =>
      Promise.all(
        [people.him, people.her].map((p) => p.layers[0].image.decode().catch(() => undefined))
      ),
    begin() {
      measure();
      enter.v = calm ? 1 : 0;
      render();
      begun = true;
      bake('him');
      bake('her', who === 'her' ? undefined : [0, 4]);
    },
    destroy() {
      alive = false;
      intro?.kill();
      film.pause();
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('refresh', onRefresh);
    },
  };
}
