import { PEEBS, peebSrc } from "./peebs.js";
import { seeded } from "../game/random.js";
import { Surface } from "./surface.js";

const PX_PER_METRE = 20;
const SIZE = 64; // the peeb's width and height
const BELOW = 0.3; // the share of the peeb, up from its bottom, under its depth line: afloat, under the waterline
const SWAY_MS = 850; // one back-and-forth
const BOB_MS = 1800; // one bob up and down at rest
const DRIFT_MS = 3100; // one drift left and right at rest, out of step with the bob so it wanders
const DRIFT_METRES = 100; // the depth at which the drift is down to about a third: stiller the deeper
const DARK_METRES = 60; // the depth at which the dark round the peeb is about two thirds closed in

type Ease = (t: number) => number;
const easeIn: Ease = (t) => t * t;
const easeInOut: Ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
// slow, fast, slow, but (unlike easeInOut's cube) under way from the first frame: a sine eased in and out, with a
// little of a steady pace mixed in so it never quite stands still
const DIVE_PACE = 0.2;
const easeDive: Ease = (t) => DIVE_PACE * t + (1 - DIVE_PACE) * (1 - Math.cos(Math.PI * t)) / 2;
// a rise to the surface speeds up all the way (a sine eased in, ending at pi/2 its average pace), so it leaves the
// water at speed and jumps: as high as that speed throws it against GRAVITY (px/ms²), at most JUMP_MAX px
const surfacing: Ease = (t) => 1 - Math.cos((Math.PI / 2) * t);
const EXIT_PACE = Math.PI / 2;
const GRAVITY = 0.004;
const JUMP_MAX = 100;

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

// schools of little peebs crossing the water, the first SCHOOL_TOP px under 0 m, then about every SCHOOL_GAP px
const SCHOOL_TOP = 160;
const FISH_MIN = 11; // a school's peebs' smallest and largest width, px
const FISH_MAX = 24;
const SCHOOL_GAP = 230;
/** the most a school climbs or sinks crossing the screen */
const RISE = 160;
/** px past the screen's top and bottom that a lane of schools stays on the page; past that it is taken off */
const LANE_REACH = 600;

/** a lane of schools: its height down the world and its pace, its schools on the page only while near the view */
interface Lane {
  y: number;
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
  private readonly water = div("water");
  private readonly sinker = div("sinker");
  /** the peeb diving, as the emote the page gives wear() */
  readonly peeb = document.createElement("img");
  /** the depth readout, kept current each frame: the page places it (main.ts puts it on the left) */
  readonly depth = div("depth");
  private readonly reading = document.createTextNode("0");
  /** the depth marks by their metres, the one the readout shows hidden so the two never sit together */
  private readonly marks = new Map<string, HTMLElement>();
  // halfway down the screen it was built in, as style.css's --waterline; a resize since shifts the world to keep it
  // halfway (`shift`)
  private readonly surface = Math.round(innerHeight * 0.5);
  private shift = 0;
  /** where 0 m is: depths, marks and the dives all count from here */
  private readonly zero = this.surface;
  private readonly height: number;
  private readonly still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the move under way: base y (no sway or bob) eased from `from` to `to` over `ms`
  private from = 0;
  private to = 0;
  private start = 0;
  private ms = 0;
  private ease = easeInOut;
  // its drift sideways: from the x it started at back to the middle, wandering on the way as `wander` says, each
  // [px out, curves] a curve of that many swings (out and back, so it ends in the middle too)
  private fromX = 0;
  private wander: [number, number][] = [];
  private x = 0;
  /** called once when the move under way arrives */
  private arrive: (() => void) | undefined;
  /** called once when the peeb next comes to rest (`settled`), whichever move gets it there */
  private waiting: (() => void)[] = [];
  /** each [y, call] called once the move under way takes the peeb down past y (`passing`) */
  private passes: [number, () => void][] = [];
  /** a drop-in is waiting on the move under way: another emote picked meanwhile only swaps the picture */
  private dropping = false;
  private y = -SIZE;
  private last = 0;
  private sway = 0;
  private bob = 0;
  private lastBubble = 0;
  /** ms of motion so far: the clock the dive, sway and bob move by */
  private time = 0;
  /** how fast the peeb moves through the water, 0 at rest to 1 at a full dive's pace: the dive's sound follows it */
  speed = 0;
  /** called as the peeb lands in the water or comes back up to the surface: the page sounds the splash */
  splashed = (): void => undefined;
  private readonly surf: Surface;
  /** the dark closing in on the peeb, its light, the deeper it goes */
  private readonly shade = div("shade");
  private shaded = "";
  private readonly lanes: Lane[] = [];
  /** where the lanes go among the world's layers: each before this */
  private readonly lanesEnd = document.createComment("schools");

  constructor(maxMetres: number) {
    const s = this.surface;
    this.surf = new Surface(s);
    // water on a screen past the deepest dive (the tallest window), so the view follows the peeb all the way down
    this.height = this.zero + maxMetres * PX_PER_METRE + screen.height;
    this.world.style.height = `${this.height}px`;
    this.world.style.setProperty("--surface", `${s}px`);

    this.water.style.background = depthGradient([
      [0, "#1d3f61"], [4, "#173452"], [20, "#11263e"], [maxMetres, "#0f2237"],
    ]);
    this.sky.append(this.skyArt);
    this.world.append(this.sky, this.water, this.surf.back, this.lanesEnd);
    // none when motion is reduced: a school that cannot swim would only hang there; each lane's height and pace
    // come from its number, so every visit has the same lanes
    for (let lane = 0, y = this.zero + SCHOOL_TOP; !this.still && y < this.height - 40; lane++) {
      const random = seeded(lane);
      this.lanes.push({ y, secs: 14 + random() * 32, phase: random() });
      y += SCHOOL_GAP * (0.7 + random());
    }
    for (let m = 10; this.zero + m * PX_PER_METRE < this.height; m += 10) {
      const mark = div("mark", `${m} m`);
      mark.style.top = `${this.zero + m * PX_PER_METRE}px`;
      this.world.append(mark);
      this.marks.set(String(m), mark);
    }
    this.depth.append(this.reading, div("depth-unit", "m"));
    this.peeb.alt = "";
    this.peeb.draggable = false;
    this.sinker.append(this.peeb);
    this.world.append(this.sinker, this.surf.front, div("snow"));
    this.element.append(this.world, this.shade);

    // dropped in at once from above the screen, so a dive picked back up (jumpTo) can still put it elsewhere
    this.move(this.zero, 900, easeIn);
    requestAnimationFrame(this.frame);
  }

  /** How deep the peeb is now, in metres (0 at the surface and above it). */
  get metres(): number {
    return Math.max(0, (this.y - this.zero) / PX_PER_METRE);
  }

  /** dive as emote `file`: a school of it swimming now is drawn again as another */
  wear(file: string): void {
    this.peeb.src = peebSrc(file);
    for (const fish of this.world.querySelectorAll(`.shoal img[src="${peebSrc(file)}"]:first-child`)) {
      fish.closest(".school")!.dispatchEvent(new Event("redress"));
    }
  }

  /** Drop the peeb in from above the screen, splashing down at the waterline: at the start, and for a new emote. One
   *  picked mid-move hides the old one, the view still following it, and drops in once that move ends. */
  dropIn(): void {
    this.peeb.style.visibility = "hidden";
    if (this.dropping) return;
    this.dropping = true;
    this.settled(() => {
      this.dropping = false;
      this.peeb.style.visibility = "";
      this.y = -SIZE;
      this.move(this.zero, 900, easeIn);
    });
  }

  /** Dive (or rise) to `metres`, calling `arrive` there: at once if the peeb is there already. */
  diveTo(metres: number, arrive?: () => void): void {
    const to = this.zero + metres * PX_PER_METRE;
    const rise = to === this.zero ? this.y - to : 0;
    const riseMs = to === this.y ? 0 : 900 + Math.min(4200, Math.abs(to - this.y) * 1.4);
    // the jump: thrown up at the pace it left the water, falling back under GRAVITY, a capped one thrown softer
    const height = rise > 0 ? Math.min(JUMP_MAX, (EXIT_PACE * rise / riseMs) ** 2 / (2 * GRAVITY)) : 0;
    const speed = Math.sqrt(2 * GRAVITY * height);
    const flight = (2 * speed) / GRAVITY;
    const ms = riseMs + flight;
    this.move(to, ms, !height ? easeDive : (t) => {
      const at = t * ms;
      if (at <= riseMs) return surfacing(at / riseMs);
      const flown = at - riseMs;
      return 1 + (speed * flown - (GRAVITY * flown ** 2) / 2) / rise;
    });
    // each dive wanders its own way: a broad drift and a smaller weave, each to a random side, more often the
    // longer the dive and wider the deeper it goes (0.8x at 10 m, 2.6x at 100 m, at most 3x)
    const most = 1 + Math.floor(ms / 1500);
    const wide = Math.min(3, 0.6 + Math.abs(to - this.y) / PX_PER_METRE / 50);
    const side = (): number => (Math.random() < 0.5 ? -1 : 1);
    this.wander = [
      [side() * wide * (8 + Math.random() * 16), 1 + Math.floor(Math.random() * Math.min(2, most))],
      [side() * wide * (3 + Math.random() * 9), 2 + Math.floor(Math.random() * most)],
    ];
    this.arrive = arrive;
  }

  /** Call `then` once the peeb is at rest: at the next frame if it is already, else when the move under way ends. */
  settled(then: () => void): void {
    this.waiting.push(then);
  }

  /** Call `then` once the move under way takes the peeb down past `metres`; a new move forgets it. */
  passing(metres: number, then: () => void): void {
    this.passes.push([this.zero + metres * PX_PER_METRE, then]);
  }

  /** Put the peeb at `metres` at once, with no dive: for a dive picked back up after a reload. */
  jumpTo(metres: number): void {
    this.y = this.zero + metres * PX_PER_METRE;
    this.move(this.y, 0, easeInOut);
  }

  /** Spin the peeb `turns` times round over `ms`, either way at random, eased in and out, whatever else it is doing. */
  spin(turns: number, ms: number): void {
    if (this.still) return;
    const way = Math.random() < 0.5 ? -1 : 1;
    this.peeb.animate([{ rotate: "0turn" }, { rotate: `${way * turns}turn` }], { duration: ms, easing: "ease-in-out" });
  }

  private move(to: number, ms: number, ease: Ease): void {
    this.arrive = undefined;
    this.passes = [];
    this.from = this.y;
    this.to = to;
    this.ms = this.still ? 0 : ms;
    this.ease = ease;
    this.start = this.time;
    this.fromX = this.x;
    this.wander = [];
  }

  private readonly frame = (now: number): void => {
    const dt = this.last ? Math.min(50, now - this.last) : 16;
    this.last = now;
    requestAnimationFrame(this.frame);
    this.time += dt;
    const t = this.time;
    const p = this.ms ? Math.min(1, (t - this.start) / this.ms) : 1;
    const prev = this.y;
    const e = this.ease(p);
    this.y = this.from + (this.to - this.from) * e;
    // the wander done with the move's way there, so a jump past its end goes straight up
    const w = Math.min(1, e);
    this.x = this.wander.reduce((x, [px, n]) => x + px * Math.sin(n * Math.PI * w), this.fromX * (1 - w));
    for (const pass of this.passes.filter(([y]) => this.y >= y - 0.5)) {
      this.passes.splice(this.passes.indexOf(pass), 1);
      pass[1]();
    }
    if (p === 1 && this.arrive) {
      const arrive = this.arrive;
      this.arrive = undefined;
      arrive();
    }
    // one at a time: one that starts a move holds the rest back until that move ends too
    while (this.waiting.length && this.time - this.start >= this.ms) this.waiting.shift()!();
    const wet = this.y >= this.zero;
    // a splash as it drops in from above, and as it comes back up to the surface from below
    if ((prev < this.zero && wet) || (prev > this.zero + 0.5 && this.y <= this.zero + 0.5)) {
      this.splashed();
      if (!this.still) this.world.append(effect("splash", 0, this.surface));
    }

    // the sway grows with speed and eases back as it slows; the bob (and its drift) fades in once it has stopped
    const speed = Math.min(1, Math.sqrt(Math.abs(this.y - prev) / dt / 0.8));
    this.speed = wet ? speed : 0;
    const k = 1 - Math.exp(-dt / 250);
    // out of the water (a jump) it keeps the rock it left with, rather than going flat in the air
    if (wet || this.still) this.sway += ((wet && !this.still ? 3 + 16 * speed : 0) - this.sway) * k;
    this.bob += ((wet && p === 1 && !this.still ? 4 : 0) - this.bob) * k;
    // a bubble rises at most to the waterline (less its own radius, grown), over a time to match, so it keeps its
    // pace; none starts with no room left under it
    const from = this.y - SIZE * (0.8 - BELOW);
    const rise = Math.min(90, from - this.surface - 9);
    if (wet && speed > 0.3 && rise > 8 && t - this.lastBubble > 90 && this.peeb.style.visibility !== "hidden") {
      this.lastBubble = t;
      const bubble = effect("bubble", this.x + (Math.random() - 0.5) * 32, from);
      bubble.style.setProperty("--rise", `${rise.toFixed(1)}px`);
      bubble.style.animationDuration = `${((1.6 * rise) / 90).toFixed(2)}s`;
      this.world.append(bubble);
    }

    // the sea, drawn only while the surface is on screen; at it, the peeb rides the near waves; the waves keep to
    // the wall clock (seconds since 1970), so a visit back finds them as far on as the time away
    const seconds = this.still ? 0 : Date.now() / 1000;
    const onScreen = this.y - this.surface < innerHeight;
    if (onScreen) this.surf.draw(seconds);
    const afloat = Math.max(0, Math.min(1, 1 - (this.y - this.zero) / 40));
    const ride = afloat && onScreen ? afloat * this.surf.heightAt(0, seconds) : 0;
    const swing = Math.sin((t / SWAY_MS) * 2 * Math.PI);
    const y = this.y - ride + this.bob * Math.sin((t / BOB_MS) * 2 * Math.PI);
    const drift = 0.75 * Math.exp(-Math.max(0, this.y - this.zero) / PX_PER_METRE / DRIFT_METRES);
    const x = this.x + this.sway * 0.6 * swing + this.bob * drift * Math.sin((t / DRIFT_MS) * 2 * Math.PI);
    this.sinker.style.transform = `translate3d(${x.toFixed(2)}px, ${(y - SIZE * (1 - BELOW)).toFixed(2)}px, 0) `
      + `rotate(${(this.sway * swing).toFixed(2)}deg)`;
    // the view follows the dive, not the bob or the waves under the peeb, so the sky and sea hold still; it keeps the
    // peeb on the line it floats at on the surface, so the page around it sits the same at every depth
    const camera = Math.max(0, Math.min(this.y - this.zero, this.height - innerHeight));
    const shift = Math.round(innerHeight * 0.5) - this.surface;
    if (shift !== this.shift) {
      // the sky reaching up (or cut back) to the screen's top again
      this.shift = shift;
      this.sky.style.top = `${-shift}px`;
      this.sky.style.height = `${this.surface + shift}px`;
    }
    this.world.style.transform = `translate3d(0, ${(shift - camera).toFixed(2)}px, 0)`;
    this.showLanes(camera);
    this.darken(Math.max(0, this.y - this.zero) / PX_PER_METRE);
    const shown = String(Math.max(0, Math.round((this.y - this.zero) / PX_PER_METRE)));
    if (this.reading.data !== shown) {
      this.marks.get(this.reading.data)?.classList.remove("hidden");
      this.marks.get(shown)?.classList.add("hidden");
      this.reading.data = shown;
    }
  };

  /** Close the dark in round the peeb for `metres` deep, and dim the peeb a little with it. */
  private darken(metres: number): void {
    const deep = 1 - Math.exp(-metres / DARK_METRES);
    const shaded = deep.toFixed(3);
    if (shaded === this.shaded) return;
    this.shaded = shaded;
    // up to .75 dark, closing in from 520px to 220px
    this.shade.style.setProperty("--dark", (0.75 * deep).toFixed(3));
    this.shade.style.setProperty("--reach", `${Math.round(520 - 300 * deep)}px`);
    this.peeb.style.filter = `brightness(${(1 - 0.55 * deep).toFixed(3)})`;
  }

  /** Put on the page the lanes near the view, each as far on as the clock says, and take off the rest. */
  private showLanes(camera: number): void {
    let next: Node = this.lanesEnd;
    for (let i = this.lanes.length - 1; i >= 0; i--) {
      const lane = this.lanes[i]!;
      const near = lane.y > camera - LANE_REACH && lane.y < camera + innerHeight + LANE_REACH;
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
function school(lane: number, { y, secs, phase }: Lane, diver: HTMLImageElement): HTMLElement {
  const node = div("school");
  const shoal = div("shoal");
  node.append(shoal);
  const crossings = (): number => Date.now() / 1000 / secs + phase;
  node.style.top = `${y.toFixed(0)}px`;
  node.style.animationDuration = `${secs}s`;
  node.style.animationDelay = `${(-(crossings() % 1) * secs).toFixed(2)}s`;
  const seed = (nudge = 0): number => Math.imul(lane + 1, 0x9e3779b1) ^ Math.floor(crossings() + nudge);
  dress(node, shoal, seeded(seed()), diver);
  // a crossing ends off screen, where the next school is drawn from its own number (nudged: the event may run early);
  // the weave's and wiggles' own loops bubble up here too, and are not crossings
  node.addEventListener("animationiteration", (e) => {
    if (e.target !== node) return;
    dress(node, shoal, seeded(seed(0.01)), diver);
  });
  // the diver has put on this school's emote: the same crossing again, as another
  node.addEventListener("redress", () => dress(node, shoal, seeded(seed()), diver));
  return node;
}

// one crossing's school: one emote (never the diver's nor the artist's), 2 to 8 strong, crossing on a slant of up
// to RISE px and weaving; its size, spacing and weave drawn from `random`, the weave and wiggles placed by the clock
function dress(node: HTMLElement, shoal: HTMLElement, random: () => number, diver: HTMLImageElement): void {
  const now = Date.now() / 1000;
  node.classList.toggle("leftward", random() < 0.5);
  const kinds = PEEBS.map((p) => peebSrc(p.file))
    .filter((src, i) => PEEBS[i]!.section !== "Artist" && src !== diver.getAttribute("src"));
  const src = kinds[Math.floor(random() * kinds.length)]!;
  // most schools small, big ones rare: past two thirds of the way up about 1 in 8, past five sixths 1 in 16
  const size = FISH_MIN + random() ** 3 * (FISH_MAX - FISH_MIN);
  const gap = size * (0.6 + random() * 0.9);
  const spread = 10 + random() * 50;
  // each peeb past two joins at worse odds than the last: 4 is common (23%), 8 rare (0.4%)
  let n = 2;
  while (n < 8 && random() < 0.75 - (n - 2) * 0.12) n++;
  const span = (n - 1) * gap + size * 1.6;
  const rise = (random() * 2 - 1) * RISE;
  node.style.width = `${span.toFixed(0)}px`;
  // the smaller, the farther off: dimmer, and each peeb within 3% of its school's
  const opacity = 0.34 + ((size - FISH_MIN) / (FISH_MAX - FISH_MIN)) * 0.36;
  node.style.setProperty("--span", `${span.toFixed(0)}px`);
  node.style.setProperty("--rise", `${rise.toFixed(0)}px`);
  // tilted along its slant, which runs a screen and its own width; a leftward school runs it backwards, so up
  shoal.style.setProperty("--tilt", `${((Math.atan2(rise, innerWidth + span) * 180) / Math.PI).toFixed(1)}deg`);
  shoal.style.setProperty("--weave", `${(6 + random() * 28).toFixed(0)}px`);
  // the weave and the wiggles run there and back, so their loop is twice their duration
  const weave = 2.5 + random() * 4;
  shoal.style.animationDuration = `${weave}s`;
  shoal.style.animationDelay = `${(-((now + random() * 2 * weave) % (2 * weave))).toFixed(2)}s`;
  const wiggle = 0.6 + random() * 0.6;
  shoal.replaceChildren();
  for (let i = 0; i < n; i++) {
    const fish = document.createElement("img");
    fish.src = src;
    fish.alt = "";
    fish.draggable = false;
    fish.style.left = `${(i * gap + random() * size * 0.5).toFixed(0)}px`;
    fish.style.top = `${((random() - 0.5) * spread).toFixed(0)}px`;
    fish.style.width = `${(size * (0.8 + random() * 0.4)).toFixed(0)}px`;
    fish.style.opacity = (opacity + (random() * 2 - 1) * 0.03).toFixed(3);
    fish.style.animationDuration = `${wiggle}s`;
    fish.style.animationDelay = `${(-((now + random() * 2 * wiggle) % (2 * wiggle))).toFixed(2)}s`;
    shoal.append(fish);
  }
}
