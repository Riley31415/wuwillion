import { Rarity } from "../data/tags.js";
import { TIERS } from "../data/tiers.js";

const SVG = "http://www.w3.org/2000/svg";
/** the curve's smoothing, in metres either side: a dive's totals come in steps of 5 */
const BLUR = 9;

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
  const smooth = odds.map((_, x) => odds.reduce((sum, p, t) => sum + p * Math.exp(-(((x - t) / BLUR) ** 2) / 2), 0));
  const peak = Math.max(...smooth);
  const height = (x: number): number => smooth[Math.round(x)]! / peak;
  const deeper = odds.reduce((sum, p, t) => sum + (t < total ? p : t === total ? p / 2 : 0), 0);

  // a 100-high box stretched to the plot: the lines keep their width however it stretches
  const plot = svg("svg", { viewBox: `0 0 ${max} 100`, preserveAspectRatio: "none", "aria-hidden": "true" });
  const line = smooth.map((_, x) => `${x},${(100 - 92 * height(x)).toFixed(2)}`).join(" L");
  const fill = svg("linearGradient", { id: "spread-fill", x1: 0, y1: 0, x2: 0, y2: 1 });
  fill.append(svg("stop", { offset: 0, "stop-color": "#9fdcf0", "stop-opacity": 0.35 }),
    svg("stop", { offset: 1, "stop-color": "#9fdcf0", "stop-opacity": 0 }));
  const defs = svg("defs", {});
  defs.append(fill);
  const you = 100 - 92 * height(total);
  plot.append(defs,
    svg("path", { d: `M0,100 L${line} L${max},100 Z`, fill: "url(#spread-fill)" }),
    svg("path", { d: `M${line}`, class: "spread-curve" }),
    svg("line", { x1: 0, y1: 100, x2: max, y2: 100, class: "spread-base" }),
    svg("line", { x1: total, y1: 100, x2: total, y2: you, class: "spread-mark" }));

  const at = (x: number): string => `${((x / max) * 100).toFixed(2)}%`;
  const dot = document.createElement("div");
  // below the median the label sits up-left, toward the empty shallows
  dot.className = deeper < 0.5 ? "spread-you left" : "spread-you";
  dot.style.left = at(total);
  dot.style.top = `${you}%`;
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
  said.textContent = `Deeper than ${Math.floor(deeper * 100)}% of divers`;
  const node = document.createElement("div");
  node.className = "spread";
  node.append(area, axis, said);
  return node;
}
