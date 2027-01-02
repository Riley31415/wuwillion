// The New Year's event: fireworks over the sea, let off as the peeb surfaces after a dive. The textures
// (assets/new-year, by tools/firework_assets.py) and colours are of the firework in Jinhsi's Peach Blossom outfit's
// forte Basic Attack 4 (NS_Fx_Jinxi_R1s_04_Firework), the colours deepened; how they move is ours. Their sparks fall as
// the snow off the title does (crumble.ts), into the water. All of it comes from the time alone, so nothing is stepped.
// Times are in seconds, lengths in units of the sky.
import { fallen, flung } from "./crumble.js";
import { firework, preloadFireworks } from "./sound.js";

/** none, nor anything fetched for them, when motion is reduced */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
/** the sky from its top to the water, in the lengths the snow's falling is given in */
const UNITS = 7;
/** when each shell goes up, the last three together, how long it rises, and how long till its last spark is out */
const LAUNCHES = [0, .45, .8, 1.3, 1.65, 2.3, 2.4, 2.5];
const RISE = .8;
const LIFE = 3;
/** how long the flash and the specks round it last */
const FLASH = .55;
const SPECKS = 1.1;
/** how long a streak is: what its spark has come in so long, within so many units */
const EXPOSED = .2;
const STREAK: [number, number] = [.3, 1.7];
/** the px between the points the water's edge is followed through */
const WATER_STEP = 24;
/** the outfit's colours as its sparks go from burst to out, deepened, as they are added as light */
const CREAM = [255, 206, 128];
const PEACH = [255, 132, 84];
const VIOLET = [150, 84, 255];
const PINK = [255, 62, 112];
/** each kind of shell: its ball's colours, then its core's */
const KINDS = [[[CREAM, VIOLET, PINK], [CREAM, PEACH, PINK]], [[CREAM, PEACH, PINK], [VIOLET, VIOLET, PINK]],
  [[VIOLET, PINK, PEACH], [CREAM, CREAM, PEACH]]];
/** how many steps of colour a spark goes through */
const SHADES = 8;

interface Spark {
  /** its way out: how far it would get with no fall, right and down */
  x: number; y: number;
  /** the speed drag holds its fall to: the slower, the sooner it is stopped too */
  fall: number;
  life: number; width: number; sway: number; phase: number;
}
interface Shell {
  /** when it goes up, where it bursts, in px, and how wide its ball opens, in units */
  at: number; x: number; y: number; size: number;
  turn: number; kind: number; heard: boolean;
  /** its ball, its core, and the powder glittering after them */
  sparks: Spark[][]; powder: Spark[];
}

const between = (a: number, b: number, random = Math.random): number => a + random() * (b - a);

/** `count` sparks thrown to all sides, the farthest `reach` units, `hollow` of the ball's middle left empty */
function ball(count: number, reach: number, hollow: number, fall: [number, number], life: [number, number],
  random: () => number): Spark[] {
  const from = (a: number, b: number): number => between(a, b, random);
  return Array.from({ length: count }, () => {
    // a way out in space, seen from the side
    const [turn, up] = [from(0, Math.PI * 2), from(-1, 1)];
    const far = reach * from(hollow, 1);
    return { x: Math.cos(turn) * Math.sqrt(1 - up * up) * far, y: up * far, fall: from(...fall),
      life: from(...life), width: from(.7, 1.15), sway: from(.02, .07), phase: from(0, 7) };
  });
}

/** a shell bursting `across` (0 to 1) the sky */
export function shellAt(at: number, across: number, width: number, sky: number, random = Math.random): Shell {
  const size = between(2.5, 3.4, random);
  return {
    at, x: width * (.08 + .84 * across), y: sky * between(.24, .5, random), size, turn: between(0, 7, random),
    kind: Math.floor(random() * KINDS.length), heard: false,
    sparks: [ball(96, size, .86, [2.6, 3.7], [1.6, 2.6], random),
      ball(36, size * .6, .5, [2.2, 3], [1, 1.7], random)],
    powder: ball(80, size * 1.05, .3, [1.1, 2.2], [1.6, LIFE], random),
  };
}

const NAMES = ["flare", "streak", "specks"] as const;
type Art = Record<(typeof NAMES)[number], HTMLImageElement> & {
  /** the streak in each kind's colours, ball then core, in SHADES steps */
  streaks: HTMLCanvasElement[][][];
};
let art: Promise<Art> | undefined;
export async function loadArt(): Promise<Art> {
  const images = await Promise.all(NAMES.map(async (name) => {
    const img = new Image();
    img.src = `./assets/new-year/${name}.webp`;
    await img.decode();
    return [name, img] as const;
  }));
  const pictures = Object.fromEntries(images) as Record<(typeof NAMES)[number], HTMLImageElement>;
  const tinted = (color: number[]): HTMLCanvasElement => {
    const canvas = document.createElement("canvas");
    [canvas.width, canvas.height] = [pictures.streak.width, pictures.streak.height];
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(pictures.streak, 0, 0);
    // coloured, its head still white hot
    ctx.globalCompositeOperation = "source-atop";
    const hot = ctx.createRadialGradient(64, 60, 0, 64, 60, 16);
    hot.addColorStop(0, "#fff");
    hot.addColorStop(1, `rgb(${color.join(" ")})`);
    ctx.fillStyle = hot;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
  };
  return { ...pictures, streaks: KINDS.map((parts) => parts.map((colors) =>
    Array.from({ length: SHADES }, (_, i) => tinted(shade(colors, i / (SHADES - 1)))))) };
}
/** the colour `p` (0 to 1) of the way through `colors` */
function shade(colors: number[][], p: number): number[] {
  const at = p * (colors.length - 1);
  const i = Math.min(colors.length - 2, Math.floor(at));
  return colors[i]!.map((c, n) => Math.round(c + (colors[i + 1]![n]! - c) * (at - i)));
}
/** Fetch their pictures and sounds now, so the first is whole. */
export function readyFireworks(): void {
  if (still) return;
  preloadFireworks();
  art ??= loadArt();
}

/** Take down any still going. */
export const stopFireworks = (): void => document.querySelector(".fireworks")?.remove();

/** `shells` on a new canvas in `layer`, the sky's, from the water `sky` px down it, its surface `water(x)` px down it
 *  at x: gone in the water as the snow is. `draw` draws them `t` s in, each going up again every `every` s. */
export function fireworkShow(layer: HTMLElement, sky: number, water: (x: number) => number, shells: Shell[]) {
  const canvas = document.createElement("canvas");
  canvas.className = "fireworks";
  const scale = Math.min(devicePixelRatio, 1.5);
  const [width, height] = [innerWidth, innerHeight];
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.height = `${height}px`;
  layer.append(canvas);
  const ctx = canvas.getContext("2d")!;
  const unit = sky / UNITS;

  /** where a spark is `t` after the burst, in px from it */
  const place = (s: Spark, t: number): [number, number] => {
    // its speed out is whatever drag stops at its reach
    const out = flung(t, s.fall) / flung(Infinity, s.fall);
    return [(s.x * out + Math.sin(s.phase + t * 6) * s.sway * Math.min(1, t)) * unit,
      (s.y * out + fallen(t, s.fall)) * unit];
  };
  /** how much of a spark is left to see: whole, then thinning out, and fainter the nearer the water */
  const seen = (s: Spark, t: number, y: number, from: number): number =>
    Math.min(1, (1 - t / s.life) / .5) * Math.min(1, Math.max(.15, 1.25 * (1 - (y - from) / (sky - from))));
  /** a picture about x, y, `size` px across, `alpha` strong */
  const glow = (picture: HTMLImageElement, x: number, y: number, size: number, alpha: number, turn = 0): void => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.drawImage(picture, -size / 2, -size / 2, size, size);
    ctx.restore();
  };
  /** a streak with its head at x, y, coming from `dx`, `dy` px back */
  const streak = (picture: HTMLCanvasElement, x: number, y: number, dx: number, dy: number, wide: number): void => {
    const far = Math.hypot(dx, dy) || 1;
    const long = Math.min(STREAK[1] * unit, Math.max(STREAK[0] * unit, far)) * 1.3;
    // the picture's tail hangs down from its head: turned to lie back along the way it came
    const [cos, sin] = [dy / far, -dx / far];
    ctx.setTransform(cos * scale, sin * scale, -sin * scale, cos * scale, x * scale, y * scale);
    ctx.drawImage(picture, -wide / 2, -long * .23, wide, long);
  };
  const rising = (s: Shell, t: number, { streaks, flare }: Art): void => {
    const from = water(s.x);
    const up = (q: number): number => from + (s.y - from) * (1 - (1 - Math.max(0, q / RISE)) ** 2);
    ctx.globalAlpha = .9;
    const y = up(t);
    streak(streaks[s.kind]![1]![0]!, s.x, y, 0, up(t - .12) - y + 1, unit * .34);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    // what it sheds on the way, falling back behind it
    ctx.fillStyle = `rgb(${PEACH.join(" ")})`;
    for (const [i, p] of s.powder.entries()) {
      const since = t - (i / s.powder.length) * RISE;
      if (since < 0 || since > .5) continue;
      ctx.globalAlpha = (1 - since / .5) * .8;
      ctx.fillRect(s.x + p.x * since * unit * .16, up(t - since) + fallen(since, p.fall) * unit, 1.6, 1.6);
    }
    glow(flare, s.x, y, unit * .6, .8);
  };
  const burst = (s: Shell, t: number, { flare, specks, streaks }: Art): void => {
    const size = s.size * unit;
    if (t < FLASH) {
      const p = t / FLASH;
      glow(flare, s.x, s.y, size * 1.9 * Math.min(1, p * 9) * (1 - p * .3), .8 * (1 - p) ** 2);
      const light = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, size * 1.5);
      light.addColorStop(0, `rgb(${shade(KINDS[s.kind]![0]!, .6).join(" ")})`);
      light.addColorStop(1, "transparent");
      ctx.globalAlpha = .5 * (1 - p) ** 1.5;
      ctx.fillStyle = light;
      ctx.fillRect(s.x - size * 1.5, s.y - size * 1.5, size * 3, size * 3);
    }
    const open = 1 - Math.exp(-t * 7);
    if (t < SPECKS) glow(specks, s.x, s.y + fallen(t, 1.5) * unit, size * 2.3 * open, 1 - t / SPECKS, s.turn);
    s.sparks.forEach((sparks, part) => {
      for (const spark of sparks) {
        if (t >= spark.life) continue;
        const [x, y] = place(spark, t);
        const [bx, by] = place(spark, Math.max(0, t - EXPOSED));
        ctx.globalAlpha = seen(spark, t, s.y + y, s.y);
        // each its own way through the colours
        const step = Math.min(SHADES - 1, Math.floor((t / spark.life) * SHADES * 1.1));
        streak(streaks[s.kind]![part]![step]!, s.x + x, s.y + y, bx - x, by - y, unit * .5 * spark.width);
      }
    });
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    // the powder twinkles, brightest once the streaks are going out
    ctx.fillStyle = `rgb(${CREAM.join(" ")})`;
    for (const [i, p] of s.powder.entries()) {
      if (t >= p.life) continue;
      const lit = Math.sin(p.phase * 9 + t * (14 + p.phase * 2));
      if (lit < 0) continue;
      const [x, y] = place(p, t);
      const alpha = lit * seen(p, t, s.y + y, s.y) * Math.min(1, t * 2.5);
      if (i % 6 === 0) {
        glow(flare, s.x + x, s.y + y, unit * .42 * p.width, alpha * .8);
        continue;
      }
      ctx.globalAlpha = alpha;
      const dot = 1.7 * p.width;
      ctx.fillRect(s.x + x - dot / 2, s.y + y - dot / 2, dot, dot);
    }
  };

  const draw = (t: number, loaded: Art, every = Infinity): void => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.save();
    // nothing of them under the water's edge
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x < width + WATER_STEP; x += WATER_STEP) ctx.lineTo(x, water(x));
    ctx.lineTo(width + WATER_STEP, 0);
    ctx.clip();
    ctx.globalCompositeOperation = "lighter";
    for (const s of shells) {
      const up = every === Infinity ? t - s.at : (((t - s.at) % every) + every) % every;
      const since = up - RISE;
      if (since >= 0 && since < LIFE) burst(s, since, loaded);
      else if (since < 0 && since > -RISE) rising(s, up, loaded);
    }
    ctx.restore();
  };
  return { canvas, draw };
}

/** Let the fireworks off in `layer`, as fireworkShow draws them, with their sounds. */
export function playFireworks(layer: HTMLElement, sky: number, water: (x: number) => number): void {
  if (still) return;
  stopFireworks();
  readyFireworks();
  // anywhere across, each about a golden step on from the last, so they are never all in one place
  const first = Math.random();
  const shells = LAUNCHES.map((at, i) => shellAt(at, (first + i * .618 + between(0, .15)) % 1, innerWidth, sky));
  const { canvas, draw } = fireworkShow(layer, sky, water, shells);
  let drawn: Art | undefined;
  void art!.then((loaded) => (drawn = loaded)).catch(() => (art = undefined));
  let start: number | undefined;
  const frame = (now: number): void => {
    if (!canvas.isConnected) return;
    start ??= now;
    const t = (now - start) / 1000;
    for (const s of shells) {
      const since = t - s.at - RISE;
      if (since >= -RISE && !s.heard) {
        s.heard = true;
        // not one that burst while the tab was hidden
        if (since < 0) {
          const pan = (s.x / innerWidth) * 2 - 1;
          firework("launch", pan);
          firework("burst", pan, -since);
        }
      }
    }
    if (drawn) draw(t, drawn);
    if (t < LAUNCHES.at(-1)! + RISE + LIFE) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
}
