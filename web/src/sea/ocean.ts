import { viewport } from "../viewport.js";
import { PEEBS, dressPeeb, itemNode, peebNode, randomHat } from "./peebs.js";
import { seeded } from "../game/random.js";
import { flyLanterns, lanterns } from "./lanterns.js";
import { Shade } from "./shade.js";
import { snowfall } from "./snowfall.js";
import { BELOW as SURFACE_BELOW, Surface } from "./surface.js";

const PX_PER_METRE = 30;
export const SIZE = 64; // the peeb's width and height
// the share of the peeb, up from its bottom, under its depth line: afloat, under the water (Ocean's `below`)
export const BELOW = 0.2;
// the least between two draws of the waves: too slow to need a fast screen's every frame, yet every one up to 90 Hz
const WAVES_MS = 10;
const SWAY_MS = 1000; // one back-and-forth
const BOB_MS = 1800; // one bob up and down at rest
const DRIFT_MS = 3100; // one drift left and right at rest, out of step with the bob so it wanders
const DRIFT_METRES = 100; // the depth at which the drift is down to about a third: stiller the deeper
/** afloat at rest: how far it sways (degrees, and 0.6 px each) and bobs (px), and its drift's share of the bob */
export const REST_SWAY = 3;
export const REST_BOB = 4;
export const SURFACE_DRIFT = 0.75;

/** the peeb's sway, bob and drift t ms on, at these strengths: px across and down, and degrees turned */
export function wobble(t: number, sway: number, bob: number, drift: number): { x: number; y: number; turn: number } {
  const swing = Math.sin((t / SWAY_MS) * 2 * Math.PI);
  return {
    x: sway * 0.6 * swing + bob * drift * Math.sin((t / DRIFT_MS) * 2 * Math.PI),
    y: bob * Math.sin((t / BOB_MS) * 2 * Math.PI),
    turn: sway * swing,
  };
}

type Ease = (t: number) => number;
// slow, fast, slow, but under way from the first frame: an eased sine, with a little pace at the start that eases
// off by the end, so it comes to a stop at rest
const DIVE_PACE = 0.2;
const easeDive: Ease = (t) => (1 - Math.cos(Math.PI * t)) / 2 + DIVE_PACE * t * (1 - t) ** 2;
/** a dive goes in steps of so many metres, each quicker than the last, after Minellion's dig block by block */
export const STEP_METRES = 5;
/** ms the first step takes on top of its own, getting under way */
const WINDUP_MS = 230;
/** ms the last steps take on top of theirs, the very last first: a long, even ease out */
const SETTLE_MS = [300, 115, 75, 52, 37, 25, 15, 8];
/** the least a step takes, ms: the dive's full pace */
const STEP_MIN_MS = 55;
const stepMs = (n: number): number => Math.max(STEP_MIN_MS, 210 * 0.85 ** n);
/** px/ms at a dive's full pace */
const FULL_PACE = (STEP_METRES * PX_PER_METRE) / STEP_MIN_MS;
/** a dive of `metres`: how long it takes, and its ease, a smooth curve (cubic Hermite) through each step's end at
 *  its time, under way from the first frame and easing out over the last few steps */
function stepped(metres: number): { ms: number; ease: Ease } {
  const steps = Math.max(1, Math.round(metres / STEP_METRES));
  const times = [0];
  for (let n = 0; n < steps; n++) {
    times.push(times[n]! + stepMs(n) + (n ? 0 : WINDUP_MS) + (SETTLE_MS[steps - 1 - n] ?? 0));
  }
  const ms = times[steps]!;
  // steps per ms at the end of step i
  const pace = (i: number): number =>
    i === 0 ? 0.5 / times[1]! : i === steps ? 0 : 2 / (times[i + 1]! - times[i - 1]!);
  const ease: Ease = (t) => {
    let i = 0;
    while (i < steps - 1 && times[i + 1]! <= t * ms) i++;
    const gap = times[i + 1]! - times[i]!;
    const q = (t * ms - times[i]!) / gap;
    const bend = pace(i) * q * (1 - q) ** 2 - pace(i + 1) * q * q * (1 - q);
    return (i + q * q * (3 - 2 * q) + gap * bend) / steps;
  };
  return { ms, ease };
}
/** how long a swim back (or up) of `far` px takes, ms */
const courseMs = (far: number): number => (far ? 900 + Math.min(4200, far * 1.4) : 0);
// a rise to the surface speeds up all the way (a sine eased in), so a peeb going with it leaves the water at speed
const surfacing: Ease = (t) => 1 - Math.cos((Math.PI / 2) * t);
// px/ms² the peeb falls under out of the water: dropped in, let go over it, or thrown up out of it
const GRAVITY = 0.002;
// a peeb coming up through the surface faster than JUMP_MIN px/ms jumps out of it, at most JUMP_MAX px high
const JUMP_MIN = 0.1;
const JUMP_MAX = 100;
const WATER_SLOW = 0.0275; // the water's drag: this share of the pace lost per ms, per px/ms of pace
// let go, or fallen in from the air, it goes on as it was, the water slowing it, this long in the water before it
// swims back to the course, as a dive of that far would go
const SINK_MS = 300;
const STEP_MS = 8; // the physics' substep
const THROW_MAX = 2; // px/ms: the fastest a peeb let go of leaves the hand

// the peeb's moves while a question is asked, each its keyframes and about how long it takes: waiting still, glancing
// round (turned away and back), pondering (a tilt each way) and a double hop
const THOUGHTS: Record<string, [Keyframe[], number]> = {
  wait: [[{}, {}], 2000],
  glance: [[{ scale: "1 1" }, { scale: "-1 1", offset: 0.12 }, { scale: "-1 1", offset: 0.85 }, { scale: "1 1" }],
    2600],
  ponder: [[{ rotate: "0deg" }, { rotate: "-10deg", offset: 0.25 }, { rotate: "-10deg", offset: 0.4 },
    { rotate: "8deg", offset: 0.65 }, { rotate: "8deg", offset: 0.8 }, { rotate: "0deg" }], 3200],
  hop: [[{ translate: "0 0" }, { translate: "0 -9px", offset: 0.25 }, { translate: "0 0", offset: 0.5 },
    { translate: "0 -5px", offset: 0.75 }, { translate: "0 0" }], 800],
};

// the peeb hanging from where it is held: a pendulum swung by gravity (px/ms²) and the hand's moves, slowed by DAMP
// (per ms); HANG_K the radius its weight turns about its centre with, so one held by the middle still turns slowly
const HANG_G = 0.0014;
const GRIP_MS = 600; // the hand's swing eased in over this long from the pick up, so it starts slowly
const RIGHTING_MS = 350; // let go, how slowly the water turns it back upright: the time to about a third of its tilt
const HANG_K = 0.35 * SIZE;
const DAMP = 0.008;
// the share of the hand's acceleration that swings it, and the most that can (in HANG_Gs): a fling sways it, never
// throws it round the hand
const HAND = 0.12;
const HAND_MAX = 0.8;
// in the water it weighs nothing: it trails behind the hand instead, the water pushing back on its centre as much as
// this (per ms) of the pace it goes through it
const WATER_DRAG = 0.0033;
/** the peeb's colours under water, turned the near wave's blue: its red, green and blue, each from its own three.
 *  Black stays black and nothing shows through, as it would under a layer of blue */
const BLUED = [[0.78, 0, 0], [0, 0.9, 0], [0.1, 0.05, 0.85]];
/** BLUED as an SVG colour matrix, `share` of the way there from its own colours */
const blueing = (share: number): string => BLUED.map((row, i) =>
  [...row.map((v, j) => ((i === j ? 1 - share : 0) + v * share).toFixed(3)), 0, 0].join(" ")).join(" ") + " 0 0 0 1 0";
/** an angle in radians brought to -pi to pi, the nearest way round */
const wrap = (a: number): number => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
/** a computed `rotate` ("none", "30deg", "0 0 1 1.5turn") in degrees */
function degrees(rotate: string): number {
  const m = /(-?[\d.]+(?:e-?\d+)?)(deg|turn|rad|grad)?\s*$/.exec(rotate);
  const units: Record<string, number> = { turn: 360, rad: 180 / Math.PI, grad: 0.9 };
  return m ? Number(m[1]) * (units[m[2] ?? ""] ?? 1) : 0;
}

function div(cls: string, text = ""): HTMLDivElement {
  const node = document.createElement("div");
  node.className = cls;
  node.textContent = text;
  return node;
}

/** A gradient down from the waterline whose stops are depths in metres, so colour tracks depth, not length. */
function depthGradient(stops: [number, string][]): string {
  return `linear-gradient(${stops.map(([m, c]) => `${c} ${m * PX_PER_METRE}px`).join(", ")})`;
}
/** the water's colour down to the deepest dive, as its background */
export const waterBackground = (maxMetres: number): string =>
  depthGradient([[0, "#1d3f61"], [4, "#173452"], [20, "#11263e"], [maxMetres, "#0f2237"]]);

// schools of little peebs crossing the water, the first SCHOOL_TOP px under 0 m, then about every SCHOOL_GAP px
const SCHOOL_TOP = 160;
const FISH_MIN = 11; // a school's peebs' smallest and largest width, px
const FISH_MAX = 24;
const SCHOOL_GAP = 190;
const HATTED = 0.3; // the share of schools and item groups in hats, all of one or none
// what drifts by in place of a school, from these metres down to the next one's: its picture in assets/items
const ITEMS: [number, string][] = [[100, "astrite"], [200, "lustrous-tide"], [300, "radiant-tide"],
  [400, "forging-tide"], [500, "lunite"]];
const ITEM_SHARE = 0.2; // the share of groups that are items, once there are any
const ITEM_SCALE = 1.5; // an item's width over a peeb's
const TEN_PULL = 0.3; // the share of item groups that are a full ten
/** the most a school climbs or sinks crossing the screen */
const RISE = 160;
/** px past the screen's top and bottom that a lane of schools stays on the page; past that it is taken off */
const LANE_REACH = 200;

/** a lane of schools: its height down the world and its pace, its schools on the page only while near the view */
interface Lane {
  y: number;
  metres: number;
  secs: number;
  phase: number;
  node?: HTMLElement;
}

/** The whole screen as sea, `maxMetres` deep, the view following the peeb down. One loop, transforms only. */
export class Ocean {
  readonly element = div("ocean");
  private readonly world = div("world");
  private readonly sky = div("sky");
  private readonly skyArt = div("sky-art");
  private readonly snow = snowfall();
  /** the sky's layer before the lanterns and behind the peeb, going with them: for the fireworks (fx/fireworks.ts) */
  readonly air = div("air");
  private readonly water = div("water");
  private readonly sinker = div("sinker");
  /** the peeb diving, as the emote the page gives wear() */
  readonly peeb = peebNode();
  /** the depth readout, kept current each frame: the page places it (main.ts puts it on the left) */
  readonly depth = div("depth");
  private readonly reading = document.createTextNode("0");
  /** the depth marks by their metres, the one the readout shows hidden so the two never sit together */
  private readonly marks = new Map<string, HTMLElement>();
  /** where 0 m is, y down the world: halfway down the screen it was built in */
  private readonly zero = Math.round(viewport.height * 0.5);
  /** where the page puts the waterline, px down the screen (style.css's --waterline, kept by main.ts) */
  waterline = this.zero;
  /** the share of the peeb under its depth line */
  below = BELOW;
  /** the peeb's centre, px above its depth line */
  private get centre(): number {
    return SIZE * (0.5 - this.below);
  }
  /** how far the world is shifted from where it was built, to keep the waterline where the page puts it */
  private shift = 0;
  private readonly height: number;
  private readonly still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the dive's course: eased from `from` to `to` over `ms`, wandering sideways by `wander` ([px out, swings] each);
  // the view and depth follow it, the peeb too unless held or `free`
  private from = 0;
  private to = 0;
  private start = 0;
  private ms = 0;
  private ease = easeDive;
  private wander: [number, number][] = [];
  /** the course's pace (px/ms down) now, and as the course under way began: it goes on from that, eased off by the
   *  end, so a new dive turns the one under way round smoothly rather than starting from still */
  private courseV = 0;
  private v0 = 0;
  /** the course's x (from the middle) and y (down the world) now, and its x pace: the view is on its y */
  private courseX = 0;
  private courseVX = 0;
  private view = this.zero;
  /** the peeb's own x and y, on the course but while held or free */
  private x = 0;
  /** the peeb let go, moving by its own pace (`loose`) until it swims back to the course */
  private free = false;
  /** swimming back: off the course (x, y) and its pace off it (vx, vy) as it set off, the water slowing that pace as
   *  `loose` does, all eased away over `ms` */
  private back = { x: 0, y: 0, vx: 0, vy: 0, start: 0, ms: 0 };
  /** when the free peeb was let go or last in the air: it goes on, unswimming, for SINK_MS in the water after */
  private fell = -Infinity;
  /** how fast the peeb moves through the world, px/ms: its own while free, else as it is moved, smoothed */
  private vx = 0;
  private vy = 0;
  /** called once the course has ended, wherever the peeb is; set by a dive */
  private arrive: (() => void) | undefined;
  /** while dragged: the hand on the screen (sx, sy), in the world last frame (px, py) and its pace there (vx, vy),
   *  the point held off the peeb's centre in its unturned frame (gx, gy), and when it was picked up */
  private held: { sx: number; sy: number; px: number; py: number; vx: number; vy: number; gx: number; gy: number;
    at: number } | undefined;
  /** the peeb's own turn (radians) on top of its sway, and how fast it turns (per ms): swung as it hangs, eased back
   *  once let go */
  private tilt = 0;
  private turning = 0;
  /** the centre (x from the middle, y down the world) and turn (degrees) it was last drawn at */
  private drawn = { x: 0, y: 0, turn: 0 };
  /** the world's top, px down the screen */
  private worldTop = 0;
  /** called once the course next ends (`settled`) */
  private waiting: (() => void)[] = [];
  /** each [y, call] called once the course goes down past y (`passing`): a drag moves the peeb, not the course */
  private passes: [number, () => void][] = [];
  /** where the dive under way is timed and its passes placed from, as y down the world */
  private passFrom = this.zero;
  /** how far on the dive under way is, 0 to 1, as a dive from `passFrom` would be at this depth */
  progress = 1;
  /** a drop-in is waiting on the course under way: another emote picked meanwhile only swaps the picture */
  private dropping = false;
  private y = -SIZE;
  private last = 0;
  /** when the waves were last drawn */
  private waved = 0;
  private sway = 0;
  private bob = 0;
  /** how much it rides the waves: fully at rest, not at all on the move, so a swim along the surface goes straight */
  private float = 0;
  private lastBubble = 0;
  /** ms of motion so far: the clock the dive, sway and bob move by */
  private time = 0;
  /** how fast the peeb moves through the water, 0 at rest to 1 at a full dive's pace: the dive's sound follows it */
  speed = 0;
  /** called as the peeb lands in the water or jumps out of it: the page sounds the splash */
  splashed = (): void => undefined;
  private readonly surf: Surface;
  /** the dark closing in on the peeb, its light, the deeper it goes */
  readonly shade = new Shade(PX_PER_METRE);
  /** the filter turning the peeb blue in the water, and how it is set now */
  private readonly blue: Element;
  private blued = "";
  private readonly lanes: Lane[] = [];
  private thinking = false;
  private thought: Animation | undefined;
  /** where the lanes go among the world's layers: each before this */
  private readonly lanesEnd = document.createComment("schools");

  constructor(maxMetres: number) {
    this.surf = new Surface(this.zero);
    // water on a screen past the deepest dive (the tallest window), so the view follows the peeb all the way down
    this.height = this.zero + maxMetres * PX_PER_METRE + screen.height;
    this.world.style.height = `${this.height}px`;
    this.world.style.setProperty("--surface", `${this.zero}px`);

    this.water.style.background = waterBackground(maxMetres);
    this.sky.append(this.skyArt);
    // the lanterns behind every wave, the snow falling between the far ones and the near one
    this.world.append(this.sky, lanterns(), this.water, this.surf.back, this.snow, this.air, this.lanesEnd);
    // none when motion is reduced: a school that cannot swim would only hang there; each lane's height and pace
    // come from its number, so every visit has the same lanes
    for (let lane = 0, y = this.zero + SCHOOL_TOP; !this.still && y < this.height - 40; lane++) {
      const random = seeded(lane);
      this.lanes.push({ y, metres: (y - this.zero) / PX_PER_METRE, secs: 14 + random() * 32, phase: random() });
      y += SCHOOL_GAP * (0.7 + random());
    }
    for (let m = 10; this.zero + m * PX_PER_METRE < this.height; m += 10) {
      const mark = div("mark", `${m} m`);
      mark.style.top = `${this.zero + m * PX_PER_METRE}px`;
      this.world.append(mark);
      this.marks.set(String(m), mark);
    }
    this.depth.append(this.reading, div("depth-unit", "m"));
    this.sinker.append(this.peeb);
    // the specks and the grain behind the peeb, so the water's texture never shows on it
    this.world.append(div("snow"), this.shade.grain, this.sinker, this.surf.front);
    this.element.append(this.world, this.shade.element);
    // reaching well past the peeb, for its hat
    this.element.insertAdjacentHTML("beforeend", '<svg class="filters" aria-hidden="true"><filter id="in-water" '
      + 'x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">'
      + "<feColorMatrix/></filter></svg>");
    this.blue = this.element.querySelector("#in-water feColorMatrix")!;

    // dropped in at once from above the screen, so a dive picked back up (jumpTo) can still put it elsewhere
    this.steer(this.zero, 0);
    this.free = true;
    this.sinker.addEventListener("pointerdown", (e) => {
      if (!this.sinker.classList.contains("grabbable") || e.button) return;
      e.preventDefault();
      this.sinker.setPointerCapture(e.pointerId);
      this.grab(e.clientX - viewport.width / 2, e.clientY - viewport.top);
    });
    this.sinker.addEventListener("pointermove", (e) => {
      if (!this.held) return;
      // the hand kept on the screen
      this.held.sx = Math.max(-viewport.width / 2, Math.min(viewport.width / 2, e.clientX - viewport.width / 2));
      this.held.sy = Math.max(0, Math.min(viewport.height, e.clientY - viewport.top));
    });
    for (const type of ["pointerup", "pointercancel"]) this.sinker.addEventListener(type, () => this.letGo());
    requestAnimationFrame(this.frame);
  }

  /** How deep the dive is now, in metres (0 at the surface and above it): the course's, so a drag moves the peeb,
   *  not this. */
  get metres(): number {
    return Math.max(0, (this.view - this.zero) / PX_PER_METRE);
  }

  /** the page allows grabbing the peeb now (main.ts: not over the results) */
  set grabbable(on: boolean) {
    this.sinker.classList.toggle("grabbable", on);
  }

  /** dive as emote `file`: a school of it swimming now is drawn again as another */
  wear(file: string): void {
    dressPeeb(this.peeb, file);
    for (const fish of this.world.querySelectorAll(`.shoal > .peeb[data-file="${file}"]:first-child`)) {
      fish.closest(".school")!.dispatchEvent(new Event("redress"));
    }
  }

  /** how far down the sky (its layer `air`) the near waves' surface is at `x` across it, both in px */
  wavesAt(x: number): number {
    const seconds = this.still ? 0 : Date.now() / 1000;
    return this.zero + this.shift - this.surf.heightAt(x - viewport.width / 2, seconds);
  }

  /** how far down the page that is */
  surfaceAt(x: number): number {
    return viewport.top + this.worldTop - this.shift + this.wavesAt(x);
  }

  /** Drop the peeb in from above the screen, splashing down at the waterline: at the start, and for a new emote. One
   *  picked mid-dive hides the old one, the view still following the course, and drops in once it ends. */
  dropIn(): void {
    this.peeb.style.visibility = "hidden";
    if (this.dropping) return;
    this.dropping = true;
    this.settled(() => {
      this.dropping = false;
      this.peeb.style.visibility = "";
      this.held = undefined;
      this.y = -SIZE;
      this.vx = this.vy = 0;
      this.free = true;
    });
  }

  /** Pick the peeb up at (sx, sy) on the screen, to hang from there: any spin or thought stopped, its turn kept so it
   *  swings on from just as it was, a hop or flip eased away */
  private grab(sx: number, sy: number): void {
    const ay = sy - this.worldTop;
    const own = getComputedStyle(this.peeb);
    const turn = wrap((this.drawn.turn + degrees(own.rotate)) * Math.PI / 180);
    const from = { translate: own.translate, scale: own.scale };
    for (const animation of this.peeb.getAnimations()) animation.cancel();
    this.thought = undefined;
    if (from.translate !== "none" || from.scale !== "none") {
      this.peeb.animate([from, { translate: "none", scale: "none" }], { duration: 250, easing: "ease-out" });
    }
    const dx = sx - this.drawn.x;
    const dy = ay - this.drawn.y;
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    this.held = { sx, sy, px: sx, py: ay, vx: 0, vy: 0, gx: c * dx + s * dy, gy: c * dy - s * dx, at: this.time };
    this.free = false;
    this.tilt = turn;
    this.turning = 0;
    this.sway = this.bob = this.float = 0;
  }

  /** Swing the held peeb on by `dt` ms, and put its centre under the hand by the point held: the hand where it is in
   *  the world now, the view moving under it as the course goes on. */
  private hang(dt: number): void {
    const h = this.held!;
    const ax = h.sx;
    const ay = h.sy - this.worldTop;
    // the hand's acceleration, from its pace smoothed over pointer moves that come unevenly
    const vx = h.vx + ((ax - h.px) / dt - h.vx) * 0.2;
    const vy = h.vy + ((ay - h.py) / dt - h.vy) * 0.2;
    const hand = (dv: number): number => Math.max(-HAND_MAX, Math.min(HAND_MAX, (HAND * dv) / dt / HANG_G)) * HANG_G;
    const grip = Math.min(1, (this.time - h.at) / GRIP_MS);
    const ease = grip * grip * (3 - 2 * grip);
    const wet = this.y >= this.zero;
    const fx = -hand(vx - h.vx) * ease;
    const fy = (wet ? 0 : HANG_G) - hand(vy - h.vy) * ease;
    const drag = wet ? WATER_DRAG : 0;
    Object.assign(h, { vx, vy, px: ax, py: ay });
    const off = (): [number, number] => this.offHand(this.tilt);
    const inertia = h.gx ** 2 + h.gy ** 2 + HANG_K ** 2;
    for (let left = dt; left > 0; left -= STEP_MS) {
      const step = Math.min(STEP_MS, left);
      const [dx, dy] = off();
      // the water against the centre, moving with the hand and turning round it
      const wx = fx - drag * (vx - this.turning * dy);
      const wy = fy - drag * (vy + this.turning * dx);
      this.turning += ((dx * wy - dy * wx) / inertia - DAMP * this.turning) * step;
      this.tilt += this.turning * step;
    }
    const [dx, dy] = off();
    this.x = ax + dx;
    this.y = ay + dy + this.centre;
  }

  /** the held peeb's centre off the hand, turned `angle` radians: the point held, turned, the other way */
  private offHand(angle: number): [number, number] {
    const h = this.held!;
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return [-(c * h.gx - s * h.gy), -(s * h.gx + c * h.gy)];
  }

  /** Let go of the peeb, going on as it was going: thrown, if it was moving. */
  private letGo(): void {
    if (!this.held) return;
    this.held = undefined;
    this.free = true;
    this.fell = this.time;
    const pace = Math.hypot(this.vx, this.vy);
    if (pace > THROW_MAX) {
      this.vx *= THROW_MAX / pace;
      this.vy *= THROW_MAX / pace;
    }
  }

  /** Move the let-go peeb on by `dt` ms, kept in the view: in the air it falls; in the water it goes on as it was,
   *  the water dragging on it, until it has been in a while and swims back */
  private loose(dt: number): void {
    // with motion reduced, straight back
    if (this.still) return this.swimBack();
    const top = -this.worldTop + SIZE / 2 + this.centre;
    const bottom = -this.worldTop + viewport.height - SIZE / 2 + this.centre;
    const side = viewport.width / 2 - SIZE / 2;
    for (let left = dt; left > 0; left -= STEP_MS) {
      const step = Math.min(STEP_MS, left);
      if (this.y < this.zero) {
        this.vy += GRAVITY * step;
        this.fell = this.time;
      } else if (this.time - this.fell >= SINK_MS) {
        return this.swimBack();
      } else {
        // the water, slowing it the faster it goes, by its pace as the step begins
        const keep = 1 / (1 + WATER_SLOW * Math.hypot(this.vx, this.vy) * step);
        this.vx *= keep;
        this.vy *= keep;
      }
      const wet = this.y >= this.zero;
      this.x += this.vx * step;
      this.y += this.vy * step;
      // the surface holds in one coming up slowly, swimming to it or overshooting it: only one fast enough jumps out
      if (wet && this.y < this.zero && this.vy > -JUMP_MIN) {
        this.y = this.zero;
        this.vy = 0;
      }
      // the view's edges stop it
      if (Math.abs(this.x) > side) {
        this.x = Math.sign(this.x) * side;
        this.vx = 0;
      }
      if (this.y < top || this.y > bottom) {
        this.y = Math.max(top, Math.min(bottom, this.y));
        this.vy = 0;
      }
    }
  }

  /** Swim the free peeb back to the course: from where it is off it, going on as it was, as a dive that far would
   *  go, following the course meanwhile. */
  private swimBack(): void {
    this.free = false;
    const [x, y] = [this.x - this.courseX, this.y - this.view];
    const ms = this.still ? 0 : courseMs(Math.hypot(x, y));
    this.back = { x, y, vx: this.vx - this.courseVX, vy: this.vy - this.courseV, start: this.time, ms };
  }

  /** Dive (or rise) to `metres`, calling `arrive` once the course is there, timed (and its passes placed) as a dive
   *  from `from` m wherever the course is now: one turned round mid-rise lands as a dive from there would */
  diveTo(metres: number, arrive?: () => void, from = this.metres): void {
    const to = this.zero + metres * PX_PER_METRE;
    this.passFrom = this.zero + from * PX_PER_METRE;
    const far = Math.abs(to - this.passFrom) || Math.abs(to - this.view);
    const { ms, ease } = to > this.passFrom
      ? stepped(far / PX_PER_METRE)
      : { ms: courseMs(far), ease: to === this.zero && this.view > to ? surfacing : easeDive };
    this.arrive = arrive;
    this.passes = [];
    this.steer(to, ms, ease);
    // each dive wanders its own way: a broad drift and a smaller weave, each to a random side, more often the
    // longer the dive and wider the deeper it goes (0.8x at 10 m, 2.6x at 100 m, at most 3x)
    const most = 1 + Math.floor(ms / 1500);
    const wide = Math.min(3, 0.6 + Math.abs(to - this.from) / PX_PER_METRE / 50);
    const side = (): number => (Math.random() < 0.5 ? -1 : 1);
    this.wander = [
      [side() * wide * (8 + Math.random() * 16), 1 + Math.floor(Math.random() * Math.min(2, most))],
      [side() * wide * (3 + Math.random() * 9), 2 + Math.floor(Math.random() * most)],
    ];
  }

  /** Call `then` once the course has ended: at the next frame if it has, else when the dive under way ends. */
  settled(then: () => void): void {
    this.waiting.push(then);
  }

  /** Call `then` once the dive is as far on as a dive from its `from` would be at `metres`; a new dive forgets
   *  it. */
  passing(metres: number, then: () => void): void {
    this.passes.push([this.zero + metres * PX_PER_METRE, then]);
  }

  /** Put the peeb at `metres` at once, with no dive: for a dive picked back up after a reload. */
  jumpTo(metres: number): void {
    this.held = this.arrive = undefined;
    this.free = false;
    this.view = this.y = this.zero + metres * PX_PER_METRE;
    this.x = this.courseV = this.back.ms = 0;
    this.passes = [];
    this.steer(this.y, 0);
  }

  /** Spin the peeb `turns` times round over `ms`, either way at random, eased in and out, whatever else it is doing
   *  but hanging. */
  spin(turns: number, ms: number): void {
    // held, it hangs as it is: a spin would turn it off the point held
    if (this.still || this.held) return;
    const way = Math.random() < 0.5 ? -1 : 1;
    this.peeb.animate([{ rotate: "0turn" }, { rotate: `${way * turns}turn` }], { duration: ms, easing: "ease-in-out" });
  }

  /** Think while `on`: a wait, then a random run of THOUGHTS, never one twice in a row; the one under way finishes
   *  once it stops. */
  think(on: boolean): void {
    this.thinking = on && !this.still;
  }

  private thinkOf(name: string): void {
    this.thought = undefined;
    if (!this.thinking || this.held) return;
    const [frames, ms] = THOUGHTS[name]!;
    this.thought = this.peeb.animate(frames.map((f) => ({ easing: "ease-in-out", ...f })),
      { duration: ms * (0.75 + Math.random() * 0.5) });
    const next = Object.keys(THOUGHTS).filter((n) => n !== name);
    this.thought.onfinish = () => this.thinkOf(next[Math.floor(Math.random() * next.length)]!);
  }

  /** Set the course from where it is now to `to` over `ms`, as `ease` says. */
  private steer(to: number, ms: number, ease = easeDive): void {
    this.from = this.view;
    this.v0 = this.courseV;
    this.to = to;
    this.ms = this.still ? 0 : ms;
    this.ease = ease;
    this.start = this.time;
    this.wander = [];
  }

  private readonly frame = (now: number): void => {
    const dt = this.last ? Math.min(50, now - this.last) : 16;
    this.last = now;
    requestAnimationFrame(this.frame);
    // a browser can give two frames one time: a pace over no time is no number, and would stay so
    if (dt <= 0) return;
    this.time += dt;
    const t = this.time;
    const p = this.ms ? Math.min(1, (t - this.start) / this.ms) : 1;
    const e = this.ease(p);
    const [was, wasX] = [this.view, this.courseX];
    // landed exactly at `to`, so a peeb resting on it is never a hair off
    this.view = p === 1 ? this.to : this.from + (this.to - this.from) * e + this.v0 * this.ms * p * (1 - p) ** 2;
    this.courseV = (this.view - was) / dt;
    this.courseX = this.wander.reduce((x, [px, n]) => x + px * Math.sin(n * Math.PI * e), 0);
    this.courseVX = (this.courseX - wasX) / dt;
    // the view follows the course, not the bob, the waves or a drag, so the sky and sea hold still; it keeps the
    // course on the line the peeb floats at on the surface, so the page around it sits the same at every depth
    const camera = Math.max(0, Math.min(this.view - this.zero, this.height - viewport.height));
    const shift = this.waterline - this.zero;
    if (shift !== this.shift) {
      // the sky and its snow reaching up (or cut back) to the screen's top again
      this.shift = shift;
      this.world.style.setProperty("--sky-top", `${-shift}px`);
    }
    this.worldTop = shift - camera;
    this.world.style.transform = `translate3d(0, ${this.worldTop.toFixed(2)}px, 0)`;

    // the peeb: held, free, or on the course
    const prev = this.y;
    const prevX = this.x;
    if (this.held) this.hang(dt);
    else if (this.free) this.loose(dt);
    else {
      // on the course, or swimming back to it: its way off the course, and how far its pace still carries it on
      // through the water's drag, eased away as a dive would go
      const b = this.back;
      const q = b.ms ? Math.min(1, (t - b.start) / b.ms) : 1;
      const left = 1 - easeDive(q);
      const k = WATER_SLOW * Math.hypot(b.vx, b.vy);
      const carry = k ? Math.log1p(k * (t - b.start)) / k : t - b.start;
      this.x = this.courseX + (b.x + b.vx * carry) * left;
      this.y = this.view + (b.y + b.vy * carry) * left;
    }
    // smoothed as the hand's pace is, over the pointer's uneven moves, so one let go keeps the pace it was thrown at
    if (!this.free) {
      this.vx += ((this.x - prevX) / dt - this.vx) * 0.2;
      this.vy += ((this.y - prev) / dt - this.vy) * 0.2;
    }
    // up through the surface fast enough, let be, it jumps out, at most JUMP_MAX px high, and falls back in
    if (!this.held && prev > this.zero && this.y <= this.zero && this.vy < -JUMP_MIN) {
      this.vy = Math.max(this.vy, -Math.sqrt(2 * GRAVITY * JUMP_MAX));
      this.free = true;
      // still on the waterline, not yet in the air: as one let go, so it goes on up rather than swimming back
      this.fell = this.time;
    }
    // at rest: let be, and on the course once it has ended, swum back to it
    const resting = !this.held && !this.free && p === 1 && t - this.back.start >= this.back.ms;
    this.sinker.classList.toggle("held", !!this.held);
    // thinking starts with a wait, and again once let go
    if (this.thinking && !this.thought && !this.held) this.thinkOf("wait");
    // each pass as the dive gets as far on as a dive from `passFrom` would be there
    this.progress = p === 1 ? 1 : e;
    const span = this.to - this.passFrom;
    if (this.passes.length) {
      const due = this.passes.filter(([y]) => p === 1 || (span && this.progress >= (y - this.passFrom - 0.5) / span));
      this.passes = this.passes.filter((pass) => !due.includes(pass));
      for (const [, call] of due) call();
    }
    if (p === 1 && this.arrive) {
      const arrive = this.arrive;
      this.arrive = undefined;
      arrive();
    }
    // one at a time: one that starts a dive holds the rest back until that dive ends too
    while (this.waiting.length && this.time - this.start >= this.ms) this.waiting.shift()!();
    const wet = this.y >= this.zero;
    // a splash as it falls into the water, and as it comes up through the surface fast enough to jump out
    if ((prev < this.zero && wet) || (prev > this.zero && this.y <= this.zero && this.vy < -JUMP_MIN)) {
      this.splashed();
      if (!this.still) this.world.append(effect("splash", this.x, this.zero));
    }

    // the sway grows with speed and eases back as it slows; the bob (and its drift) fades in once it has stopped
    // its pace through the water any way, across as much as down
    const speed = Math.min(1, Math.sqrt(Math.hypot(this.x - prevX, this.y - prev) / dt / FULL_PACE));
    this.speed = wet ? speed : 0;
    const k = 1 - Math.exp(-dt / 250);
    // out of the water (a jump) it keeps the rock it left with, rather than going flat in the air
    // held, it sways and bobs about the hang in the water as it does anywhere there, and only hangs in the air
    if (wet || this.still) this.sway += ((wet && !this.still ? REST_SWAY + 16 * speed : 0) - this.sway) * k;
    this.bob += ((wet && (resting || this.held) && !this.still ? REST_BOB : 0) - this.bob) * k;
    // let go, it turns on as it was turning through the air; in the water that slows and it rights itself, slowly,
    // the nearest way round
    if (!this.held) {
      this.tilt = wrap(this.tilt + this.turning * dt);
      this.turning *= Math.exp(-dt * (wet ? 1 / 150 : DAMP / 4));
      if (wet) this.tilt -= this.tilt * (1 - Math.exp(-dt / RIGHTING_MS));
    }
    this.float += ((resting ? 1 : 0) - this.float) * k;
    if (speed > 0.3 && t - this.lastBubble > 90) this.bubble();

    // the sea, drawn only while the surface is on screen; at it, the peeb rides the near waves; the waves keep to
    // the wall clock (seconds since 1970), so a visit back finds them as far on as the time away
    const seconds = this.still ? 0 : Date.now() / 1000;
    const onScreen = this.worldTop + this.zero + SURFACE_BELOW > 0;
    if (onScreen && now - this.waved >= WAVES_MS) {
      this.waved = now;
      this.surf.draw(seconds);
    }
    this.snow.classList.toggle("off", !onScreen);
    flyLanterns(onScreen);
    const afloat = Math.max(0, 1 - Math.abs(this.y - this.zero) / 40);
    const ride = afloat && onScreen ? afloat * this.float * this.surf.heightAt(this.x, seconds) : 0;
    const drift = SURFACE_DRIFT * Math.exp(-Math.max(0, this.y - this.zero) / PX_PER_METRE / DRIFT_METRES);
    const moving = wobble(t, this.sway, this.bob, drift);
    let y = this.y - ride + moving.y;
    let x = this.x + moving.x;
    if (this.held) {
      // held, its sway turns it about the point held, not its centre, so that point keeps to the hand
      const [ax, ay] = this.offHand(this.tilt);
      const [bx, by] = this.offHand(this.tilt + (moving.turn * Math.PI) / 180);
      x += bx - ax;
      y += by - ay;
    }
    this.drawn = { x, y: y - this.centre, turn: moving.turn + (this.tilt * 180) / Math.PI };
    this.sinker.style.transform = `translate3d(${x.toFixed(2)}px, ${(y - SIZE * (1 - this.below)).toFixed(2)}px, 0) `
      + `rotate(${this.drawn.turn.toFixed(2)}deg)`;
    this.showLanes(camera);
    this.darken(seconds);
    this.turnBlue();
    const shown = String(Math.round(this.metres));
    if (this.reading.data !== shown) {
      this.marks.get(this.reading.data)?.classList.remove("hidden");
      this.marks.get(shown)?.classList.add("hidden");
      this.reading.data = shown;
    }
  };

  /** Let a bubble go from the peeb. It rises at most to the waterline (less its own radius, grown), over a time to
   *  match, so it keeps its pace; none starts with no room left under it, nor out of the water. */
  bubble(): void {
    const from = this.y - SIZE * (0.8 - this.below);
    const rise = Math.min(90, from - this.zero - 9);
    if (this.still || rise <= 8 || this.peeb.style.visibility === "hidden") return;
    this.lastBubble = this.time;
    const bubble = effect("bubble", this.x + (Math.random() - 0.5) * 32, from);
    bubble.style.setProperty("--rise", `${rise.toFixed(1)}px`);
    bubble.style.animationDuration = `${((1.6 * rise) / 90).toFixed(2)}s`;
    this.world.append(bubble);
  }

  /** Close the dark in round the peeb's light, wherever it is on the screen. */
  private darken(seconds: number): void {
    const top = (-this.worldTop - this.zero) / PX_PER_METRE;
    this.shade.draw(top, seconds, viewport.width / 2 + this.drawn.x, this.worldTop + this.drawn.y);
  }

  /** Turn the peeb the water's blue as it goes under, all the way once its top is, and no more however deep. */
  private turnBlue(): void {
    const share = Math.max(0, Math.min(1, (this.y - this.zero) / (SIZE * (1 - this.below))));
    const values = blueing(share);
    if (values === this.blued) return;
    this.blued = values;
    this.blue.setAttribute("values", values);
    this.peeb.style.filter = share ? "url(#in-water)" : "";
  }

  /** Put on the page the lanes near the view, each as far on as the clock says, and take off the rest. */
  private showLanes(camera: number): void {
    let next: Node = this.lanesEnd;
    for (let i = this.lanes.length - 1; i >= 0; i--) {
      const lane = this.lanes[i]!;
      const near = lane.y > camera - LANE_REACH && lane.y < camera + viewport.height + LANE_REACH;
      if (near && !lane.node) this.world.insertBefore(lane.node = school(i, lane, this.peeb), next);
      if (!near && lane.node) {
        lane.node.remove();
        lane.node = undefined;
      }
      if (lane.node) next = lane.node;
    }
  }
}

// a bubble or splash ring at x px from the centre and y px down the world; gone once its CSS animation ends
function effect(cls: string, x: number, y: number): HTMLElement {
  const node = div(cls);
  node.style.left = `calc(50% + ${x.toFixed(1)}px)`;
  node.style.top = `${y.toFixed(1)}px`;
  node.style.setProperty("--s", (0.5 + Math.random() * 0.8).toFixed(2));
  node.addEventListener("animationend", () => node.remove());
  return node;
}

// lane number `lane`'s schools crossing the screen one after another at its own pace: which crossing is under way,
// and how far along, is the time since 1970 over that pace, so time away (or off the page) moves it only that far
function school(lane: number, { y, metres, secs, phase }: Lane, diver: HTMLElement): HTMLElement {
  const node = div("school");
  const shoal = div("shoal");
  node.append(shoal);
  const crossings = (): number => Date.now() / 1000 / secs + phase;
  node.style.top = `${y.toFixed(0)}px`;
  node.style.animationDuration = `${secs}s`;
  node.style.animationDelay = `${(-(crossings() % 1) * secs).toFixed(2)}s`;
  const seed = (nudge = 0): number => Math.imul(lane + 1, 0x9e3779b1) ^ Math.floor(crossings() + nudge);
  dress(node, shoal, seeded(seed()), diver, metres);
  // a crossing ends off screen, where the next school is drawn from its own number (nudged: the event may run early);
  // the weave's and wiggles' own loops bubble up here too, and are not crossings
  node.addEventListener("animationiteration", (e) => {
    if (e.target !== node) return;
    dress(node, shoal, seeded(seed(0.01)), diver, metres);
  });
  // the diver has put on this school's emote: the same crossing again, as another
  node.addEventListener("redress", () => dress(node, shoal, seeded(seed()), diver, metres));
  return node;
}

/** one of `list`, drawn from `random` */
const pick = <T>(list: readonly T[], random: () => number): T => list[Math.floor(random() * list.length)]!;

// one crossing's group, `metres` deep: mostly a school of peebs, else, once deep enough, a drift of
// ITEMS; all of it drawn from `random`, the weave and wiggles placed by the clock
function dress(
  node: HTMLElement, shoal: HTMLElement, random: () => number, diver: HTMLElement, metres: number,
): void {
  node.classList.toggle("leftward", random() < 0.5);
  shoal.replaceChildren();
  // the last item reached, alone: never one from higher up
  const item = random() < ITEM_SHARE ? ITEMS.filter(([from]) => metres >= from).at(-1)?.[1] : undefined;
  swarm(node, shoal, random, diver, item);
}

// a crossing's course, for a group `span` px wide: a slant of up to RISE px, weaving
function course(node: HTMLElement, shoal: HTMLElement, random: () => number, span: number): void {
  const rise = (random() * 2 - 1) * RISE;
  node.style.width = `${span.toFixed(0)}px`;
  node.style.setProperty("--span", `${span.toFixed(0)}px`);
  node.style.setProperty("--rise", `${rise.toFixed(0)}px`);
  // tilted along its slant, which runs a screen and its own width; a leftward school runs it backwards, so up
  shoal.style.setProperty("--tilt", `${((Math.atan2(rise, viewport.width + span) * 180) / Math.PI).toFixed(1)}deg`);
  shoal.style.setProperty("--weave", `${(6 + random() * 28).toFixed(0)}px`);
  // the weave runs there and back, so its loop is twice its duration
  const weave = 2.5 + random() * 4;
  shoal.style.animationDuration = `${weave}s`;
  shoal.style.animationDelay = `${(-((Date.now() / 1000 + random() * 2 * weave) % (2 * weave))).toFixed(2)}s`;
}

// a group 2 to 8 strong: `item`, at times ten, or else peebs of one emote (never the diver's nor the artist's)
function swarm(
  node: HTMLElement, shoal: HTMLElement, random: () => number, diver: HTMLElement, item?: string,
): void {
  const now = Date.now() / 1000;
  const { file } = pick(PEEBS.filter((p) => p.section !== "Artist" && p.file !== diver.dataset.file), random);
  // most schools small, big ones rare: past two thirds of the way up about 1 in 8, past five sixths 1 in 16
  const near = random() ** 3;
  const size = (FISH_MIN + near * (FISH_MAX - FISH_MIN)) * (item ? ITEM_SCALE : 1);
  const ten = item && random() < TEN_PULL;
  // a ten bunched up close, a small cloud of them
  const gap = size * (ten ? 0.4 : 0.6 + random() * 0.9);
  const spread = ten ? size * 2 : 10 + random() * 50;
  // each peeb past two joins at worse odds than the last: 4 is common (23%), 8 rare (0.4%)
  let n = 2;
  while (n < 8 && random() < 0.75 - (n - 2) * 0.12) n++;
  if (ten) n = 10;
  course(node, shoal, random, (n - 1) * gap + size * 1.6);
  // the smaller, the farther off: dimmer, and each peeb within 3% of its school's; items clearer, to be told apart
  const opacity = 0.34 + near * 0.36 + (item ? 0.25 : 0);
  // a wiggle runs there and back, so its loop is twice its duration; items only rock slowly
  const wiggle = (0.6 + random() * 0.6) * (item ? 3 : 1);
  const hatted = random() < HATTED;
  for (let i = 0; i < n; i++) {
    // each its own hat, not the emote's usual one
    const hat = hatted ? randomHat(random) : null;
    const one = item ? itemNode(item, hat) : peebNode(file, false, hat);
    one.style.left = `${(i * gap + random() * size * 0.5).toFixed(0)}px`;
    one.style.top = `${((random() - 0.5) * spread).toFixed(0)}px`;
    one.style.width = `${(size * (0.8 + random() * 0.4)).toFixed(0)}px`;
    one.style.opacity = (opacity + (random() * 2 - 1) * 0.03).toFixed(3);
    one.style.animationDuration = `${wiggle}s`;
    one.style.animationDelay = `${(-((now + random() * 2 * wiggle) % (2 * wiggle))).toFixed(2)}s`;
    shoal.append(one);
  }
}
