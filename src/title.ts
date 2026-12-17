import { box, el } from "./dom.js";
import { glitchy } from "./fx/glitch.js";

/** the start screen's title and tagline, as the page and the embed editor's scene (src/embed/scene.ts) show them */
export const TAGLINE = "Name the rarest answers";
export const titleBlock = (): HTMLDivElement => box("title-block", wobbly("Wuwillion"), glitchy(TAGLINE));

/** the title, each letter its own so they bob one after another in a wave; read out whole */
function wobbly(title: string): HTMLElement {
  const h1 = el("h1");
  h1.setAttribute("aria-label", title);
  h1.append(...[...title].map((letter, i) => {
    const span = el("span", letter);
    span.setAttribute("aria-hidden", "true");
    span.style.setProperty("--i", String(i));
    return span;
  }));
  return h1;
}

