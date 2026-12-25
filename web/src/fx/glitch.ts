// The tagline's glitch, as Aemeath's weapon banner's: now and then a random word's characters, or a clicked one's, each
// split into a red and a cyan copy torn sideways in bands for a burst (the sheet's glitch keyframes).
import { box, el } from "../dom.js";

/** the shortest and longest wait between bursts, and a burst's length (the sheet's .glitching runs it) */
const GAP_MIN_MS = 1000;
const GAP_MAX_MS = 3600;
export const BURST_MS = 400;
/** the word that only glitches when clicked */
const QUIET = "the";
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
    span.addEventListener("animationend", () => span.classList.remove("glitching"));
    return span;
  }));
  tagline.append(...words.flatMap((word, i) => (i ? [" ", ...word] : word)));
  for (const word of words) for (const char of word) char.addEventListener("click", () => glitch(word, char));
  clearTimeout(timer);
  const loud = words.filter((_, i) => line.split(" ")[i] !== QUIET);
  timer = window.setTimeout(() => burst(tagline, loud), gap());
  return tagline;
}

const gap = (): number => GAP_MIN_MS + Math.random() * (GAP_MAX_MS - GAP_MIN_MS);

/** glitch a word's characters a little apart, `first` (the one clicked) at once; any still going starts over */
function glitch(word: HTMLElement[], first?: HTMLElement): void {
  const start = (char: HTMLElement): void => {
    char.classList.remove("glitching");
    void char.offsetWidth; // so the animation runs anew
    char.classList.add("glitching");
  };
  if (first) start(first);
  for (const char of word) if (char !== first) window.setTimeout(() => start(char), Math.random() * STAGGER_MS);
}

/** glitch a random word, then wait for the next; done once the tagline is gone */
function burst(tagline: HTMLElement, words: HTMLElement[][]): void {
  if (!tagline.isConnected) return;
  glitch(words[Math.floor(Math.random() * words.length)]!);
  timer = window.setTimeout(() => burst(tagline, words), gap());
}

/** no more bursts, for a tagline glitched by hand (the link embeds' scene) */
export function stopBursts(): void {
  clearTimeout(timer);
}
