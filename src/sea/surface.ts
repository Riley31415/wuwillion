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
const BELOW = 50; // px under it, for the bands to fade out in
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

/** a train's constants, worked out once: its wavenumber (signed by its way), how fast it runs, how far it pulls x */
interface Train {
  k: number;
  omega: number;
  pull: number;
  amp: number;
  phase: number;
}
const TRAINS = new Map([...FAR, ...NEAR].map((band) => [band, band.waves.map((w): Train => {
  const k = (2 * Math.PI) / w.length;
  return { k: w.dir * k, omega: Math.sqrt(GRAVITY * k), pull: w.dir * (STEEP / (k * band.waves.length)), amp: w.amp,
    phase: w.phase };
})]));

/** The point of a band's surface whose rest position is x0, at t seconds: [x, y up from its rest line]. */
function point(band: Band, x0: number, t: number): [number, number] {
  let x = x0;
  let y = 0;
  for (const w of TRAINS.get(band)!) {
    const theta = w.k * x0 - w.omega * t + w.phase;
    x -= w.pull * Math.sin(theta);
    y += w.amp * Math.cos(theta);
  }
  return [x, y];
}

/** The sea surface, drawn afresh each frame on two canvases: the far bands behind the peeb, the near one before. */
export class Surface {
  readonly back = canvas();
  readonly front = canvas();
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
    for (let i = 0; i < 3; i++) x0 += x - point(NEAR[0]!, x0, t)[0];
    return point(NEAR[0]!, x0, t)[1];
  }

  draw(t: number): void {
    this.width ||= this.back.clientWidth;
    paint(this.back, FAR, t, this.width);
    paint(this.front, NEAR, t, this.width);
  }
}

function canvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.className = "surface";
  return c;
}

function paint(c: HTMLCanvasElement, bands: Band[], t: number, w: number): void {
  // past 2x the waves look no sharper, only cost more to fill
  const dpr = Math.min(2, devicePixelRatio || 1);
  const h = ABOVE + BELOW;
  if (c.width !== Math.round(w * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  // the sea is laid out from the screen's centre, so a wider or narrower window shows more or less of the same sea
  const half = w / 2;
  const g = c.getContext("2d")!;
  g.setTransform(dpr, 0, 0, dpr, half * dpr, 0);
  g.clearRect(-half, 0, w, h);
  for (const band of bands) {
    const rest = ABOVE - band.lift;
    const reach = band.waves.reduce((sum, wave) => sum + wave.amp, 0);
    const path = new Path2D();
    const crests: [number, number][] = [];
    let lastX = 0;
    let lastY = Infinity;
    let rising = false;
    // point() along the line: each train's angle turns by the same step from one point to the next, so its sine
    // and cosine are turned by that step, not worked out afresh
    const trains = TRAINS.get(band)!;
    const cos = trains.map((w) => Math.cos(w.k * (-half - 60) - w.omega * t + w.phase));
    const sin = trains.map((w) => Math.sin(w.k * (-half - 60) - w.omega * t + w.phase));
    const turn = trains.map((w) => [Math.cos(w.k * STEP), Math.sin(w.k * STEP)] as const);
    for (let x0 = -half - 60; x0 <= half + 60; x0 += STEP) {
      let x = x0;
      let up = 0;
      trains.forEach((w, i) => {
        const [c, s] = [cos[i]!, sin[i]!];
        const [dc, ds] = turn[i]!;
        x -= w.pull * s;
        up += w.amp * c;
        cos[i] = c * dc - s * ds;
        sin[i] = s * dc + c * ds;
      });
      const y = rest - up;
      if (x0 === -half - 60) path.moveTo(x, y);
      else path.lineTo(x, y);
      // a crest: where the line stops climbing (y shrinks up the screen)
      if (rising && y > lastY) crests.push([lastX, lastY]);
      rising = y < lastY;
      lastX = x;
      lastY = y;
    }
    const body = new Path2D(path);
    body.lineTo(half + 60, h);
    body.lineTo(-half - 60, h);
    body.closePath();
    // lighter at the crests, solid past the lowest trough, then gone into the water just under it
    const fill = g.createLinearGradient(0, rest - reach, 0, h);
    const at = (y: number): number => Math.min(1, Math.max(0, (y - (rest - reach)) / (h - (rest - reach))));
    fill.addColorStop(0, band.top);
    fill.addColorStop(at(rest + reach), band.fill);
    fill.addColorStop(at(ABOVE + reach + 4), band.fill);
    fill.addColorStop(at(ABOVE + reach + 20), "rgba(29,63,97,0)");
    g.fillStyle = fill;
    g.fill(body);
    // the highlight: strong on the tallest crests, gone by the troughs
    const shine = g.createLinearGradient(0, rest - reach, 0, rest);
    shine.addColorStop(0, `rgba(${band.crest},${band.shine})`);
    shine.addColorStop(1, `rgba(${band.crest},0)`);
    g.strokeStyle = shine;
    g.lineWidth = 1.5;
    g.stroke(path);
    // glints catching the light on the crests, each flickering on its own beat
    for (const [x, y] of crests) {
      const glint = band.shine * Math.max(0, Math.sin(t * 2.3 + x * 0.071)) * Math.min(1, (rest - y) / reach + 0.3);
      if (glint < 0.05) continue;
      g.fillStyle = `rgba(${band.crest},${glint.toFixed(2)})`;
      g.beginPath();
      g.ellipse(x, y + 1, 3.5, 1, 0, 0, 2 * Math.PI);
      g.fill();
    }
  }
}
