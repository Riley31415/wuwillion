import { iconToggle } from "./dom.js";

/** the Christmas event: snow (sea/snowfall.ts, title.ts), Santa hats (sea/peebs.ts) and the button that hides them */
export const WINTER = true;
const OFF_KEY = "wuwillion.winterOff";

// a snowflake: one arm turned six ways, struck through while the event is off
const ARM = "M12 12V2.5M9.3 4.4L12 7.1l2.7-2.7";
const flake = (off: boolean): string => [0, 60, 120, 180, 240, 300].map((turn) =>
  `<path transform="rotate(${turn} 12 12)" d="${ARM}"/>`).join("") + (off ? '<path d="M3 3l18 18"/>' : "");

/** The event's button, its choice kept between visits: off, the page is .no-winter (style.css hides the snow and
 *  hats) and its icons are the plain ones. `changed` runs on each press. */
export function winterToggle(changed: () => void): HTMLButtonElement {
  let off = localStorage.getItem(OFF_KEY) === "1";
  const icons = [...document.querySelectorAll<HTMLLinkElement>("link[rel=icon], link[rel=apple-touch-icon]")]
    .map((link) => ({ link, winter: link.href, plain: link.href.replace("_christmas", "") }));
  const apply = (): void => {
    document.documentElement.classList.toggle("no-winter", off);
    for (const { link, winter, plain } of icons) link.href = off ? plain : winter;
  };
  apply();
  return iconToggle("winter", () => (off ? "Show Christmas event" : "Hide Christmas event"), () => flake(off), () => {
    off = !off;
    localStorage.setItem(OFF_KEY, off ? "1" : "0");
    apply();
    changed();
  });
}
