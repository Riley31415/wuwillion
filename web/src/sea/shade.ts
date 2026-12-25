import { viewport } from "../viewport.js";
const CELL = 4; // screen px per pixel of the shade, smoothed as it is stretched
const FRAME_MS = 1000 / 30;
const RGB = [1, 3, 8]; // the dark: a deep navy, not black
const DARK_METRES = 60; // the depth at which the dark is about two thirds closed in
const DARKEST = 0.73; // the most the dark covers
// a fixed run of noise, ±half a level, read from a random start each draw: cheaper than a random number a pixel
const NOISE = Float32Array.from({ length: 4096 }, () => Math.random() - 0.5);
const NOISE_MASK = NOISE.length - 1;

/** how closed in the dark is at `metres` deep, 0 at the surface to 1 */
const deepness = (metres: number): number => 1 - Math.exp(-Math.max(0, metres) / DARK_METRES);

/** a faint full-size grain, breaking the 8-bit steps of the water and its dark into dither */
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

/** The dark closing in round the peeb's light, its edge swaying like moving water. */
export class Shade {
  readonly element = document.createElement("div");
  /** the grain, for the sea to put behind the peeb: over it, it would look see-through */
  readonly grain = document.createElement("div");
  private readonly canvas = document.createElement("canvas");
  private readonly ctx = this.canvas.getContext("2d")!;
  private image?: ImageData;
  private drawn = 0;
  private clear = true;
  /** `pxPerMetre`: how far down the screen a metre deeper is */
  constructor(private readonly pxPerMetre: number) {
    this.element.className = "shade";
    this.grain.className = "grain";
    this.grain.style.backgroundImage = grain();
    this.element.append(this.canvas);
  }

  /** the dark round the peeb's light at (cx, cy) on the screen, each row by its own depth, the screen's top `top`
   *  metres deep; `seconds` the clock the water moves by */
  draw(top: number, seconds: number, cx: number, cy: number): void {
    const deep = (py: number): number => deepness(top + py / this.pxPerMetre);
    if (DARKEST * deep(viewport.height) < 0.002) {
      if (!this.clear) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.clear = true;
      return;
    }
    const now = performance.now();
    if (!this.clear && now - this.drawn < FRAME_MS) return;
    this.drawn = now;
    this.clear = false;
    const w = Math.ceil(viewport.width / CELL) + 1;
    const h = Math.ceil(viewport.height / CELL) + 1;
    if (this.image?.width !== w || this.image.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.canvas.style.width = `${w * CELL}px`;
      this.canvas.style.height = `${h * CELL}px`;
      this.image = this.ctx.createImageData(w, h);
      for (let i = 0; i < w * h; i++) this.image.data.set(RGB, i * 4);
    }
    const data = this.image.data;
    for (let y = 0, i = 3, k = Math.floor(Math.random() * NOISE.length); y < h; y++) {
      // each row as dark as it is deep, the light round (cx, cy) an oval closing in from 520px to 220px across, its
      // soft edge swaying left and right row by row, in waves rolling down the screen
      const py = y * CELL;
      const d = deep(py);
      const dark = DARKEST * d * 255;
      const reach2 = (520 - 300 * d) ** 2;
      const sway = 28 * Math.sin(py / 90 + seconds * 0.9) + 10 * Math.sin(py / 37 - seconds * 1.6);
      const row = Math.exp(-(((py - cy) * 1.1) ** 2) / reach2);
      // past `near` the light is under a level, so not worked out: the row is lit from `from` up to `to` only
      const near = row > 0.002 ? 2.6 * Math.sqrt(reach2) : 0;
      const mid = sway + cx;
      const from = Math.min(w, Math.max(0, Math.floor((mid - near) / CELL) + 1));
      const to = Math.max(from, Math.min(w, Math.ceil((mid + near) / CELL)));
      // the light's bell curve stepped along the row, each pixel's from the last by a ratio itself shrinking steadily:
      // the same curve with no exponential a pixel. The data clamps and rounds, the noise dithering it
      const dx = from * CELL - mid;
      let lit = row * Math.exp(-(dx * dx) / reach2);
      let ratio = Math.exp(-(CELL * (2 * dx + CELL)) / reach2);
      const shrink = Math.exp((-2 * CELL * CELL) / reach2);
      let x = 0;
      for (; x < from; x++, i += 4, k++) data[i] = dark + NOISE[k & NOISE_MASK]!;
      for (; x < to; x++, i += 4, k++) {
        data[i] = dark * (1 - lit) + NOISE[k & NOISE_MASK]!;
        lit *= ratio;
        ratio *= shrink;
      }
      for (; x < w; x++, i += 4, k++) data[i] = dark + NOISE[k & NOISE_MASK]!;
    }
    this.ctx.putImageData(this.image, 0, 0);
  }
}
