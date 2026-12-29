import { devSave, saveDev } from "./dev-save.js";
import { box, dropdown, iconToggle } from "./dom.js";

/** the site's events: winter is Christmas's snow (sea/snowfall.ts, title.ts) and Santa hats (sea/peebs.ts), new
 *  years the lanterns (sea/lanterns.ts) and the fireworks as a dive surfaces (fx/fireworks.ts) */
const EVENTS = ["none", "winter", "new years"] as const;
type SiteEvent = (typeof EVENTS)[number];
/** when each ends, for everyone at once, the next starting as it does */
const ENDS: [SiteEvent, number][] = [["winter", Date.UTC(2027, 0, 1)], ["new years", Date.UTC(2027, 0, 8)]];
const scheduled = (): SiteEvent => ENDS.find(([, end]) => Date.now() < end)?.[0] ?? "none";

const classOf = (event: SiteEvent): string => event.replace(" ", "-");

/** the one on now, or on the dev server the one picked */
const current = (): SiteEvent => EVENTS.find((event) => event === devSave.event) ?? scheduled();
/** whether the page is built with winter's snow and hats */
export const WINTER = current() === "winter";

// named for the first event, but it hides them all
const OFF_KEY = "wuwillion.winterOff";
let off = localStorage.getItem(OFF_KEY) === "1";
export const eventOn = (event: SiteEvent): boolean => !off && current() === event;

/** An event that is off, or not the current one, has its .no-… class on the page for style.css to hide it by. */
function mark(): void {
  for (const event of EVENTS) document.documentElement.classList.toggle(`no-${classOf(event)}`, !eventOn(event));
}
mark();

/** each event's name and its button's icon: a snowflake, a firework rocket */
const SHOWN: Record<Exclude<SiteEvent, "none">, { name: string; icon: string }> = {
  winter: { name: "Christmas", icon: [0, 60, 120, 180, 240, 300].map((turn) =>
    `<path transform="rotate(${turn} 12 12)" d="M12 12V2.5M9.3 4.4L12 7.1l2.7-2.7"/>`).join("") },
  "new years": { name: "New Year's", icon:
    '<path transform="rotate(40 12 12)" d="M9 7.5V14h6V7.5M7.3 7.5L12 1l4.7 6.5zM12 14v4.5"/>'
    + '<path d="M5.5 14.8v.01M9.5 19.5v.01M3 18.5l2-.5M5.8 21.3l.5-2M2.8 21.8v.01"/>' },
};

/** The current event's button, its choice kept between visits; the tab's icon wears its hat in winter. */
export function eventToggle(changed: () => void): HTMLElement {
  const icons = [...document.querySelectorAll<HTMLLinkElement>("link[rel=icon], link[rel=apple-touch-icon]")]
    .map((link) => ({ link, plain: link.href, winter: link.href.replace(/\.\w+$/, "_christmas$&") }));
  const dress = (): void => {
    mark();
    for (const { link, plain, winter } of icons) link.href = eventOn("winter") ? winter : plain;
  };
  const slot = box("event-toggle");
  const show = (): void => {
    dress();
    const event = current();
    if (event === "none") return slot.replaceChildren();
    const { name, icon } = SHOWN[event];
    slot.replaceChildren(iconToggle(classOf(event), () => `${off ? "Show" : "Hide"} ${name} event`,
      () => icon + (off ? '<path d="M3 3l18 18"/>' : ""), () => {
        off = !off;
        localStorage.setItem(OFF_KEY, off ? "1" : "0");
        dress();
        changed();
      }));
  };
  show();
  // a page open as one ends goes on to the next
  for (const [, end] of ENDS) if (end > Date.now()) setTimeout(show, end - Date.now());
  return slot;
}

/** dev: the dropdown of the event the page shows, the real one until another is picked; picking builds the page anew */
export const eventPicker = (): HTMLElement => dropdown("Event", EVENTS, current(), (event) => {
  // the real one is not saved, so the page goes on following the date
  saveDev({ event: event === scheduled() ? undefined : event });
  location.reload();
});
