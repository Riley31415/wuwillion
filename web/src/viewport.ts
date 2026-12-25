/** the part of the window in view, over a phone's keyboard, kept as it changes: reading it mid-frame can force a whole
 *  layout; `top` is how far down the window a phone has moved it to show the answer box */
export const viewport = { width: 0, height: 0, top: 0 };

/** the least a keyboard takes off the height: more than a phone browser's bars do */
const KEYBOARD = 140;
/** the tallest the view has been at its width: without a keyboard */
let tallest = 0;

function measure(): void {
  const seen = window.visualViewport;
  if (viewport.width !== innerWidth) tallest = 0;
  viewport.width = innerWidth;
  // a pinch's zoom is no keyboard: undone in the height
  viewport.height = seen ? Math.round(seen.height * seen.scale) : innerHeight;
  viewport.top = seen && seen.scale === 1 ? Math.round(seen.offsetTop) : 0;
  tallest = Math.max(tallest, viewport.height);
  // style.css places the page by these
  document.documentElement.style.setProperty("--vh", `${viewport.height / 100}px`);
  document.documentElement.style.setProperty("--view-top", `${viewport.top}px`);
  document.documentElement.classList.toggle("keyboard", tallest - viewport.height > KEYBOARD);
}
measure();
addEventListener("resize", measure);
window.visualViewport?.addEventListener("resize", measure);
window.visualViewport?.addEventListener("scroll", measure);
