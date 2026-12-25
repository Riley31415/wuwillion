// The 4★ to 6★ reveal after the convene's white-out (6★ unused while Rarity tops out at 5★), rebuilt from the game's
// textures and the reference video (assets/convene, tools/convene_assets.py): the gold line, drawn with the stars'
// tacet mark, draws out, flares, bursts, and the stars land on it.
// Sizes are in the video's 1280x720 pixels, times in seconds from its cut to black.

import { viewport } from "../viewport.js";

/** the fewest stars a hit needs for a reveal */
export const REVEAL_STARS = 4;
const PARTS = ["wave4", "wave", "wave6", "sparkle", "flare", "glow", "halo", "wisp"] as const;
type Textures = Record<(typeof PARTS)[number], HTMLImageElement>;

const BURST = 1.33;
/** [real, video] seconds the build-up passes through: the line draws, the held line is cut short, the centre
 *  gathers; from the last on it plays at the video's own pace */
const PACE: [number, number][] = [[0, 0], [0.32, 0.55], [0.44, 1.18], [0.52, BURST]];
const LAND = 1.67;
/** the stars spreading out from the centre once landed, and their flaring one by one from the middle out, from
 *  just before that ends, each FLARE_STEP after the last and lasting FLARE_LEN */
const SPREAD = 0.28;
const FLARE = LAND + SPREAD - 0.03;
const FLARE_STEP = 0.1;
const FLARE_LEN = 0.2;
/** after the last star's flare, the hold before the line draws in and goes out, and that going out */
const HOLD = 0.15;
const OUT = 0.28;
/** each tier's pace overall, times the real pace: a 4★ quicker, a 6★ slower */
const TIER_PACE: Record<number, number> = { 4: 1.4, 5: 1, 6: 0.8 };
/** the line's texture size, and the gap between stars */
const LINE_W = 800;
const LINE_H = 250;
const STAR_GAP = 67;
/** the least of the video's width a narrow screen shows: the line and a little either side */
const FIT_W = 880;

const clamp = (x: number): number => Math.min(1, Math.max(0, x));
/** 0 before `a`, 1 after `b`, straight between */
const ramp = (t: number, a: number, b: number): number => clamp((t - a) / (b - a));
const easeOut = (x: number): number => 1 - (1 - x) ** 3;
const easeIn = (x: number): number => x ** 3;
const TAU = 2 * Math.PI;
/** moments that between them draw all a reveal does: the line opening, the centre gathering, the burst, the stars */
const WARM = [0.2, 1.3, BURST + 0.05, BURST + 0.2, LAND + 0.06, LAND + 0.1, FLARE + 0.1];

const loaded = new Map<string, Promise<HTMLImageElement>>();

function image(name: string): Promise<HTMLImageElement> {
  let p = loaded.get(name);
  if (!p) {
    const img = new Image();
    img.src = `./assets/convene/${name}.webp`;
    p = img.decode().then(() => img);
    loaded.set(name, p);
  }
  return p;
}

async function textures(): Promise<Textures> {
  const images = await Promise.all(PARTS.map(image));
  return Object.fromEntries(PARTS.map((p, i) => [p, images[i]])) as Textures;
}

/** Fetch and decode the textures now and draw a reveal's moments off screen, so the first one neither waits on them
 *  nor stalls as the GPU first meets each kind of drawing in it. */
export async function preloadConvene(): Promise<void> {
  const canvas = document.createElement("canvas");
  const paint = painter(canvas, 5, await textures());
  for (const t of WARM) {
    paint(t);
    // a canvas never shown is not drawn till it is read
    (await createImageBitmap(canvas)).close();
  }
}

interface Mote {
  x: number;
  y: number;
  size: number;
  rise: number;
  phase: number;
}

/** Each star's moment, left to right, in the video's seconds: an odd count's middle star shows as it lands, the
 *  rest flare one by one from the middle out, the left of each pair first. */
function moments(stars: number): number[] {
  const mid = (stars - 1) / 2;
  const order = Array.from({ length: stars }, (_, i) => i)
    .filter((i) => i !== mid)
    .sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid) || a - b);
  return Array.from({ length: stars }, (_, i) => (i === mid ? LAND : FLARE + order.indexOf(i) * FLARE_STEP));
}

// the end comes a hold after the last star has flared; each tier plays at its own pace throughout
function timing(stars: number): { outAt: number; end: number; pace: number } {
  const outAt = Math.max(...moments(stars)) + FLARE_LEN + HOLD;
  return { outAt, end: outAt + OUT, pace: TIER_PACE[Math.min(6, Math.max(4, stars))]! };
}

/** The real seconds from the start of a reveal with `stars` stars to `v` seconds into the video. */
function realAt(v: number, stars: number): number {
  // PACE maps real seconds to the video's; past its last point the two run together
  const next = PACE.findIndex(([, at]) => at > v);
  const [r0, v0] = PACE[next < 0 ? PACE.length - 1 : next - 1]!;
  const [r1, v1] = next < 0 ? [r0 + 1, v0 + 1] : PACE[next]!;
  return (r0 + ((v - v0) * (r1 - r0)) / (v1 - v0)) / timing(stars).pace;
}

/** The real seconds the reveal with `stars` stars plays, up to its fading back to the page. */
export function conveneSeconds(stars: number): number {
  return realAt(timing(stars).end, stars);
}

/** The real seconds from the reveal's start to its burst, where the sound's boom goes. */
export function conveneBurst(stars: number): number {
  return realAt(BURST, stars);
}

/** Play the reveal full screen with `stars` stars landing on the line; resolves as it fades back to the page, with
 *  whether a click skipped to the end. Its light is screened onto the page, darkened by half under it. */
export async function playConvene(stars: number): Promise<boolean> {
  const tex = await textures();
  const dim = document.createElement("div");
  dim.className = "convene-dim";
  const canvas = document.createElement("canvas");
  // a 6★ plays the same in a redder gold, a 4★ in purple (style.css)
  canvas.className = stars >= 6 ? "convene six" : stars <= 4 ? "convene four" : "convene";
  document.body.append(dim, canvas);
  const { end, pace } = timing(stars);
  const paint = painter(canvas, stars, tex);

  return new Promise((done) => {
    let start = 0;
    let skip = false;
    canvas.addEventListener("click", () => {
      skip = true;
    });
    const tick = (now: number): void => {
      if (!start) start = now;
      const real = skip ? Infinity : ((now - start) / 1000) * pace;
      const next = PACE.findIndex(([r]) => r > real);
      const [r0, v0] = PACE[next < 0 ? PACE.length - 1 : next - 1]!;
      const [r1, v1] = next < 0 ? [r0 + 1, v0 + 1] : PACE[next]!;
      const t = Math.min(end, v0 + ((real - r0) * (v1 - v0)) / (r1 - r0));
      paint(t);
      if (t < end) {
        requestAnimationFrame(tick);
        return;
      }
      canvas.classList.add("out");
      dim.classList.add("out");
      done(skip);
      setTimeout(() => {
        canvas.remove();
        dim.remove();
      }, 600);
    };
    requestAnimationFrame(tick);
  });
}

/** Draws the reveal with `stars` stars on `canvas`, as big as the window, at `t` seconds into the video. */
function painter(canvas: HTMLCanvasElement, stars: number, tex: Textures): (t: number) => void {
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(devicePixelRatio, 1.5);
  const motes: Mote[] = Array.from({ length: 40 }, () => ({
    x: (Math.random() - 0.5) * 900, y: (Math.random() - 0.5) * 600, size: 8 + Math.random() * 10,
    rise: 15 + Math.random() * 35, phase: Math.random() * TAU,
  }));
  let scale = dpr;
  const { outAt, end } = timing(stars);
  // the line drawn with the stars' own tacet mark
  const line = stars >= 6 ? tex.wave6 : stars <= 4 ? tex.wave4 : tex.wave;
  const shows = moments(stars);

  // an image centred on (x, y), added onto what is there
  const sprite = (img: HTMLImageElement, x: number, y: number, w: number, h: number, alpha: number, angle = 0) => {
    if (alpha <= 0 || w <= 0 || h <= 0) return;
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.setTransform(scale, 0, 0, scale, x * scale, y * scale);
    if (angle) ctx.rotate(angle);
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  };
  const ring = (x: number, y: number, r: number, width: number, alpha: number, dash?: number[]): void => {
    if (alpha <= 0) return;
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.lineWidth = width;
    ctx.setLineDash(dash ?? []);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  };

  const draw = (t: number, w: number, h: number): void => {
    const u = Math.min(w / FIT_W, h / 720);
    const cx = w / 2;
    const cy = h / 2;
    // the end: the line and its stars drawing in to the centre and going out
    const out = easeIn(ramp(t, outAt, end));
    const shrink = 1 - 0.55 * out;
    const fade = 1 - out;
    const b = t - BURST;

    // a smoke wisp curling up behind the centre, motes drifting up; no light over the whole screen
    const wisp = ramp(t, 0.4, 1.1) * fade * 0.55;
    sprite(tex.wisp, cx + 60 * u, cy - (150 + 20 * t) * u, 110 * u, 300 * u, wisp, 0.15 * Math.sin(t * 1.3));
    for (const m of motes) {
      const twinkle = 0.5 + 0.5 * Math.sin(t * 4 + m.phase);
      const size = m.size * u;
      sprite(tex.glow, cx + m.x * u, cy + (m.y - m.rise * t) * u, size, size, ramp(t, 0.35, 0.9) * fade * twinkle);
    }

    // the line opening out from the centre, its spikes rising as it widens
    const open = easeOut(ramp(t, 0.03, 0.25));
    const rise = 0.1 + 0.9 * easeOut(ramp(t, 0.12, 0.55));
    if (open > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - (LINE_W * u * open) / 2, 0, LINE_W * u * open, h);
      ctx.clip();
      const alpha = (0.4 + 0.6 * ramp(t, 0.03, 0.4)) * fade;
      sprite(line, cx, cy, LINE_W * u * shrink, LINE_H * u * rise * shrink, alpha);
      ctx.restore();
    }

    // the centre gathering into a star, then a streak right across the screen
    const charge = easeIn(ramp(t, 1.18, BURST));
    const centre = b < 0 ? (20 + 60 * charge) * u : (130 - 40 * ramp(b, 0, LAND - BURST)) * u;
    const lit = ramp(t, 1.18, 1.22) * (1 - ramp(t, LAND, LAND + 0.08));
    sprite(tex.sparkle, cx, cy, centre, centre, lit * 1.5);
    sprite(tex.glow, cx, cy, centre * 2, centre * 2, lit * 0.5);
    const streak = ramp(t, 1.25, BURST) * (1 - easeOut(ramp(b, 0, 0.35)));
    sprite(tex.glow, cx, cy, w * 1.6, 10 * u, streak * 1.6);

    // the burst: a white sphere in a dotted ring, a wobbling comb of bars, a faint rainbow, a ring racing out (5★+)
    if (b >= 0) {
      const decay = 1 - easeOut(ramp(b, 0, 0.7));
      const grow = easeOut(ramp(b, 0, 0.4));
      const r = (150 + 60 * grow) * u;
      const sphere = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      sphere.addColorStop(0, "rgba(255,255,255,1)");
      sphere.addColorStop(0.5, "rgba(255,250,240,0.85)");
      sphere.addColorStop(1, "rgba(255,245,230,0)");
      ctx.globalAlpha = 1 - easeOut(ramp(b, 0.1, 0.45));
      ctx.fillStyle = sphere;
      ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      sprite(tex.glow, cx, cy, r * 4, r * 4, decay * 0.9);
      sprite(tex.flare, cx, cy, 560 * u, 560 * u, decay * 0.25, b * 0.4);
      ctx.strokeStyle = "rgb(255,246,230)";
      ring(cx, cy, (220 + 15 * grow) * u, 2 * u, (1 - ramp(b, 0.1, 0.3)) * 0.9);
      ring(cx, cy, (190 + 50 * grow) * u, 4 * u, decay, [2 * u, 3.5 * u]);
      const bars = 300;
      ctx.globalAlpha = ramp(b, 0.03, 0.1) * decay * 0.9;
      ctx.lineWidth = 2 * u;
      ctx.beginPath();
      for (let i = 0; i < bars; i++) {
        const a = (i / bars) * TAU;
        const r0 = (230 + 50 * grow) * u * (1 + 0.06 * Math.sin(3 * a + 1.3) + 0.03 * Math.sin(5 * a - b * 4));
        const level = Math.abs(0.6 * Math.sin(a * 7 + b * 6) + 0.4 * Math.sin(a * 23 - b * 9));
        const len = (30 + 50 * level) * u;
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len));
      }
      ctx.stroke();
      const halo = (1000 + 200 * grow) * u;
      const rainbow = ramp(b, 0.05, 0.2) * decay * 0.25;
      sprite(tex.halo, cx, cy, halo, halo, rainbow);
      sprite(tex.halo, cx, cy, halo, halo, rainbow, Math.PI);
      if (stars > 4) ring(cx, cy, (200 + 600 * easeOut(ramp(b, 0, 0.7))) * u, 2.5 * u, 1 - ramp(b, 0.25, 0.75));
    }

    // the stars spreading out from the centre, then flaring one by one from the middle outward
    const spread = easeOut(ramp(t, LAND, LAND + SPREAD));
    for (let i = 0; i < stars; i++) {
      if (t < LAND) break;
      const from = shows[i]!;
      const flare = from > LAND ? Math.sin(Math.PI * ramp(t, from, from + FLARE_LEN)) : 0;
      const x = cx + (i - (stars - 1) / 2) * STAR_GAP * u * spread * shrink;
      const size = 92 * u * (1 + 0.4 * flare) * (0.95 + 0.05 * Math.sin(t * 9 + i * 1.7)) * shrink;
      const alpha = ramp(t, LAND, LAND + 0.05) * fade;
      sprite(tex.glow, x, cy, size * 1.2, size * 1.2, alpha * (0.15 + 0.35 * flare));
      sprite(tex.sparkle, x, cy, size, size, alpha * (1 + 0.4 * flare));
    }
  };

  return (t) => {
    if (canvas.width !== Math.round(viewport.width * dpr) || canvas.height !== Math.round(viewport.height * dpr)) {
      canvas.width = Math.round(viewport.width * dpr);
      canvas.height = Math.round(viewport.height * dpr);
    }
    scale = canvas.width / viewport.width;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, viewport.width, viewport.height);
    ctx.globalCompositeOperation = "lighter";
    draw(t, viewport.width, viewport.height);
  };
}
