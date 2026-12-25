import { box, el } from "../dom.js";
import { seeded } from "../game/random.js";
import { WINTER } from "../winter.js";

/** How a hat sits: its brim's middle off its usual place (px on a 128px peeb), its scale, its turn clockwise
 *  (degrees), and its flip (-1 for the pompom on the left). */
export interface Hat {
  x?: number;
  y?: number;
  scale?: number;
  turn?: number;
  flip?: number;
}

/** One of the peeb emotes in assets/peebs (by @yumetheyumyum but those marked, from phrololab): its file, and who */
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
}

export const PEEBS: Peeb[] = [
  { file: "1102", name: "Sanhua", release: 1.0, section: "Standard" },
  { file: "1103", name: "Baizhi", release: 1.0, section: "Standard" },
  { file: "1104", name: "Lingyang", release: 1.0, section: "Standard" },
  { file: "1105", name: "Zhezhi", release: 1.2 },
  { file: "1106", name: "Youhu", release: 1.3, section: "Standard" },
  { file: "1107", name: "Carlotta", release: 2.0 },
  { file: "1108", name: "Hiyuki", release: 3.3 },
  { file: "1109", name: "Lucilla", release: 3.45 },
  { file: "1110", name: "Suisui", release: 3.55 },
  { file: "1202", name: "Chixia", release: 1.0, section: "Standard" },
  { file: "1203", name: "Encore", release: 1.0, section: "Standard" },
  { file: "1204", name: "Mortefi", release: 1.0, section: "Standard" },
  { file: "1205", name: "Changli", release: 1.15 },
  { file: "1206", name: "Brant", release: 2.15, artist: "artist unknown" },
  { file: "1207", name: "Lupa", release: 2.45, artist: "artist unknown",
    hat: { x: -23.7, y: 0, scale: 0.52, turn: -16 } },
  { file: "1208", name: "Galbrena", release: 2.7 },
  { file: "1209", name: "Mornye", release: 3.05, artist: "artist account deleted" },
  { file: "1210", name: "Aemeath", release: 3.1, artist: "artist account deleted" },
  { file: "1211", name: "Denia", release: 3.35 },
  { file: "1212", name: "Jingran", release: 3.65 },
  { file: "1213", name: "Anna", release: 4.0 },
  { file: "1301", name: "Calcharo", release: 1.0, section: "Standard" },
  { file: "1302", name: "Yinlin", release: 1.05 },
  { file: "1303", name: "Yuanwu", release: 1.0, section: "Standard" },
  { file: "1304", name: "Jinhsi", release: 1.1 },
  { file: "1305", name: "Xiangli Yao", release: 1.25 },
  { file: "1306", name: "Augusta", release: 2.6 },
  { file: "1307", name: "Buling", release: 2.85 },
  { file: "1308", name: "Rebecca", release: 3.4 },
  { file: "1311", name: "Hsin", release: 3.7 },
  { file: "1312", name: "Suoming", release: 3.75 },
  { file: "1402", name: "Yangyang", release: 1.0, section: "Standard" },
  { file: "1403", name: "Aalto", release: 1.0, section: "Standard" },
  { file: "1404", name: "Jiyan", release: 1.0 },
  { file: "1405", name: "Jianxin", release: 1.0, section: "Standard" },
  { file: "1407", name: "Ciaccona", release: 2.35 },
  { file: "1409", name: "Cartethyia", release: 2.4, artist: "artist unknown" },
  { file: "1410", name: "Iuno", release: 2.65, artist: "artist unknown" },
  { file: "1411", name: "Qiuyuan", release: 2.75 },
  { file: "1412", name: "Sigrika", release: 3.2, artist: "artist account deleted" },
  { file: "1413", name: "Qingxiao", release: 3.6 },
  // the Rovers share one picture: listed once
  { file: "1501", name: "Rover", release: 1.0 },
  { file: "1503", name: "Verina", release: 1.0, section: "Standard" },
  { file: "1504", name: "Lumi", release: 1.4, section: "Standard" },
  { file: "1505", name: "Shorekeeper", release: 1.3 },
  { file: "1506", name: "Phoebe", release: 2.1, artist: "artist unknown", hat: {} },
  { file: "1507", name: "Zani", release: 2.3 },
  { file: "1508", name: "Chisa", release: 2.8, artist: "artist unknown" },
  { file: "1509", name: "Lynae", release: 3.0 },
  { file: "1510", name: "Luuk Herssen", release: 3.15 },
  { file: "1511", name: "Lucy", release: 3.4 },
  { file: "1512", name: "Lily", release: 3.8 },
  { file: "1513", name: "Lucielle", release: 4.05 },
  { file: "1601", name: "Taoqi", release: 1.0, section: "Standard" },
  { file: "1602", name: "Danjin", release: 1.0, section: "Standard" },
  { file: "1603", name: "Camellya", release: 1.4 },
  { file: "1606", name: "Roccia", release: 2.05 },
  { file: "1607", name: "Cantarella", release: 2.2 },
  { file: "1608", name: "Phrolova", release: 2.5 },
  { file: "1610", name: "Xuanling", release: 3.5 },
  { file: "april", name: "April", release: 4.3 },
  { file: "artist", name: "Yume", release: 4.1, section: "Artist" },
  { file: "cairn", name: "Cairn", release: 4.1 },
  { file: "gordia", name: "Gordia", release: 4.25 },
  { file: "iris", name: "Iris", release: 3.05, artist: "artist account deleted" },
  { file: "iya", name: "Iya", release: 4.2 },
  { file: "simulsys", name: "Simulsys", release: 4.3 },
];

/** the peebs a visit starts as, one at random, until you pick one: Phoebe, Lupa, Phrolova and a crying Chisa */
export const DEFAULT_PEEBS = ["1506", "1207", "1608", "1508"];

/** the sections listed after the versions', in order: the standard roster, then the artist's own */
export const SECTIONS = ["Standard", "Artist"];

/** the picker's section for a peeb: its own, or its major version's */
export const eraOf = (p: Peeb): string => p.section ?? `${Math.floor(p.release)}.x`;

const peebSrc = (file: string): string => `./assets/peebs/${file}.png`;

/** Emote `file`'s usual hat: its own, else one drawn from its name, so always the same. */
export function hatOf(file: string): Hat {
  const own = PEEBS.find((p) => p.file === file)?.hat;
  return own ?? randomHat(seeded([...file].reduce((hash, c) => Math.imul(hash, 31) + c.charCodeAt(0), 7)));
}

/** A hat drawn from `random`: flipped or not, tilted either way and slid a little towards its lower side. */
export function randomHat(random: () => number): Hat {
  const flip = random() < 0.5 ? -1 : 1;
  const turn = (random() < 0.5 ? -1 : 1) * (3 + random() * 11);
  return { flip, turn, x: turn * 0.4 + (random() - 0.5) * 6, y: (random() - 0.6) * 8 };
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
  node.replaceChildren(picture(peebSrc(file), "", lazy));
  if (!WINTER || !hat) return;
  const img = picture("./assets/santa-hat.png", "peeb-hat", lazy);
  for (const [key, value] of Object.entries(hat)) img.style.setProperty(`--${key}`, String(value));
  node.append(img);
}
