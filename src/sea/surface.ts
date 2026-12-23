/** One train of waves, Gerstner (trochoidal): crests bunch sharp and troughs draw out, as on real water. */
interface Wave {
  /** px crest to crest */
  length: number;
  amp: number;
  /** 1 runs right, -1 left */
  dir: number;
  phase: number;
}

/** A band of sea seen side on: the sum of its trains, lighter at the crests, fading into the water below. */
interface Band {
  /** px above the waterline it sits at rest: the farther bands higher */
  lift: number;
  waves: Wave[];
  top: string;
  fill: string;
  /** the highlight on its crests, and how strong */
  crest: string;
  shine: number;
}

// px/s² of a cartoon gravity: each train's speed follows deep water's (longer runs faster), so trains of different
// lengths overtake each other and the surface keeps changing shape instead of sliding along as one
const GRAVITY = 22;
// of each train's sharpness limit: summed over a band it stays under 1, so no crest folds over itself
const STEEP = 0.7;
const ABOVE = 40; // px of canvas above the waterline, for the crests
export const BELOW = 50; // px under it, for the bands to fade out in
const STEP = 3; // px between the points a band's line is drawn through

const FAR: Band[] = [
  { lift: 11, top: "#416588", fill: "#244668", crest: "195,218,244", shine: 0.3, waves: [
    { length: 560, amp: 5, dir: 1, phase: 0 }, { length: 330, amp: 3.5, dir: -1, phase: 2 },
    { length: 190, amp: 1.8, dir: 1, phase: 4 }] },
  { lift: 5, top: "#375a7e", fill: "#204163", crest: "200,224,245", shine: 0.45, waves: [
    { length: 420, amp: 5, dir: 1, phase: 1 }, { length: 250, amp: 3, dir: -1, phase: 5 },
    { length: 130, amp: 1.6, dir: 1, phase: 3 }] },
];
const NEAR: Band[] = [
  { lift: 0, top: "rgba(60,99,137,.92)", fill: "rgba(29,63,97,.9)", crest: "220,235,249", shine: 0.8, waves: [
    { length: 300, amp: 3.5, dir: 1, phase: 2 }, { length: 170, amp: 2.4, dir: 1, phase: 0 },
    { length: 95, amp: 1.4, dir: -1, phase: 1 }, { length: 55, amp: 0.7, dir: 1, phase: 3 }] },
];

/** a train's constants, worked out once: its wavenumber (signed by its way), how fast it runs, how far it pulls x,
 *  and the cosine and sine of its angle's turn from one drawn point to the next */
interface Train {
  k: number;
  omega: number;
  pull: number;
  amp: number;
  phase: number;
  stepCos: number;
  stepSin: number;
}
const trainsOf = (band: Band): Train[] => band.waves.map((w) => {
  const k = (2 * Math.PI) / w.length;
  const turn = w.dir * k * STEP;
  return { k: w.dir * k, omega: Math.sqrt(GRAVITY * k), pull: w.dir * (STEEP / (k * band.waves.length)), amp: w.amp,
    phase: w.phase, stepCos: Math.cos(turn), stepSin: Math.sin(turn) };
});
const NEAR_TRAINS = trainsOf(NEAR[0]!);

/** The point of the near band's surface whose rest position is x0, at t seconds: [x, y up from its rest line]. */
function point(x0: number, t: number): [number, number] {
  let x = x0;
  let y = 0;
  for (const w of NEAR_TRAINS) {
    const theta = w.k * x0 - w.omega * t + w.phase;
    x -= w.pull * Math.sin(theta);
    y += w.amp * Math.cos(theta);
  }
  return [x, y];
}

/** The sea surface, drawn afresh each frame on two canvases: the far bands behind the peeb, the near one before. */
export class Surface {
  private readonly far = new Sheet(FAR);
  private readonly near = new Sheet(NEAR);
  readonly back = this.far.canvas;
  readonly front = this.near.canvas;
  /** px wide, both canvases alike: kept as they resize, so a frame never has to lay out the page to read it */
  private width = 0;

  constructor(private readonly waterline: number) {
    for (const c of [this.back, this.front]) c.style.top = `${waterline - ABOVE}px`;
    new ResizeObserver(([e]) => (this.width = Math.round(e!.contentRect.width))).observe(this.back);
  }

  /** px the near band stands above its rest line at x (px from the screen's centre) at t seconds: for floating on it */
  heightAt(x: number, t: number): number {
    // the band's x is displaced from its rest x: a few steps of correction find the point over x
    let x0 = x;
    for (let i = 0; i < 3; i++) x0 += x - point(x0, t)[0];
    return point(x0, t)[1];
  }

  draw(t: number): void {
    this.width ||= this.back.clientWidth;
    this.far.draw(t, this.width);
    this.near.draw(t, this.width);
  }
}

/** a band as it is drawn: its rest line down the canvas, the most its crests reach over it, its two gradients */
interface Drawn {
  band: Band;
  trains: Train[];
  rest: number;
  reach: number;
  fill: CanvasGradient;
  shine: CanvasGradient;
}

/** One of the two canvases, with what its bands need that no frame changes. */
class Sheet {
  readonly canvas = document.createElement("canvas");
  private readonly g = this.canvas.getContext("2d")!;
  private readonly bands: Drawn[];

  constructor(bands: Band[]) {
    this.canvas.className = "surface";
    this.bands = bands.map((band) => {
      const rest = ABOVE - band.lift;
      const reach = band.waves.reduce((sum, wave) => sum + wave.amp, 0);
      // lighter at the crests, solid past the lowest trough, then gone into the water just under it
      const h = ABOVE + BELOW;
      const fill = this.g.createLinearGradient(0, rest - reach, 0, h);
      const at = (y: number): number => Math.min(1, Math.max(0, (y - (rest - reach)) / (h - (rest - reach))));
      fill.addColorStop(0, band.top);
      fill.addColorStop(at(rest + reach), band.fill);
      fill.addColorStop(at(ABOVE + reach + 4), band.fill);
      fill.addColorStop(at(ABOVE + reach + 20), "rgba(29,63,97,0)");
      // the highlight: strong on the tallest crests, gone by the troughs
      const shine = this.g.createLinearGradient(0, rest - reach, 0, rest);
      shine.addColorStop(0, `rgba(${band.crest},${band.shine})`);
      shine.addColorStop(1, `rgba(${band.crest},0)`);
      return { band, trains: trainsOf(band), rest, reach, fill, shine };
    });
  }

  draw(t: number, w: number): void {
    // past 2x the waves look no sharper, only cost more to fill
    const dpr = Math.min(2, devicePixelRatio || 1);
    const h = ABOVE + BELOW;
    const { canvas, g } = this;
    if (canvas.width !== Math.round(w * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    // the sea is laid out from the screen's centre, so a wider or narrower window shows more or less of the same sea
    const half = w / 2;
    g.setTransform(dpr, 0, 0, dpr, half * dpr, 0);
    g.clearRect(-half, 0, w, h);
    for (const drawn of this.bands) this.drawBand(drawn, t, half);
  }

  private drawBand({ band, trains, rest, reach, fill, shine }: Drawn, t: number, half: number): void {
    const { g } = this;
    const h = ABOVE + BELOW;
    const path = new Path2D();
    const crests: number[] = []; // x, y, x, y ...
    const left = -half - 60;
    let lastX = 0;
    let lastY = Infinity;
    let rising = false;
    // point() along the line: each train's angle turns by the same step from one point to the next, so its sine
    // and cosine are turned by that step, not worked out afresh
    const n = trains.length;
    const cos = trains.map((w) => Math.cos(w.k * left - w.omega * t + w.phase));
    const sin = trains.map((w) => Math.sin(w.k * left - w.omega * t + w.phase));
    for (let x0 = left; x0 <= half + 60; x0 += STEP) {
      let x = x0;
      let up = 0;
      for (let i = 0; i < n; i++) {
        const w = trains[i]!;
        const c = cos[i]!;
        const s = sin[i]!;
        x -= w.pull * s;
        up += w.amp * c;
        cos[i] = c * w.stepCos - s * w.stepSin;
        sin[i] = s * w.stepCos + c * w.stepSin;
      }
      const y = rest - up;
      path.lineTo(x, y);
      // a crest: where the line stops climbing (y shrinks up the screen)
      if (rising && y > lastY) crests.push(lastX, lastY);
      rising = y < lastY;
      lastX = x;
      lastY = y;
    }
    const body = new Path2D(path);
    body.lineTo(half + 60, h);
    body.lineTo(left, h);
    body.closePath();
    g.fillStyle = fill;
    g.fill(body);
    g.strokeStyle = shine;
    g.lineWidth = 1.5;
    g.stroke(path);
    // glints catching the light on the crests, each flickering on its own beat
    for (let i = 0; i < crests.length; i += 2) {
      const x = crests[i]!;
      const y = crests[i + 1]!;
      const glint = band.shine * Math.max(0, Math.sin(t * 2.3 + x * 0.071)) * Math.min(1, (rest - y) / reach + 0.3);
      if (glint < 0.05) continue;
      g.fillStyle = `rgba(${band.crest},${glint.toFixed(2)})`;
      g.beginPath();
      g.ellipse(x, y + 1, 3.5, 1, 0, 0, 2 * Math.PI);
      g.fill();
    }
  }
}
