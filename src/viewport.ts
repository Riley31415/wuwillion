/** the window's size, kept as it resizes: reading innerWidth or innerHeight mid-frame can force a whole layout */
export const viewport = { width: innerWidth, height: innerHeight };
addEventListener("resize", () => {
  viewport.width = innerWidth;
  viewport.height = innerHeight;
});
