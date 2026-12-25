/** the part of the window in view, over a phone's keyboard, kept as it changes: reading it mid-frame can force a whole
 *  layout; `top` is how far down the window a phone has moved it to show the answer box */
export const viewport = { width: 0, height: 0, top: 0 };

/** the least a keyboard takes off the height: more than a phone browser's bars do */
const KEYBOARD = 140;
/** a view this short, a phone's on its side, has a keyboard up and no room for the HUD */
const SHORT = 200;
/** the tallest the view has been at each width: without a keyboard, whichever way the device is turned */
const tallest = new Map<number, number>();

function measure(): void {
  const seen = window.visualViewport;
  viewport.width = innerWidth;
  // a pinch's zoom is no keyboard: undone in the height
  viewport.height = seen ? Math.round(seen.height * seen.scale) : innerHeight;
  viewport.top = seen && seen.scale === 1 ? Math.round(seen.offsetTop) : 0;
  // an iPhone's window stays its full height under the keyboard
  const full = Math.max(tallest.get(innerWidth) ?? 0, innerHeight, viewport.height);
  tallest.set(innerWidth, full);
  const short = viewport.height < SHORT;
  // style.css places the page by these
  document.documentElement.style.setProperty("--vh", `${viewport.height / 100}px`);
  document.documentElement.style.setProperty("--view-top", `${viewport.top}px`);
  document.documentElement.classList.toggle("keyboard", short || full - viewport.height > KEYBOARD);
  document.documentElement.classList.toggle("short", short);
}
measure();
addEventListener("resize", measure);
window.visualViewport?.addEventListener("resize", measure);
window.visualViewport?.addEventListener("scroll", measure);
