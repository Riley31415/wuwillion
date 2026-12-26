import { Rarity, TIERS } from "../data/tiers.js";

const SVG = "http://www.w3.org/2000/svg";
/** the curve's smoothing, in metres either side: a dive's totals come in steps of 5 */
const BLUR = 9;
/** the axis's end and its ticks' gap, in metres: a deeper total sits at the end */
const LAST = 600;
const TICK = 100;
/** the dot's run along the curve to your total, in metres a second, from when the screen starts to fade in */
const SPEED = 250;
/** the last metres of it, over which it slows to a stop */
const SLOWING = 40;
// each curve's ids are its own, so a curve fading out never lends its clip to the next
let made = 0;

/** How likely each total (in metres) is over `rounds` prompts, if each prompt's answer falls by the tiers' shares. */
function totals(rounds: number): number[] {
  // one prompt: [metres, share] for each rarity, the miss included
  const one = Object.values(TIERS).map((t): [number, number] => [t.metres, t.share]);
  let odds = [1];
  for (let r = 0; r < rounds; r++) {
    const next = new Array<number>(odds.length + TIERS[Rarity.Wuwillion].metres).fill(0);
    odds.forEach((p, total) => {
      for (const [metres, share] of one) next[total + metres]! += p * share;
    });
    odds = next;
  }
  return odds;
}

/** the share of dives, spread by `odds`, a total goes deeper than, half of those that tie it */
const deeperAt = (odds: number[], total: number): number =>
  odds.slice(0, total).reduce((sum, p) => sum + p, 0) + odds[total]! / 2;
const words = (share: number): string => `Deeper than ${Math.floor(share * 100)}% of divers`;

/** How a dive of `rounds` prompts did against the rest, in the end curve's words. */
export const deeperThan = (total: number, rounds: number): string => words(deeperAt(totals(rounds), total));

function svg<K extends keyof SVGElementTagNameMap>(
  tag: K, attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

/** The end's curve: how every dive of `rounds` prompts spreads by total, `total` marked on it, and the share of
 * dives it went deeper than. */
export function spread(total: number, rounds: number): HTMLElement {
  const odds = totals(rounds);
  const blur = odds.map((_, d) => Math.exp(-((d / BLUR) ** 2) / 2));
  const smooth = odds.map((_, x) => odds.reduce((sum, p, t) => sum + p * blur[Math.abs(x - t)]!, 0));
  const peak = Math.max(...smooth);
  const height = (x: number): number => smooth[Math.round(x)]! / peak;
  const end = Math.min(total, LAST);
  const ticks = Array.from({ length: LAST / TICK + 1 }, (_, i) => i * TICK);
  const id = `spread-${made++}`;

  // a 100-high box stretched to the plot: the lines keep their width however it stretches
  const plot = svg("svg", { viewBox: `0 0 ${LAST} 100`, preserveAspectRatio: "none", "aria-hidden": "true" });
  const line = smooth.slice(0, LAST + 1).map((_, x) => `${x},${(100 - 92 * height(x)).toFixed(2)}`).join(" L");
  const under = `M0,100 L${line} L${LAST},100 Z`;
  // a fade from the curve down to nothing, sea-blue under it all and gold under what you passed
  const fade = (name: string, color: string, opacity: number): SVGLinearGradientElement => {
    const g = svg("linearGradient", { id: `${id}-${name}`, x1: 0, y1: 0, x2: 0, y2: 1 });
    g.append(svg("stop", { offset: 0, style: `stop-color: ${color}; stop-opacity: ${opacity}` }),
      svg("stop", { offset: 1, style: `stop-color: ${color}; stop-opacity: 0` }));
    return g;
  };
  // everything left of the dot is gold: the gold copy shows only within this, which grows with the dot
  const passed = svg("rect", { x: 0, y: -10, width: 0, height: 120 });
  const clip = svg("clipPath", { id: `${id}-clip` });
  clip.append(passed);
  const defs = svg("defs", {});
  defs.append(fade("sea", "#9fdcf0", 0.35), fade("gold", "var(--gold)", 0.45), clip);
  const gold = svg("g", { "clip-path": `url(#${id}-clip)` });
  gold.append(svg("path", { d: under, fill: `url(#${id}-gold)` }),
    svg("path", { d: `M${line}`, class: "spread-curve spread-passed" }));
  const mark = svg("line", { x1: 0, y1: 100, x2: 0, y2: 100, class: "spread-mark" });
  plot.append(defs,
    svg("path", { d: under, fill: `url(#${id}-sea)` }),
    svg("path", { d: `M${line}`, class: "spread-curve" }),
    gold,
    svg("line", { x1: 0, y1: 100, x2: LAST, y2: 100, class: "spread-base" }),
    mark);

  const at = (x: number): string => `${((x / LAST) * 100).toFixed(2)}%`;
  const dot = document.createElement("div");
  // below the median the label sits up-left, toward the empty shallows, and at the axis's end, to stay on the page
  dot.className = deeperAt(odds, total) < 0.5 || end > LAST * 0.85 ? "spread-you left" : "spread-you";
  const area = document.createElement("div");
  area.className = "spread-plot";
  area.append(plot, dot);
  const axis = document.createElement("div");
  axis.className = "spread-axis";
  for (const x of ticks) {
    const tick = document.createElement("span");
    tick.style.left = at(x);
    tick.textContent = x < LAST ? String(x) : `${x}+`;
    axis.append(tick);
  }
  const said = document.createElement("div");
  said.className = "spread-said";
  const node = document.createElement("div");
  node.className = "spread";
  node.append(area, axis, said);

  // the dot at `x`, your total at `end`: on the curve, its mark under it, gold up to it, and the share it is
  // deeper than
  const place = (x: number): void => {
    const y = 100 - 92 * height(x);
    dot.style.left = at(x);
    dot.style.top = `${y}%`;
    passed.setAttribute("width", x.toFixed(2));
    for (const [k, v] of [["x1", x], ["x2", x], ["y2", y]] as const) mark.setAttribute(k, v.toFixed(2));
    const now = words(deeperAt(odds, x < end ? Math.round(x) : total));
    if (said.textContent !== now) said.textContent = now;
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    place(end);
    return node;
  }
  place(0);
  // from the left edge to your total at a steady pace, slowing just at the end, once the curve is on screen
  let start: number | undefined;
  const run = (now: number): void => {
    if (start === undefined && node.isConnected) start = now;
    // how far it would be with no slowing, and how much of that is past where the slowing starts
    const flat = start === undefined ? 0 : Math.max(0, (now - start) / 1000 * SPEED);
    const slowing = Math.min(SLOWING, end);
    const past = flat - (end - slowing);
    const x = past > 0 ? end - slowing * (1 - Math.min(1, past / (2 * slowing))) ** 2 : flat;
    place(x);
    if (x < end && (start === undefined || node.isConnected)) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
  return node;
}
