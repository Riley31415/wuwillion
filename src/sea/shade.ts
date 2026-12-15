import { seeded } from "../game/random.js";

const CELL = 4; // screen px per pixel of the shade, smoothed as it is stretched
const FRAME_MS = 1000 / 30;
const LIFT = 13; // the light's centre over the waterline, as the peeb's
const RGB = [1, 3, 8]; // the dark: a deep navy, not black
const DARK_METRES = 60; // the depth at which the dark is about two thirds closed in

/** how closed in the dark is at `metres` deep, 0 at the surface to 1 */
export const deepness = (metres: number): number => 1 - Math.exp(-Math.max(0, metres) / DARK_METRES);

// value noise on a seeded lattice, eased between its points
const N = 256;
const lattice = Float32Array.from({ length: N * N }, seeded(7));
function noise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const x0 = xi & (N - 1);
  const y0 = yi & (N - 1);
  const x1 = (x0 + 1) & (N - 1);
  const y1 = (y0 + 1) & (N - 1);
  const a = lattice[y0 * N + x0]!;
  const b = lattice[y0 * N + x1]!;
  const c = lattice[y1 * N + x0]!;
  const d = lattice[y1 * N + x1]!;
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
/** two octaves of noise, 0 to 1 */
const fbm = (x: number, y: number): number => 0.67 * noise(x, y) + 0.33 * noise(2.1 * x + 31, 2.1 * y - 17);

/** a row's light: the peeb's centre, the reach at that row's depth, and the water's clock */
interface Light {
  cx: number;
  cy: number;
  reach: number;
  t: number;
}
/** a share of the dark at (px, py), against the light: an edge's 0 in the light to 1 past it, a dark's about 1 */
type Part = (px: number, py: number, light: Light) => number;

/** the light's oval: how far out (px, py) is, its reach 1, the height squashed a little */
function out(px: number, py: number, { cx, cy }: Light, reach: number): number {
  const dx = px - cx;
  const dy = (py - cy) * 1.1;
  return Math.sqrt(dx * dx + dy * dy) / reach;
}
/** clear inside RIM's share of the reach, dark past as much outside it, eased between: an oval with a soft rim */
const RIM = 0.35;
function rim(r: number): number {
  const k = Math.max(0, Math.min(1, (r - 1 + RIM) / (2 * RIM)));
  return k * k * (3 - 2 * k);
}
/** a stable random 0 to 1 for each screen pixel */
function hash(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** the light's edge, to compare in the dev bar */
export const EDGES: Record<string, Part> = {
  // Soft's fall, each row of water swaying left and right on its own, in waves rolling down the screen
  Swaying: (px, py, l) => {
    const sway = 28 * Math.sin(py / 90 + l.t * 0.9) + 10 * Math.sin(py / 37 - l.t * 1.6);
    return 1 - Math.exp(-(out(px - sway, py, l, l.reach) ** 2));
  },
  // the old ovals' fall, 1 - e^-r^2, so wide it spans the screen
  Soft: (px, py, l) => 1 - Math.exp(-(out(px, py, l, l.reach) ** 2)),
  // a soft rim, made ragged by fine noise that shivers
  Feathered: (px, py, l) => {
    const fine = noise(px / 26 + l.t * 0.3, py / 26 - l.t * 0.25);
    return rim(out(px, py, l, l.reach * (0.95 + 0.25 * fine)));
  },
  // a soft rim broken into grains, like sand settling
  Grainy: (px, py, l) => {
    const f = rim(out(px, py, l, l.reach * 1.05));
    return Math.max(0, Math.min(1, f + (hash(px, py) - 0.5) * 2.4 * f * (1 - f)));
  },
  // a soft rim trailing wisps that drift
  Wisps: (px, py, l) => {
    const wisp = fbm(px / 90 + l.t * 0.1, py / 90 - l.t * 0.08);
    return rim(out(px, py, l, l.reach * (0.8 + 0.45 * wisp)));
  },
  // a soft rim breathing slowly in and out, flickering as a flame does
  Breathing: (px, py, l) => {
    const flicker = 1 + 0.07 * Math.sin(l.t * 1.3) + 0.1 * (noise(l.t * 4, 3.5) - 0.5);
    return rim(out(px, py, l, l.reach * flicker));
  },
};

/** the dark past the edge, to compare in the dev bar */
export const DARKS: Record<string, Part> = {
  Flat: () => 1,
  // patches of thicker and thinner dark drifting through it
  Murk: (px, py, l) => 0.8 + 0.4 * fbm(px / 150 - l.t * 0.07, py / 150 + l.t * 0.09),
  // the water flowing past sideways, the dark drawn out in long streaks
  Currents: (px, py, l) => {
    const qx = px / 420 + 1.4 * fbm(px / 500 + l.t * 0.02, py / 500);
    const qy = py / 140 + 1.4 * fbm(px / 500 - 9, py / 500 + l.t * 0.02);
    return 0.75 + 0.5 * fbm(qx - l.t * 0.12, qy);
  },
  // light from above rippling through it, a net of fainter lines
  Caustics: (px, py, l) => {
    const n = noise(px / 110 + 0.6 * Math.sin(l.t * 0.4), py / 110 + l.t * 0.15);
    return 1 - 0.35 * (1 - Math.abs(2 * n - 1)) ** 5;
  },
  // thicker toward the screen's edges
  Vignette: (px, py, l) => {
    const far = Math.hypot((px - l.cx) / innerWidth, (py - l.cy) / innerHeight);
    return 0.8 + 0.45 * Math.min(1, far * 1.4);
  },
};
export const EDGE_KEY = "wuwillion.shadeEdge";
export const DARK_KEY = "wuwillion.shadeDark";

/** a faint full-size grain over the shade, breaking the 8-bit steps of its dark into dither */
function grain(): string {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    image.data.fill(Math.random() < 0.5 ? 0 : 255, i, i + 3);
    image.data[i + 3] = 5;
  }
  ctx.putImageData(image, 0, 0);
  return `url(${canvas.toDataURL()})`;
}

/** The dark closing in round the peeb's light: a ragged edge and drifting murk, both wandering like moving water. */
export class Shade {
  readonly element = document.createElement("div");
  private readonly canvas = document.createElement("canvas");
  private readonly ctx = this.canvas.getContext("2d")!;
  private image?: ImageData;
  private drawn = 0;
  private clear = true;
  /** how it is drawn: the light's edge, one of EDGES, and the dark past it, one of DARKS */
  edge = localStorage.getItem(EDGE_KEY) ?? "Swaying";
  dark = localStorage.getItem(DARK_KEY) ?? "Flat";

  /** `pxPerMetre`: how far down the screen a metre deeper is */
  constructor(private readonly pxPerMetre: number) {
    this.element.className = "shade";
    this.element.style.setProperty("--grain", grain());
    this.element.append(this.canvas);
  }

  /** the dark round the peeb `metres` deep, each row by its own depth; `seconds` the clock the water moves by */
  draw(metres: number, seconds: number): void {
    const cy = innerHeight / 2 - LIFT;
    const rowDark = (py: number): number => 0.73 * deepness(metres + (py - cy) / this.pxPerMetre);
    if (rowDark(innerHeight) < 0.002) {
      if (!this.clear) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.clear = true;
      return;
    }
    const now = performance.now();
    if (!this.clear && now - this.drawn < FRAME_MS) return;
    this.drawn = now;
    this.clear = false;
    const w = Math.ceil(innerWidth / CELL) + 1;
    const h = Math.ceil(innerHeight / CELL) + 1;
    if (this.image?.width !== w || this.image.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.canvas.style.width = `${w * CELL}px`;
      this.canvas.style.height = `${h * CELL}px`;
      this.image = this.ctx.createImageData(w, h);
      for (let i = 0; i < w * h; i++) this.image.data.set(RGB, i * 4);
    }
    const data = this.image.data;
    const t = seconds;
    const edge = EDGES[this.edge] ?? EDGES.Swaying!;
    const texture = DARKS[this.dark] ?? DARKS.Flat!;
    const light: Light = { cx: innerWidth / 2, cy, reach: 0, t };
    for (let y = 0, i = 3; y < h; y++) {
      const py = y * CELL;
      // up to .73 dark at the row's depth, the light closing in from 520px to 220px
      const dark = rowDark(py);
      light.reach = 520 - 300 * (dark / 0.73);
      for (let x = 0; x < w; x++, i += 4) {
        const px = x * CELL;
        const e = edge(px, py, light);
        const a = e && dark * e * texture(px, py, light);
        data[i] = Math.max(0, Math.min(255, a * 255 + Math.random() - 0.5));
      }
    }
    this.ctx.putImageData(this.image, 0, 0);
  }
}
