// The New Year's event: lanterns floating across the sky, behind the waves. They go as the schools of peebs do
// (ocean.ts), on the wall clock and drawn from their crossing's number, but upright, slower and always rising.
import { box } from "../dom.js";
import { eventOn } from "../events.js";
import { seeded } from "../game/random.js";
import { viewport } from "../viewport.js";
import { picture } from "./peebs.js";

/** how many groups are in the sky at once, the farthest first */
const LANES = 6;
/** how long the farthest and the nearest take to cross, s, and how large they are, glow and all, px */
const SECS: [number, number] = [170, 85];
const SIZES: [number, number] = [26, 84];
/** the highest and lowest a group sets out, as shares of the sky down from its top, and the most it rises, px */
const HEIGHTS: [number, number] = [.16, .62];
const RISE: [number, number] = [40, 150];

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sky = box("lanterns");
/** The sky they cross. */
export const lanterns = (): HTMLElement => sky;

/** Fly them while `inView`, the sky on the screen, and the event is on; taken off, they are where the clock has them
 *  by the time they are back. None when motion is reduced, as the schools. */
export function flyLanterns(inView: boolean): void {
  const flying = inView && !still && eventOn("new years");
  if (flying === sky.hasChildNodes()) return;
  sky.replaceChildren(...(flying ? Array.from({ length: LANES }, (_, i) => group(i)) : []));
}

const between = ([from, to]: [number, number], share: number): number => from + (to - from) * share;

/** lane number `lane`'s groups, crossing one after another */
function group(lane: number): HTMLElement {
  const random = seeded(lane + 1);
  const near = lane / (LANES - 1);
  const secs = between(SECS, near) * (0.85 + random() * 0.3);
  const phase = random();
  const node = box("school", box("shoal"));
  // each lane's height a golden step on from the last's, so they never bunch up
  node.style.top = `${(between(HEIGHTS, (lane * 0.618 + 0.3) % 1) * 100).toFixed(1)}%`;
  const crossings = (): number => Date.now() / 1000 / secs + phase;
  node.style.animationDuration = `${secs.toFixed(2)}s`;
  node.style.animationDelay = `${(-(crossings() % 1) * secs).toFixed(2)}s`;
  const seed = (nudge = 0): number => Math.imul(lane + 1, 0x9e3779b1) ^ Math.floor(crossings() + nudge);
  dress(node, near, seeded(seed()));
  // the next group, drawn as this one ends off screen (nudged: the event may run early)
  node.addEventListener("animationiteration", (e) => {
    if (e.target === node) dress(node, near, seeded(seed(0.01)));
  });
  return node;
}

/** one crossing's group, 4 to 7 strong, all of it drawn from `random` */
function dress(node: HTMLElement, near: number, random: () => number): void {
  const shoal = node.firstElementChild as HTMLElement;
  const size = between(SIZES, near) * Math.min(1, Math.max(0.6, viewport.width / 1300));
  const leftward = random() < 0.5;
  node.classList.toggle("leftward", leftward);
  const count = 4 + Math.floor(random() * 4);
  const gap = size * (0.8 + random() * 0.6);
  const span = `${(gap * (count - 1) + size * 2).toFixed(0)}px`;
  node.style.width = span;
  node.style.setProperty("--span", span);
  // a leftward one runs its course backwards, so from the end of its slant up to the start: put that much higher
  const rise = between(RISE, random());
  node.style.setProperty("--rise", `${(leftward ? rise : -rise).toFixed(0)}px`);
  node.style.marginTop = `${(leftward ? -rise : 0).toFixed(0)}px`;
  shoal.style.setProperty("--tilt", "0deg");
  shoal.style.setProperty("--weave", `${(3 + random() * 7).toFixed(0)}px`);
  sway(shoal, 5 + random() * 4, random);
  shoal.replaceChildren(...Array.from({ length: count }, (_, i) => {
    const lantern = picture("./assets/new-year/lantern.webp", "lantern", false);
    lantern.style.left = `${(i * gap + random() * size * 0.5).toFixed(0)}px`;
    lantern.style.top = `${((random() - 0.5) * size * 1.8).toFixed(0)}px`;
    lantern.style.maxWidth = lantern.style.maxHeight = `${(size * (0.8 + random() * 0.4)).toFixed(0)}px`;
    // the farther, the dimmer
    lantern.style.opacity = between([0.55, 0.95], near).toFixed(2);
    sway(lantern, 2.6 + random() * 1.8, random);
    return lantern;
  }));
}

/** Set a there-and-back animation of `secs` each way going, wherever in it the clock has it. */
function sway(node: HTMLElement, secs: number, random: () => number): void {
  node.style.animationDuration = `${secs.toFixed(2)}s`;
  node.style.animationDelay = `${(-((Date.now() / 1000 + random() * 2 * secs) % (2 * secs))).toFixed(2)}s`;
}
