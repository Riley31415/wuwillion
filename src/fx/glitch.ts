// The tagline's glitch, as Aemeath's weapon banner's: now and then a random word's characters, one a little after
// another, each split into a red and a cyan copy torn sideways in bands for a burst (the sheet's glitch keyframes).
import { box, el } from "../dom.js";

/** the shortest and longest wait between bursts, and a burst's length (the sheet's .glitching runs it) */
const GAP_MIN_MS = 800;
const GAP_MAX_MS = 3000;
export const BURST_MS = 400;
/** the most a character waits behind its word's first */
export const STAGGER_MS = 200;

let timer = 0;

/** the tagline, each character its own piece (its text in data-text for the two copies), grouped by word */
export function glitchy(line: string): HTMLElement {
  const tagline = box("tagline");
  tagline.setAttribute("aria-label", line);
  const words = line.split(" ").map((word) => [...word].map((char) => {
    const span = el("span", char);
    span.className = "glitch";
    span.dataset.text = char;
    span.setAttribute("aria-hidden", "true");
    return span;
  }));
  tagline.append(...words.flatMap((word, i) => (i ? [" ", ...word] : word)));
  clearTimeout(timer);
  timer = window.setTimeout(() => burst(tagline, words), gap());
  return tagline;
}

const gap = (): number => GAP_MIN_MS + Math.random() * (GAP_MAX_MS - GAP_MIN_MS);

/** glitch a random word's characters, a little apart, then wait for the next; done once the tagline is gone */
function burst(tagline: HTMLElement, words: HTMLElement[][]): void {
  if (!tagline.isConnected) return;
  for (const char of words[Math.floor(Math.random() * words.length)] ?? []) {
    window.setTimeout(() => {
      char.classList.add("glitching");
      window.setTimeout(() => char.classList.remove("glitching"), BURST_MS);
    }, Math.random() * STAGGER_MS);
  }
  timer = window.setTimeout(() => burst(tagline, words), gap());
}

/** no more bursts, for a tagline glitched by hand (the embed editor's scene) */
export function stopBursts(): void {
  clearTimeout(timer);
}
