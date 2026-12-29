import { box, el } from "../dom.js";
import { seeded } from "../game/random.js";
import { WINTER } from "../events.js";

/** How a hat sits: its brim's middle off its usual place (px on a 128px peeb), its scale, its turn clockwise
 *  (degrees), and its flip (-1 for the pompom on the left). */
export interface Hat {
  x?: number;
  y?: number;
  scale?: number;
  turn?: number;
  flip?: number;
}

/** One of the peeb emotes in assets/peebs (by @yumetheyumyum but those marked, from phrololab): its file, the name
 *  in lower case with - for a space, and who */
export interface Peeb {
  file: string;
  name: string;
  /** when the resonator came out (phrololab's kits; Youhu and Lumi by hand); for an emote of no resonator, the
   *  version it is listed with */
  release: number;
  /** a section of its own it is listed in, after the versions' (SECTIONS gives their order), not with its version */
  section?: string;
  /** not drawn by @yumetheyumyum: what is known of its artist, as its tooltips say it */
  artist?: string;
  /** its own hat's place, not one drawn from its name (hatOf) */
  hat?: Hat;
  /** drawn in a hat of its own (`<file>_christmas.webp`, 1.5 times the emote's size about its middle), shown for the
   *  emote and any hat */
  christmas?: true;
}

export const PEEBS: Peeb[] = [
  { file: "sanhua", name: "Sanhua", release: 1.0, section: "Standard" },
  { file: "baizhi", name: "Baizhi", release: 1.0, section: "Standard" },
  { file: "lingyang", name: "Lingyang", release: 1.0, section: "Standard" },
  { file: "zhezhi", name: "Zhezhi", release: 1.2 },
  { file: "youhu", name: "Youhu", release: 1.3, section: "Standard" },
  { file: "carlotta", name: "Carlotta", release: 2.0 },
  { file: "hiyuki", name: "Hiyuki", release: 3.3 },
  { file: "lucilla", name: "Lucilla", release: 3.45 },
  { file: "suisui", name: "Suisui", release: 3.55 },
  { file: "chixia", name: "Chixia", release: 1.0, section: "Standard" },
  { file: "encore", name: "Encore", release: 1.0, section: "Standard" },
  { file: "mortefi", name: "Mortefi", release: 1.0, section: "Standard" },
  { file: "changli", name: "Changli", release: 1.15 },
  { file: "brant", name: "Brant", release: 2.15, artist: "artist unknown" },
  { file: "lupa", name: "Lupa", release: 2.45, artist: "artist unknown", christmas: true },
  { file: "galbrena", name: "Galbrena", release: 2.7 },
  { file: "mornye", name: "Mornye", release: 3.05, artist: "artist account deleted" },
  { file: "aemeath", name: "Aemeath", release: 3.1, artist: "artist account deleted" },
  { file: "denia", name: "Denia", release: 3.35 },
  { file: "jingran", name: "Jingran", release: 3.65 },
  { file: "anna", name: "Anna", release: 4.0, hat: { flip: -1, turn: 12, scale: 1.1, x: 5, y: 2 } },
  { file: "calcharo", name: "Calcharo", release: 1.0, section: "Standard" },
  { file: "yinlin", name: "Yinlin", release: 1.05 },
  { file: "yuanwu", name: "Yuanwu", release: 1.0, section: "Standard",
    hat: { flip: -1, turn: 12, scale: 1.1, x: 5, y: 2 } },
  { file: "jinhsi", name: "Jinhsi", release: 1.1 },
  { file: "xiangli-yao", name: "Xiangli Yao", release: 1.25 },
  { file: "augusta", name: "Augusta", release: 2.6 },
  { file: "buling", name: "Buling", release: 2.85 },
  { file: "rebecca", name: "Rebecca", release: 3.4 },
  { file: "hsin", name: "Hsin", release: 3.7 },
  { file: "suoming", name: "Suoming", release: 3.75 },
  { file: "yangyang", name: "Yangyang", release: 1.0, section: "Standard" },
  { file: "aalto", name: "Aalto", release: 1.0, section: "Standard" },
  { file: "jiyan", name: "Jiyan", release: 1.0 },
  { file: "jianxin", name: "Jianxin", release: 1.0, section: "Standard" },
  { file: "ciaccona", name: "Ciaccona", release: 2.35 },
  { file: "cartethyia", name: "Cartethyia", release: 2.4, artist: "artist unknown" },
  { file: "iuno", name: "Iuno", release: 2.65, artist: "artist unknown" },
  { file: "qiuyuan", name: "Qiuyuan", release: 2.75 },
  { file: "sigrika", name: "Sigrika", release: 3.2, artist: "artist account deleted" },
  { file: "qingxiao", name: "Qingxiao", release: 3.6 },
  { file: "rover", name: "Rover (M)", release: 1.0 },
  { file: "frover", name: "Rover (F)", release: 1.0 },
  { file: "scar", name: "Scar", release: 1.0 },
  { file: "verina", name: "Verina", release: 1.0, section: "Standard" },
  { file: "lumi", name: "Lumi", release: 1.4, section: "Standard" },
  { file: "shorekeeper", name: "Shorekeeper", release: 1.3 },
  { file: "phoebe", name: "Phoebe", release: 2.1, artist: "artist unknown", hat: { x: -2 } },
  { file: "zani", name: "Zani", release: 2.3 },
  { file: "chisa", name: "Chisa", release: 2.8, artist: "artist unknown" },
  { file: "lynae", name: "Lynae", release: 3.0 },
  { file: "luuk-herssen", name: "Luuk Herssen", release: 3.15 },
  { file: "lucy", name: "Lucy", release: 3.4 },
  { file: "lily", name: "Lily", release: 3.8 },
  { file: "lucielle", name: "Lucielle", release: 4.05 },
  { file: "taoqi", name: "Taoqi", release: 1.0, section: "Standard" },
  { file: "danjin", name: "Danjin", release: 1.0, section: "Standard" },
  { file: "camellya", name: "Camellya", release: 1.4 },
  { file: "roccia", name: "Roccia", release: 2.05 },
  { file: "cantarella", name: "Cantarella", release: 2.2 },
  { file: "phrolova", name: "Phrolova", release: 2.5 },
  { file: "xuanling", name: "Xuanling", release: 3.5 },
  { file: "april", name: "April", release: 4.3 },
  { file: "yume", name: "Yume", release: 4.1, section: "Artist" },
  { file: "cairn", name: "Cairn", release: 4.1 },
  { file: "gordia", name: "Gordia", release: 4.25 },
  { file: "iris", name: "Iris", release: 3.05, artist: "artist account deleted" },
  { file: "iya", name: "Iya", release: 4.2 },
  { file: "simulsys", name: "Simulsys", release: 4.3 },
];

/** the peebs a visit starts as, one at random, until you pick one: Phoebe, Lupa, Phrolova and a crying Chisa */
export const DEFAULT_PEEBS = ["phoebe", "lupa", "phrolova", "chisa"];

/** the sections listed after the versions', in order: the standard roster, then the artist's own */
export const SECTIONS = ["Standard", "Artist"];

/** the picker's section for a peeb: its own, or its major version's */
export const eraOf = (p: Peeb): string => p.section ?? `${Math.floor(p.release)}.x`;

const peebSrc = (file: string): string => `./assets/peebs/webp/${file}.webp`;

/** Emote `file`'s usual hat: its own, else one drawn from its name, so always the same. */
export function hatOf(file: string): Hat {
  const own = PEEBS.find((p) => p.file === file)?.hat;
  return own ?? randomHat(seeded([...file].reduce((hash, c) => Math.imul(hash, 31) + c.charCodeAt(0), 7)));
}

/** A hat drawn from `random`: flipped or not, and tilted and slid a little down the side away from its pompom. */
export function randomHat(random: () => number): Hat {
  const flip = random() < 0.5 ? -1 : 1;
  const turn = -flip * (4 + random() * 10);
  return { flip, turn, scale: 1.05, x: turn * 0.4 + (random() - 0.5) * 4, y: (random() - 0.6) * 6 };
}

/** a picture, not to be dragged off the page; `lazy`, not loaded until it is near the screen */
export function picture(src: string, cls: string, lazy: boolean): HTMLImageElement {
  const img = el("img");
  img.className = cls;
  img.alt = "";
  img.draggable = false;
  if (lazy) img.loading = "lazy";
  img.src = src;
  return img;
}

/** A peeb as every part of the page shows one, wearing emote `file` once it is given one (dressPeeb): sized by its
 *  width. */
export function peebNode(file?: string, lazy = false, hat?: Hat | null): HTMLElement {
  const node = box("peeb");
  if (file) dressPeeb(node, file, lazy, hat);
  return node;
}

/** Make `node` emote `file`, kept as its data-file, in `hat`: its usual one unless given, none if null. */
export function dressPeeb(node: HTMLElement, file: string, lazy = false, hat: Hat | null = hatOf(file)): void {
  node.dataset.file = file;
  const emote = picture(peebSrc(file), "", lazy);
  node.replaceChildren(emote);
  if (WINTER && hat && PEEBS.find((p) => p.file === file)?.christmas) {
    node.append(picture(peebSrc(`${file}_christmas`), "peeb-christmas", lazy));
  } else putHat(node, emote, hat, lazy);
}

/** An item of the sea's (assets/items) in `hat`, none if null: smaller and higher than a peeb's, to fit it. */
export function itemNode(item: string, hat: Hat | null): HTMLElement {
  const img = picture(`./assets/items/${item}.webp`, "", false);
  const node = box("item", img);
  putHat(node, img, hat && { ...hat, scale: 0.85, y: (hat.y ?? 0) - 6 }, false);
  return node;
}

/** Put `hat` on `node`, whose picture is `under`, while the event is on. */
function putHat(node: HTMLElement, under: HTMLElement, hat: Hat | null, lazy: boolean): void {
  if (!WINTER || !hat) return;
  const worn = picture("./assets/peebs/webp/santa-hat.webp", "peeb-hat", lazy);
  // the picture under it too, cut off along the brim
  under.className = "peeb-hatted";
  for (const [key, value] of Object.entries(hat)) {
    for (const img of [under, worn]) img.style.setProperty(`--${key}`, String(value));
  }
  node.append(worn);
}
