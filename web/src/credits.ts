import { box, el, iconToggle, menu, outLink } from "./dom.js";
import { PEEBS, peebNode, picture } from "./sea/peebs.js";

const COMMONS = "https://commons.wikimedia.org/wiki/File:";
/** a picture, its name on hover */
function pictured(node: HTMLElement, name: string): HTMLElement {
  node.title = name;
  return node;
}
/** the peebs so named, hatless, as the hat is another artist's */
const peebs = (...names: string[]): HTMLElement[] =>
  names.map((name) => pictured(peebNode(PEEBS.find((p) => p.name === name)!.file, true, null), name));
/** some of @yumetheyumyum's, shown as examples, the rest counted */
const BY_YUME = ["Phrolova", "Anna", "Iya", "Gordia", "Shorekeeper", "Carlotta", "Camellya", "Zani"];
const MORE = PEEBS.filter((p) => !p.artist).length - BY_YUME.length;
/** the game it is based on, who made what the site uses, and where to report a bug, by section */
const CREDITS: [string, (string | Node)[][]][] = [
  ["Wuthering Waves", [
    ["Wuwillion is a trivia game based on Wuthering Waves."],
    ["Wuthering Waves, its names, art and sounds belong to Kuro Games, which is not affiliated with Wuwillion and does "
      + "not endorse it."],
  ]],
  ["Art", [
    ["Most resonator icons by ", outLink("@yumetheyumyum", "https://carrotbang.carrd.co/")],
    [box("credits-pics", ...peebs(...BY_YUME)), `+ ${MORE} more...`],
    ["Artist unknown or account deleted: ", box("credits-pics",
      ...peebs(...PEEBS.filter((p) => p.artist).map((p) => p.name)),
      pictured(picture("./assets/peebs/webp/santa-hat.webp", "", true), "Santa hat"))],
    [box("credits-pics", pictured(picture("./assets/peebs/webp/lupa_christmas.webp", "", true), "Christmas Lopa")),
      "Christmas Lopa by ChemX32"],
  ]],
  ["Assets", [
    [outLink("Water bubbles chortling", `${COMMONS}Water_bubbles_chortling.ogg`), " by stephan (public domain)"],
    [outLink("Jump into Water", `${COMMONS}Jump_into_Water_(Gravity_Sound).mp3`), " by Gravity Sound (",
      outLink("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"), "), shortened"],
    [outLink("Lagu Sans", "https://alessiolaiso.com/lagu-sans"), " font by Alessio Laiso"],
    [outLink("Ko-fi", "https://ko-fi.com/"), "'s cup, on the support button"],
    ["Inspired by ", outLink("Krillion", "https://krillion.io/"), ", ", outLink("Minellion", "https://minellion.io/")],
  ]],
  ["Development", [
    [outLink("Open an issue on GitHub", "https://github.com/Riley31415/wuwillion/issues/new")],
    ["Or message ", el("b", "@rileyy._."), " on Discord"],
    ["Support me: ", kofiLink()],
  ]],
];

// an i in a circle
const ICON = '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>';

/** the link to the Ko-fi page, a corner button of its cup alone */
export function kofiLink(): HTMLAnchorElement {
  const a = el("a");
  a.className = "icon-toggle kofi";
  a.href = "https://ko-fi.com/H0R72DHK2A";
  a.target = "_blank";
  a.rel = "noopener";
  a.title = "Support Me";
  a.setAttribute("aria-label", "Support Me on Ko-fi (opens in a new tab)");
  a.append(picture("./assets/ko-fi.png", "", true));
  return a;
}

/** The button that opens the credits, once `before` has closed what they should not open over: the page places it. */
export function creditsButton(before: () => void): HTMLButtonElement {
  const credits = menu("credits", "Credits", [], box("credits-list", ...CREDITS.flatMap(([title, lines]) =>
    [box("era", el("span", title)), ...lines.map((line) => box("credits-line", ...line))])));
  document.body.append(credits);
  return iconToggle("credits-open", () => "Credits", () => ICON, () => {
    before();
    credits.showModal();
  });
}
