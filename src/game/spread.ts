import { Rarity, TIERS } from "../data/tiers.js";

const SVG = "http://www.w3.org/2000/svg";
/** the curve's smoothing, in metres either side: a dive's totals come in steps of 5 */
const BLUR = 9;
/** the dot's run along the curve to your total, in ms, from when the screen starts to fade in */
const RUN = 3000;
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
  const max = odds.length - 1;
  const blur = odds.map((_, d) => Math.exp(-((d / BLUR) ** 2) / 2));
  const smooth = odds.map((_, x) => odds.reduce((sum, p, t) => sum + p * blur[Math.abs(x - t)]!, 0));
  const peak = Math.max(...smooth);
  const height = (x: number): number => smooth[Math.round(x)]! / peak;
  // the share of dives a total goes deeper than, half of those that tie it
  let sum = 0;
  const below = odds.map((p) => (sum += p) - p);
  const deeperAt = (t: number): number => below[t]! + odds[t]! / 2;
  const deeper = deeperAt(total);
  const id = `spread-${made++}`;

  // a 100-high box stretched to the plot: the lines keep their width however it stretches
  const plot = svg("svg", { viewBox: `0 0 ${max} 100`, preserveAspectRatio: "none", "aria-hidden": "true" });
  const line = smooth.map((_, x) => `${x},${(100 - 92 * height(x)).toFixed(2)}`).join(" L");
  const under = `M0,100 L${line} L${max},100 Z`;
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
    svg("line", { x1: 0, y1: 100, x2: max, y2: 100, class: "spread-base" }),
    mark);

  const at = (x: number): string => `${((x / max) * 100).toFixed(2)}%`;
  const dot = document.createElement("div");
  // below the median the label sits up-left, toward the empty shallows
  dot.className = deeper < 0.5 ? "spread-you left" : "spread-you";
  const area = document.createElement("div");
  area.className = "spread-plot";
  area.append(plot, dot);
  const axis = document.createElement("div");
  axis.className = "spread-axis";
  for (let x = 0; x <= max; x += 100) {
    const tick = document.createElement("span");
    tick.style.left = at(x);
    tick.textContent = String(x);
    axis.append(tick);
  }
  const said = document.createElement("div");
  said.className = "spread-said";
  const node = document.createElement("div");
  node.className = "spread";
  node.append(area, axis, said);

  // the dot at total `x`: on the curve, its mark under it, gold up to it, and the share it is deeper than
  const place = (x: number): void => {
    const y = 100 - 92 * height(x);
    dot.style.left = at(x);
    dot.style.top = `${y}%`;
    passed.setAttribute("width", x.toFixed(2));
    for (const [k, v] of [["x1", x], ["x2", x], ["y2", y]] as const) mark.setAttribute(k, v.toFixed(2));
    const words = `Deeper than ${Math.floor(deeperAt(Math.round(x)) * 100)}% of divers`;
    if (said.textContent !== words) said.textContent = words;
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    place(total);
    return node;
  }
  place(0);
  // from the left edge to your total, slowing into place, once the curve is on screen
  let start: number | undefined;
  const run = (now: number): void => {
    if (start === undefined && node.isConnected) start = now;
    const p = start === undefined ? 0 : Math.min(1, Math.max(0, (now - start) / RUN));
    place(total * (1 - (1 - p) ** 3));
    if (p < 1 && (start === undefined || node.isConnected)) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
  return node;
}
