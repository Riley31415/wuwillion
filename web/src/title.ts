import { box, el } from "./dom.js";
import { crumble } from "./fx/crumble.js";
import { glitchy } from "./fx/glitch.js";
import { WINTER } from "./winter.js";

/** the start screen's title and tagline, as the page and the link embeds' scene (src/embed/scene.ts) show them */
export const TAGLINE = "Name the rarest answers";
/** `water(x)` is how far down the page the sea is at x, where the snow knocked off a letter ends */
export const titleBlock = (water: (x: number) => number = () => innerHeight): HTMLDivElement =>
  box("title-block", wobbly("Wuwillion", water), glitchy(TAGLINE));

/** the letters whose snow was knocked off, by place: bare till the page is loaded again, or the event turned off */
const bare = new Set<number>();
/** put the snow back on every letter */
export function resnow(): void {
  bare.clear();
  for (const letter of document.querySelectorAll(".title-block .bare")) letter.classList.remove("bare", "shaken");
}

/** the title, each letter its own, with its snow (assets/snow, by tools/snow_assets.py), so they bob one after another
 *  in a wave; read out whole */
function wobbly(title: string, water: (x: number) => number): HTMLElement {
  const h1 = el("h1");
  h1.setAttribute("aria-label", title);
  h1.append(...[...title].map((letter, i) => {
    const span = el("span", letter);
    span.setAttribute("aria-hidden", "true");
    span.style.setProperty("--i", String(i));
    if (WINTER) {
      const cap = el("img");
      cap.alt = "";
      cap.src = `./assets/snow/${i}.webp`;
      span.prepend(box("snow-cap", cap));
      span.classList.toggle("bare", bare.has(i));
      // clicked, the letter shakes and its snow crumbles off
      span.addEventListener("click", () => {
        if (bare.has(i)) return;
        bare.add(i);
        crumble(cap, span, h1.parentElement!, water);
        span.classList.add("bare", "shaken");
      });
    }
    return span;
  }));
  return h1;
}

