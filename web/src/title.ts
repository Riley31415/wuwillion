import { box, el } from "./dom.js";
import { glitchy } from "./fx/glitch.js";
import { WINTER } from "./winter.js";

/** the start screen's title and tagline, as the page and the embed editor's scene (src/embed/scene.ts) show them */
export const TAGLINE = "Name the rarest answers";
export const titleBlock = (): HTMLDivElement => box("title-block", wobbly("Wuwillion"), glitchy(TAGLINE));

/** the title, each letter its own, with its snow (assets/snow, by tools/snow_assets.py), so they bob one after another
 *  in a wave; read out whole */
function wobbly(title: string): HTMLElement {
  const h1 = el("h1");
  h1.setAttribute("aria-label", title);
  h1.append(...[...title].map((letter, i) => {
    const span = el("span", letter);
    span.setAttribute("aria-hidden", "true");
    span.style.setProperty("--i", String(i));
    if (WINTER) {
      const cap = el("img");
      cap.className = "snow-cap";
      cap.alt = "";
      cap.src = `./assets/snow/${i}.webp`;
      span.append(cap);
    }
    return span;
  }));
  return h1;
}

