// Snow knocked off a title letter: its picture taken apart into grains, falling under gravity and air drag, the firm
// clumps quick, the powder let go grain by grain, lagging and drifting. Lengths are in em, times in seconds.
const GRAVITY = 13;
/** how far apart the grains are taken from the picture, at least so many px, and how wide a clump is */
const SPACING = .018;
const SPACING_PX = 1.4;
const CLUMP = .13;
/** how many clumps hold together, and how deep their edges still go to powder, so none parts along a line */
const FIRM = .5;
const EDGE = .045;
/** the longest a grain holds on to the shaking letter, and how long till the last is gone */
const HOLD = .32;
const LONGEST = 2.3;
/** the room at each side of the picture for it to spread */
const ASIDE = .5;
/** how much of a grain is left to see as it gets to the water, fading all the way down */
const FAINT = .06;
/** px the waves rise and dip at most, from any one point of them to another */
const WAVES_PX = 16;

interface Point { x: number; y: number }
interface Clump { x: number; y: number; delay: number; vx: number; firm: boolean }
interface Grain {
  /** its place from the picture's middle, then from where it lets go, with the letter's speed there */
  x: number; y: number; from?: Point; thrown: Point; at: number; delay: number;
  color: string; alpha: number;
  /** its size in the air, the speed drag holds it to, its own drift and sway, how long it lasts, and how much of that
   *  it spends thinning out */
  size: number; fall: number; vx: number; sway: number; phase: number; life: number; fade: number;
}

const between = (a: number, b: number): number => a + Math.random() * (b - a);

/** a picture `w` by `h` em as grains `spacing` em apart, each by its nearest clump, their borders warped */
function grainsOf(picture: HTMLImageElement, w: number, h: number, spacing: number): Grain[] {
  const [cols, rows] = [Math.round(w / spacing), Math.round(h / spacing)];
  const small = document.createElement("canvas");
  small.width = cols;
  small.height = rows;
  // kept off the GPU, which is slow to read back
  const ctx = small.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(picture, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  // a clump somewhere in each square of a grid, so only the squares round a grain need looking at
  const [across, down] = [Math.ceil(w / CLUMP), Math.ceil(h / CLUMP)];
  const clumps: Clump[] = Array.from({ length: across * down }, (_, i) => ({
    x: (i % across + Math.random()) * CLUMP, y: (Math.floor(i / across) + Math.random()) * CLUMP,
    delay: between(0, HOLD), vx: between(-.35, .35), firm: Math.random() < FIRM,
  }));
  const [px, py] = [between(0, 7), between(0, 7)];
  const grains: Grain[] = [];
  for (let i = 0; i < cols * rows; i++) {
    const alpha = data[i * 4 + 3]!;
    if (alpha < 40) continue;
    const [x, y] = [(i % cols + .5) * spacing, (Math.floor(i / cols) + .5) * spacing];
    const bx = x + .035 * Math.sin(y * 31 + px) + between(-.015, .015);
    const by = y + .035 * Math.sin(x * 27 + py) + between(-.015, .015);
    const [cx, cy] = [Math.floor(bx / CLUMP), Math.floor(by / CLUMP)];
    let clump = clumps[0]!;
    let [near, next] = [Infinity, Infinity];
    for (let row = Math.max(0, cy - 1); row <= Math.min(down - 1, cy + 1); row++) {
      for (let col = Math.max(0, cx - 1); col <= Math.min(across - 1, cx + 1); col++) {
        const c = clumps[row * across + col]!;
        const off = Math.sqrt((c.x - bx) ** 2 + (c.y - by) ** 2);
        if (off < near) [clump, next, near] = [c, near, off];
        else if (off < next) next = off;
      }
    }
    const firm = clump.firm && next - near > EDGE;
    // powder is mostly fine, and the finer the slower and the sooner gone; it lets go grain by grain
    const coarse = firm ? between(.8, 1) : Math.random() ** 2;
    grains.push({ x: x - w / 2, y: y - h / 2, thrown: { x: 0, y: 0 }, at: 0,
      delay: firm ? clump.delay : between(0, HOLD), alpha: alpha / 255,
      // a few shades will do, and sorted by them the drawing seldom changes colour
      color: `rgb(${[0, 1, 2].map((n) => Math.min(255, Math.round(data[i * 4 + n]! / 12) * 12)).join(" ")})`,
      size: spacing * (.35 + .55 * coarse), fall: firm ? between(4.2, 4.6) : 1.1 + 2.6 * coarse,
      vx: firm ? clump.vx + between(-.04, .04) : between(-.4, .4), sway: (1 - coarse) * between(.02, .07),
      phase: between(0, 7), life: (.5 + .5 * coarse) * between(.8, 1) * (LONGEST - HOLD), fade: .55 - .35 * coarse });
  }
  return grains.sort((a, b) => (a.color < b.color ? -1 : a.color > b.color ? 1 : 0));
}

/** how far something let go `t` ago has fallen, drag holding it to `most` */
export function fallen(t: number, most: number): number {
  const lag = most / GRAVITY;
  return most * (t - lag * (1 - Math.exp(-t / lag)));
}

/** how far something thrown gets in `t` for each unit of its speed, as drag takes that off it */
export function flung(t: number, most: number): number {
  const lag = most / GRAVITY;
  return lag * (1 - Math.exp(-t / lag));
}

/** where a letter's middle is, and how far it is turned, in radians, by its bob, tilt and shake */
function poseOf(letter: Element): Point & { turn: number } {
  const box = letter.getBoundingClientRect();
  const { rotate, transform } = getComputedStyle(letter);
  const shaken = new DOMMatrix(transform);
  return { x: (box.left + box.right) / 2, y: (box.top + box.bottom) / 2,
    turn: (parseFloat(rotate) || 0) * Math.PI / 180 + Math.atan2(shaken.b, shaken.a) };
}
const turned = ({ x, y }: Point, by: number): Point =>
  ({ x: x * Math.cos(by) - y * Math.sin(by), y: x * Math.sin(by) + y * Math.cos(by) });

/** Let `picture`, on `letter`, fall apart over `onto`, shaken off as the letter moves, down to the water, whose surface
 *  is `water(x)` px down the page at x; the page takes the picture itself off. */
export function crumble(
  picture: HTMLImageElement, letter: Element, onto: HTMLElement, water: (x: number) => number,
): void {
  const em = parseFloat(getComputedStyle(picture).fontSize);
  if (!picture.naturalWidth || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const [w, h] = [picture.offsetWidth / em, picture.offsetHeight / em];
  const box = picture.getBoundingClientRect();
  const [left, top] = [(box.left + box.right) / 2 - (w / 2 + ASIDE) * em, (box.top + box.bottom) / 2 - h / 2 * em];
  const under = onto.getBoundingClientRect();
  const sea = water((box.left + box.right) / 2);
  const canvas = document.createElement("canvas");
  canvas.className = "crumbs";
  const scale = Math.min(devicePixelRatio, 2) * em;
  canvas.width = Math.ceil((w + 2 * ASIDE) * scale);
  canvas.height = Math.max(1, Math.ceil((sea + WAVES_PX - top) / em * scale));
  Object.assign(canvas.style, {
    left: `${left - under.left}px`, top: `${top - under.top}px`, width: `${(w + 2 * ASIDE) * em}px`,
  });
  const ctx = canvas.getContext("2d")!;
  // the picture's middle from the letter's, as the letter stands straight
  let pose = poseOf(letter);
  const middle = turned({ x: (box.left + box.right) / 2 - pose.x, y: (box.top + box.bottom) / 2 - pose.y }, -pose.turn);
  const spacing = Math.max(SPACING, SPACING_PX / em);
  let grains = grainsOf(picture, w, h, spacing);
  /** where a grain still on the letter is, in em on the canvas */
  const held = (g: Grain, on: typeof pose): Point => {
    const { x, y } = turned({ x: middle.x / em + g.x, y: middle.y / em + g.y }, on.turn);
    return { x: (on.x - left) / em + x, y: (on.y - top) / em + y };
  };
  const start = performance.now();
  let last = 0;
  const draw = (): void => {
    const now = (performance.now() - start) / 1000;
    if (!grains.length || !canvas.isConnected) return canvas.remove();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const before = pose;
    if (grains.some((g) => !g.from)) pose = poseOf(letter);
    let color = "";
    let gone = false;
    for (const g of grains) {
      if (g.color !== color) ctx.fillStyle = color = g.color;
      if (!g.from) {
        const here = held(g, pose);
        if (now < g.delay || now === last) {
          dot(g, here, 0, g.alpha);
          continue;
        }
        const was = held(g, before);
        g.from = here;
        g.thrown = { x: (here.x - was.x) / (now - last), y: (here.y - was.y) / (now - last) };
        g.at = now;
      }
      const t = now - g.at;
      if (t > g.life) {
        g.life = -1;
        gone = true;
        continue;
      }
      // whole as it lets go, then down to its own size, then thinning out
      const loose = Math.min(1, t / .3);
      // the throw is spent as drag takes the letter's speed off it
      const thrown = flung(t, g.fall);
      const x = g.from.x + g.thrown.x * thrown + g.vx * t / (1 + t) + Math.sin(g.phase + t * 6) * g.sway * loose;
      const y = g.from.y + g.thrown.y * thrown + fallen(t, g.fall);
      // in the water, it is gone; the waves are looked up only for a grain among them
      const down = top + y * em;
      if (down > sea - WAVES_PX && down > water(left + x * em)) {
        g.life = -1;
        gone = true;
        continue;
      }
      // quickest at first, as grains overlapping in a clump look brighter than one alone
      const above = 1 - Math.min(1, Math.max(0, (y - g.from.y) / ((sea - top) / em - g.from.y)));
      dot(g, { x, y }, loose, g.alpha * (FAINT + (1 - FAINT) * above ** 1.7) * Math.min(1, (1 - t / g.life) / g.fade));
    }
    if (gone) grains = grains.filter((g) => g.life > 0);
    last = now;
    requestAnimationFrame(draw);
  };
  const dot = (g: Grain, { x, y }: Point, loose: number, alpha: number): void => {
    ctx.globalAlpha = alpha;
    const r = (spacing * .8 * (1 - loose) + g.size * loose) * scale;
    // too small to tell from a circle, a square is far quicker
    if (r < 2) return ctx.fillRect(x * scale - r * .9, y * scale - r * .9, r * 1.8, r * 1.8);
    ctx.beginPath();
    ctx.arc(x * scale, y * scale, r, 0, 7);
    ctx.fill();
  };
  onto.append(canvas);
  draw();
}
