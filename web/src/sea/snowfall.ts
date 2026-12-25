import { box } from "../dom.js";
import { WINTER } from "../winter.js";

/** the snow falling down the sky: three sheets of flakes (style.css), far to near, so only three layers ever move */
export const snowfall = (): HTMLElement =>
  box("snowfall", ...(WINTER ? [box("flakes"), box("flakes"), box("flakes")] : []));
