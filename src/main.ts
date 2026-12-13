import { conveneBurst, conveneSeconds, conveneStars, playConvene, preloadConvene, REVEAL_STARS } from "./fx/convene.js";
import { ROUNDS, dailyDate, difficultyOf, diveAt, today } from "./game/dives.js";
import { addRun, runs, type Mode, type Run } from "./game/history.js";
import { findAnswer } from "./game/match.js";
import { Ocean } from "./sea/ocean.js";
import { DEFAULT_PEEBS, PEEBS, SECTIONS, eraOf, peebSrc, type Peeb } from "./sea/peebs.js";
import { MODE_SKIES, SKIES, skySrc } from "./sea/skies.js";
import { Difficulty, Family, baseOf, type Answer, type Clause, type Question, type Rated } from "./data/answer.js";
import { ANSWERS, QUESTIONS } from "./data/questions.js";
import { conveneCue, ding, preloadSound, soundControls, splash, startAmbience, wrong } from "./fx/sound.js";
import { spread } from "./game/spread.js";
import { ENUMS_OF, FAMILY_NAMES, type Tag, type TagFamily } from "./data/tags.js";
import { Rarity, starText, TIERS } from "./data/tiers.js";

const SECONDS = 25;
/** linked from a shared result: a placeholder until the site has a home */
const SITE_URL = "https://wuwillion.example.com";
const COPIED_MS = 2000;
/** the last seconds, when the timer and the dock turn hot */
const HOT_SECONDS = 5;
/** typed as an answer, starts a new dive */
const RESET = "!reset";
/** typed as an answer (!end3, say), scores this and every prompt after it as one of its answers with that many stars
 * (a miss where it has none, or with no stars given), and goes to the results from that depth: temporary, to test */
const END = /^!end([1-6])?$/;
/** typed as an answer (!5star, say), scores as one of the prompt's answers with that many stars: temporary, to test */
const FORCE = /^!([1-6])star$/;

const app = document.getElementById("app")!;
const ocean = new Ocean(ROUNDS * TIERS[Rarity.Wuwillion].metres);
document.body.prepend(ocean.element);

/** this dive's prompts, and each answered so far with what it scored as (nothing when time ran out) */
let round: Question[] = [];
const results: (Rated | undefined)[] = [];

const rarityOf = (hit: Rated | undefined): Rarity => hit?.rarity ?? Rarity.Miss;
const metresOf = (hit: Rated | undefined): number => TIERS[rarityOf(hit)].metres;
/** the dive's score: how deep its answers so far take the peeb */
const depthOf = (): number => results.reduce((sum, r) => sum + metresOf(r), 0);

/**
 * the dive in play, kept between visits so one picks up where the last left off; only a new dive replaces it. The
 * daily is the same for everyone on a UTC date and asks no question again for days; an endless dive, played once
 * the day's daily is done, is a fresh draw each time
 */
interface Dive {
  mode: Mode;
  /** with `index`, draws the prompts: the same seed and index, the same dive */
  seed: number;
  /** the daily's day; 0 for an endless dive, whose seed is its own */
  index: number;
  /** each prompt answered so far, by the answer's name, null where time ran out */
  answers: (string | null)[];
  /** ms left on the open prompt's clock, which stops while the page is closed */
  left?: number;
  /** what is typed in the open prompt's answer box */
  typed?: string;
  surfaced?: boolean;
}
const DIVE_KEY = "wuwillion.dive";
/** the day of the last daily finished */
const DAILY_DONE_KEY = "wuwillion.dailyDone";
let dive: Dive = { mode: "daily", seed: 0, index: today(), answers: [] };
const saveDive = (): void => localStorage.setItem(DIVE_KEY, JSON.stringify(dive));
const dailyDone = (): boolean => localStorage.getItem(DAILY_DONE_KEY) === String(today());

function loadDive(): Dive | undefined {
  try {
    const d = JSON.parse(localStorage.getItem(DIVE_KEY) ?? "null") as Dive | null;
    const valid = Number.isInteger(d?.seed) && Number.isInteger(d?.index) && Array.isArray(d?.answers);
    if ((d?.mode === "daily" || d?.mode === "endless") && valid) return d;
  } catch {
    // an unreadable save just means a new dive
  }
  return undefined;
}


function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function box(cls: string, ...kids: (Node | string)[]): HTMLDivElement {
  const node = document.createElement("div");
  node.className = cls;
  node.append(...kids);
  return node;
}

function button(text: string, cls: string, onClick: () => void): HTMLButtonElement {
  const b = el("button", text);
  b.className = cls;
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

/** an element coloured by its tier through --tc, which the sheet reads */
function tinted<T extends HTMLElement>(node: T, rarity: Rarity): T {
  node.style.setProperty("--tc", TIERS[rarity].color);
  return node;
}

// over the sea while diving: a diamond per prompt, centred at the top, and the depth (the score) on the left, level
// with the peeb, the depth marks passing it
const dots = box("dots");
const count = box("count");
app.append(box("hud", box("hud-mid", dots, count)), box("gauge", ocean.depth));
const screen = box("screen");
app.append(screen);
document.body.append(soundControls());
startAmbience(() => ocean.metres, () => ocean.speed);
ocean.splashed = splash;

// the peeb you dive as, picked from a grid of every emote under the start's Dive and kept between visits;
// until one is picked, a visit starts as one of the defaults at random
const PEEB_KEY = "wuwillion.peeb";
const savedPeeb = localStorage.getItem(PEEB_KEY);
let myPeeb = PEEBS.some((p) => p.file === savedPeeb)
  ? savedPeeb!
  : DEFAULT_PEEBS[Math.floor(Math.random() * DEFAULT_PEEBS.length)]!;
// the tab's picture: four others at random, none the artist's nor your own pick
const tabPeebs = [0, 1, 2, 3].map(() => {
  const img = el("img");
  img.alt = "";
  return img;
});
const tabPeeb = box("peeb-quad", ...tabPeebs);
// in release order, the own sections after (in SECTIONS' order)
const listed = (p: Peeb): number => (p.section ? 1 + SECTIONS.indexOf(p.section) : 0);
const inOrder = [...PEEBS].sort((a, b) => listed(a) - listed(b) || a.release - b.release || (a.file < b.file ? -1 : 1));
const picks = inOrder.map((p) => {
  const pick = button("", p.file === myPeeb ? "peeb-pick on" : "peeb-pick", () => {
    myPeeb = p.file;
    localStorage.setItem(PEEB_KEY, myPeeb);
    for (const other of picks) other.classList.toggle("on", other === pick);
    showPeeb();
    ocean.dropIn();
    picker.close();
  });
  const img = el("img");
  img.src = peebSrc(p.file);
  img.alt = "";
  img.loading = "lazy";
  pick.title = `${p.name} (${p.artist ?? "by @yumetheyumyum"})`;
  pick.append(img, el("span", p.name));
  return pick;
});
// the artist's credit, worded and linked as on phrololab
const artist = el("a", "@yumetheyumyum");
artist.href = "https://carrotbang.carrd.co/";
artist.target = "_blank";
artist.rel = "noopener";
artist.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9'
  + 'M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>');
artist.setAttribute("aria-label", "@yumetheyumyum (opens in a new tab)");
const credit = box("picker-credit", "Most icons by ", artist);
// the peebs not by @yumetheyumyum, a line for each note: "Brant, Lupa, …: artist unknown"
const notes = [...new Set(PEEBS.flatMap((p) => p.artist ?? []))];
credit.title = notes.map((n) => `${PEEBS.filter((p) => p.artist === n).map((p) => p.name).join(", ")}: ${n}`)
  .join("\n");
const picker = el("dialog");
picker.className = "picker";
picker.append(
  box("picker-head", box("picker-title", "Choose your resonator"), credit,
    button("×", "picker-close", () => picker.close())),
  box("peeb-grid", ...picks.flatMap((pick, i) => {
    const era = eraOf(inOrder[i]!);
    return i && era === eraOf(inOrder[i - 1]!) ? [pick] : [box("era", el("span", era)), pick];
  })),
);
// a click on the backdrop, outside the panel, closes it
picker.addEventListener("click", (e) => {
  if (e.target === picker) picker.close();
});
document.body.append(picker);


// dev's boxes: a click picks one for Ctrl+C, a double click opens what it names on the Answers tab
let devPick: string | undefined;
function pickText(text: string | undefined, chip?: HTMLElement): void {
  devPick = text;
  dev.querySelectorAll(".dev-pick.on").forEach((c) => c.classList.remove("on"));
  chip?.classList.add("on");
}
function devChip(text: string, color: string, open: () => void, ...extra: Node[]): HTMLElement {
  const chip = box("dev-answer-tag dev-pick", text, ...extra);
  chip.style.setProperty("--tc", color);
  chip.addEventListener("click", () => pickText(text, chip));
  chip.addEventListener("dblclick", open);
  return chip;
}
const familyChip = (f: TagFamily): HTMLElement => devChip(FAMILY_NAMES.get(f)!, "var(--gold)", () => openFamily(f));
const tagChip = (t: Tag | TagFamily): HTMLElement =>
  typeof t === "string" ? devChip(t, "var(--sea)", () => openTag(t)) : familyChip(t);
// a clause as boxes: its family, then its any, all (a list in it reads "A or B"), none and count ("3+ Main Quest")
function clauseBoxes(c: Clause): HTMLElement {
  const part = (label: string, tags: HTMLElement[]): HTMLElement[] => (tags.length ? [el("span", label), ...tags] : []);
  return box("dev-clause", c.family ? familyChip(c.family) : el("span", "no family"),
    ...part("any", (c.any ?? []).map(tagChip)),
    ...part("all", (c.all ?? []).flatMap((t) => (Array.isArray(t)
      ? t.flatMap((u, i) => (i ? [el("span", "or"), tagChip(u)] : [tagChip(u)])) : [tagChip(t)]))),
    ...part("none", (c.none ?? []).map(tagChip)),
    ...part("count", (c.count ?? []).flatMap(([f, least]) => [el("span", `${least}+`), familyChip(f)])),
    ...part("tagged by", (c.tagged ?? []).map(familyChip)));
}
/** boxes under a header for each rarity, the common first, those of none first of all in grey */
function raritySections(items: [Rarity | undefined, (color: string) => HTMLElement][]): HTMLElement[] {
  const groups = [
    { title: "Unassigned", color: "var(--dim)", rarity: undefined as Rarity | undefined },
    ...Object.values(Rarity).map((rarity) => ({
      title: `${TIERS[rarity].label} ${starText(rarity)}`, color: TIERS[rarity].color, rarity,
    })),
  ];
  return groups.flatMap(({ title, color, rarity }) => {
    const chips = items.filter(([r]) => r === rarity).map(([, chip]) => chip(color));
    const head = box("era", el("span", `${title} (${chips.length})`));
    head.style.setProperty("--tc", color);
    return chips.length ? [head, box("dev-tags", ...chips)] : [];
  });
}
const detailLine = (label: string, ...value: (string | Node)[]): HTMLElement =>
  box("dev-detail-line", el("b", label), ...value);

// dev: every question on the left by family (those of none last), the hard ones last in each, a row opening its
// answers on the right; under its prompt, the clauses it answers from as boxes
const devSections = [...Object.values(Family), undefined].map((family) => ({
  title: family ?? "No family",
  questions: QUESTIONS.filter((q) => q.family === family)
    .sort((a, b) => Number(difficultyOf(a) === Difficulty.Hard) - Number(difficultyOf(b) === Difficulty.Hard)),
})).filter((section) => section.questions.length);
const devOrder = devSections.flatMap((section) => section.questions);
const devRows = devOrder.map((q) => box("row", box("row-prompt", q.prompt),
  box("row-answer", el("span", difficultyOf(q)), `${q.answers.length} answers`),
  box("dev-from", ...(q.from ?? []).flatMap((c, i) => (i ? [el("span", "+"), clauseBoxes(c)] : [clauseBoxes(c)])))));
/** a family in a dev list: its header's label, what hides with it, and each item by the texts a search finds it by */
interface DevGroup {
  name: string;
  label: HTMLElement;
  parts: HTMLElement[];
  items: [string[], HTMLElement][];
}
/** shows what a search finds in a dev list: each item with a text that has it, or, where names count, all of a
 * family whose name has it; a family with nothing shown hides, its count what shows */
function searchGroups(groups: DevGroup[], query: string, names: boolean): void {
  const has = (text: string): boolean => text.toLowerCase().includes(query.trim().toLowerCase());
  for (const g of groups) {
    const all = names && has(g.name);
    const shown = g.items.filter(([texts, node]) => !(node.hidden = !all && !texts.some(has))).length;
    for (const part of g.parts) part.hidden = !shown;
    g.label.textContent = `${g.name} (${shown})`;
  }
}
const questionGroups: DevGroup[] = devSections.map((section) => {
  const label = el("span");
  const items = section.questions.map((q): [string[], HTMLElement] => [[q.prompt], devRows[devOrder.indexOf(q)]!]);
  return { name: section.title, label, parts: [box("era", label)], items };
});
const devList = box("dev-rows", ...questionGroups.flatMap((g) => [...g.parts, ...g.items.map(([, row]) => row)]));
const devPanel = box("dev-rows dev-detail");
let devOpen: Question | undefined;

// dev's Answers tab: on the left each family's answers, the families by name, each answer with its default rarity;
// one opens on the right its aliases, note and default rarity, its tags by their rarity, then the answers it tags
const groupOf = (a: Answer): string => FAMILY_NAMES.get(a.family!)!;
const keyOf = (group: string, name: string): string => `${group}|${name}`;
/** an answer on the Answers tab: its name, its box on the left, and what it shows on the right */
interface DevEntry {
  name: string;
  chip: HTMLButtonElement;
  show: () => void;
}
const entries = new Map<string, DevEntry>();
function entryChip(group: string, name: string, show: () => void, ...extra: Node[]): HTMLButtonElement {
  const key = keyOf(group, name);
  const chip = button(name, "dev-tag", () => {
    pickEntry(key);
    saveDev();
  });
  chip.append(...extra);
  entries.set(key, { name, chip, show });
  return chip;
}
const devGroup = (name: string, items: [string[], HTMLElement][]): DevGroup => {
  const label = el("span");
  return { name, label, parts: [box("era", label), box("dev-tags", ...items.map(([, chip]) => chip))], items };
};
// an answer is found by its name or any of its tags ("model" finds every Resonator with a body model)
const answerItem = (a: Answer): [string[], HTMLElement] => [[a.name, ...a.tags.map(([t]) => t)],
  entryChip(groupOf(a), a.name, () => showAnswer(a), tinted(el("span", starText(baseOf(a))), baseOf(a)))];
const answerGroups = new Map<string, Answer[]>();
for (const a of ANSWERS) answerGroups.set(groupOf(a), [...(answerGroups.get(groupOf(a)) ?? []), a]);
const answerFamilies: DevGroup[] = [...answerGroups].sort(([a], [b]) => a.localeCompare(b))
  .map(([g, answers]) => devGroup(g, answers.map(answerItem)));
const answerRows = box("dev-rows", ...answerFamilies.flatMap((g) => g.parts));
const answerPanel = box("dev-rows dev-detail");
let devEntry: string | undefined;
function pickEntry(key: string): void {
  devEntry = key;
  entries.forEach((e, k) => e.chip.classList.toggle("on", k === key));
  entries.get(key)!.show();
}
function showAnswer(a: Answer): void {
  const base = baseOf(a);
  answerPanel.replaceChildren(
    box("dev-detail-name", a.name),
    detailLine("Aliases", a.aliases?.join(", ") || "none"),
    ...(a.note ? [detailLine("Note", a.note)] : []),
    detailLine("Rarity", tinted(box("dev-answer-tag", TIERS[base].label, el("b", starText(base))), base)),
    ...raritySections(a.tags.map(([t, r, note]) => [r, (color) =>
      devChip(t, color, () => openTag(t), ...(note ? [el("span", note)] : []))])),
    ...taggedOn(a),
  );
}
// the answers that take `a` as a tag, each in the colour of the rarity it rates them
function taggedOn(a: Answer): HTMLElement[] {
  const on = ANSWERS.flatMap((b) => b.tags.filter(([t]) => t === a.name && ENUMS_OF.get(t)!.includes(a.family!))
    .map(([, r, note]) => devChip(b.name, TIERS[r ?? baseOf(b)].color, () => openAnswer(b),
      ...(note ? [el("span", note)] : []))));
  return on.length ? [box("era", el("span", `Tagged on (${on.length})`)), box("dev-tags", ...on)] : [];
}

// opening on the Answers tab, its search cleared: an answer, a tag (the answer it is), or a family's section
function openOnAnswers(show: () => HTMLElement): void {
  searches.Answers.value = "";
  searchGroups(answerFamilies, "", true);
  showTab("Answers");
  show().scrollIntoView({ block: "center" });
  saveDev();
}
const openEntry = (key: string): void => openOnAnswers(() => (pickEntry(key), entries.get(key)!.chip));
const openAnswer = (a: Answer): void => openEntry(keyOf(groupOf(a), a.name));
function openTag(t: string): void {
  const key = (ENUMS_OF.get(t) ?? []).map((f) => keyOf(FAMILY_NAMES.get(f)!, t)).find((k) => entries.has(k));
  if (key) openEntry(key);
}
function openFamily(f: object): void {
  const group = answerFamilies.find((g) => g.name === FAMILY_NAMES.get(f));
  if (group) openOnAnswers(() => group.parts[0]!);
}

const TABS = ["Questions", "Answers"] as const;
type DevTab = (typeof TABS)[number];
const tabBodies = {
  Questions: box("dev-body", devList, devPanel),
  Answers: box("dev-body", answerRows, answerPanel),
};
const tabCounts: Record<DevTab, number> = { Questions: QUESTIONS.length, Answers: entries.size };
const tabButtons = TABS.map((tab) => button(`${tab} (${tabCounts[tab]})`,
  "picker-title dev-tab", () => {
    showTab(tab);
    searches[tab].focus();
    saveDev();
  }));
// each tab's search, shown with it: Questions by prompt, Answers by answer, by tag, or by family (then all of it)
const devGroups: Record<DevTab, [DevGroup[], boolean]> = {
  Questions: [questionGroups, false],
  Answers: [answerFamilies, true],
};
const searches = Object.fromEntries(TABS.map((tab) => {
  const input = el("input");
  input.type = "search";
  input.className = "dev-search";
  input.placeholder = `Search ${tab.toLowerCase()}`;
  input.addEventListener("input", () => {
    searchGroups(devGroups[tab][0], input.value, devGroups[tab][1]);
    saveDev();
  });
  return [tab, input];
})) as Record<DevTab, HTMLInputElement>;
const dev = el("dialog");
dev.className = "picker dev";
dev.append(
  box("picker-head", ...tabButtons, ...Object.values(searches), button("×", "picker-close", () => dev.close())),
  ...Object.values(tabBodies),
);

/** the dev menu as last left, kept between visits: open or not, its tab, question and answer or tag, and each
 * list's scroll */
interface DevState {
  open: boolean;
  tab: DevTab;
  prompt?: string;
  answer?: string;
  rows: number;
  answers: number;
  listed: number;
  detail: number;
  search: Partial<Record<DevTab, string>>;
}
const DEV_KEY = "wuwillion.dev";
let devState: DevState = { open: false, tab: "Questions", rows: 0, answers: 0, listed: 0, detail: 0, search: {} };
try {
  devState = { ...devState, ...(JSON.parse(localStorage.getItem(DEV_KEY) ?? "{}") as Partial<DevState>) };
} catch {
  // an unreadable save just means the menu starts closed
}
// only the shown tab has scroll to read: a closed menu, or the hidden tab, keeps its last
function saveDev(): void {
  const scrolled = !dev.open ? {}
    : devState.tab === "Questions" ? { rows: devList.scrollTop, answers: devPanel.scrollTop }
    : { listed: answerRows.scrollTop, detail: answerPanel.scrollTop };
  const search = { Questions: searches.Questions.value, Answers: searches.Answers.value };
  devState = { ...devState, ...scrolled, open: dev.open, prompt: devOpen?.prompt, answer: devEntry, search };
  localStorage.setItem(DEV_KEY, JSON.stringify(devState));
}
function showTab(tab: DevTab): void {
  devState.tab = tab;
  pickText(undefined);
  TABS.forEach((t, i) => {
    tabBodies[t].hidden = t !== tab;
    searches[t].hidden = t !== tab;
    tabButtons[i]!.classList.toggle("on", t === tab);
  });
  devList.scrollTop = devState.rows;
  devPanel.scrollTop = devState.answers;
  answerRows.scrollTop = devState.listed;
  answerPanel.scrollTop = devState.detail;
}
function openDev(): void {
  dev.showModal();
  showTab(devState.tab);
  searches[devState.tab].focus();
  saveDev();
}
function pickDev(i: number): void {
  devOpen = devOrder[i]!;
  devRows.forEach((r, j) => r.classList.toggle("on", j === i));
  const q = devOpen;
  devPanel.replaceChildren(
    box("dev-detail-name", q.prompt),
    detailLine("Difficulty", difficultyOf(q)),
    ...raritySections(q.answers.map((a) => [a.rarity, (color) =>
      devChip(a.name, color, () => openAnswer(a), ...(q.explains[a.name] ? [el("span", q.explains[a.name]!)] : []))])),
  );
}
// a row's own click picks its prompt for Ctrl+C, one on a box in it that box
devRows.forEach((row, i) => row.addEventListener("click", (e) => {
  pickDev(i);
  if (!(e.target as Element).closest(".dev-pick")) pickText(undefined);
  saveDev();
}));
// the lists' scrolling does not bubble: caught on the way down
dev.addEventListener("scroll", saveDev, true);
dev.addEventListener("close", saveDev);
dev.addEventListener("click", (e) => {
  if (e.target === dev) dev.close();
});
// Ctrl+C copies the picked box, else the open question's prompt or answer's name, unless some text is selected
dev.addEventListener("keydown", (e) => {
  const copy = devPick ?? (devState.tab === "Questions" ? devOpen?.prompt : devEntry && entries.get(devEntry)!.name);
  // text selected in the search box is not the page's selection
  const typed = e.target instanceof HTMLInputElement && e.target.selectionStart !== e.target.selectionEnd;
  if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "c" || !copy || typed || getSelection()?.toString()) return;
  e.preventDefault();
  void navigator.clipboard.writeText(copy);
});
// the sky picker beside Dev: each mode's own sky (the daily's, the endless dive's) unless one is picked, kept
const SKY_KEY = "wuwillion.sky";
const skyPick = el("select");
skyPick.className = "sky-pick";
skyPick.setAttribute("aria-label", "Sky");
skyPick.append(new Option("Sky: by mode", ""), ...SKIES.map((sky) => new Option(`Sky: ${sky.name}`, sky.file)));
skyPick.value = SKIES.some((sky) => sky.file === localStorage.getItem(SKY_KEY)) ? localStorage.getItem(SKY_KEY)! : "";
const showSky = (): void => ocean.showSky(skySrc(skyPick.value || MODE_SKIES[dive.mode]));
skyPick.addEventListener("change", () => {
  localStorage.setItem(SKY_KEY, skyPick.value);
  showSky();
});
document.body.append(dev, box("dev-bar", button("Dev", "dev-open", openDev), skyPick));
const devAt = devOrder.findIndex((q) => q.prompt === devState.prompt);
if (devAt >= 0) pickDev(devAt);
if (devState.answer && entries.has(devState.answer)) pickEntry(devState.answer);
for (const tab of TABS) {
  searches[tab].value = devState.search[tab] ?? "";
  searchGroups(devGroups[tab][0], searches[tab].value, devGroups[tab][1]);
}
showTab(TABS.includes(devState.tab) ? devState.tab : "Questions");
if (devState.open) openDev();

function showPeeb(): void {
  ocean.wear(myPeeb);
  const others = PEEBS.filter((p) => p.section !== "Artist" && p.file !== myPeeb).map((p) => p.file);
  for (const img of tabPeebs) img.src = peebSrc(others.splice(Math.floor(Math.random() * others.length), 1)[0]!);
}
showPeeb();

/** set the phase the sheet shows (intro, answering, feedback, done) and the HUD for prompt `at` */
function show(phase: string, at: number, ...kids: Node[]): void {
  app.dataset.phase = phase;
  dots.replaceChildren(...round.map((_, i) => {
    const dot = el("i");
    const hit = results[i];
    if (hit) tinted(dot, hit.rarity).className = "hit";
    else if (i < results.length) dot.className = "miss";
    else if (i === at) dot.className = "cur";
    return dot;
  }));
  count.textContent = `Prompt ${at + 1} / ${round.length}`;
  screen.replaceChildren(...kids);
}

function card(question: Question, at: number, ...rest: Node[]): HTMLElement {
  return box("card", box("card-label", `Prompt ${at + 1} / ${round.length}`), box("prompt", question.prompt), ...rest);
}

// pick a dive back up: its prompts drawn again from the seed, its answers looked up by name, then the screen it was on
function resume(saved: Dive): void {
  dive = saved;
  showSky();
  round = diveAt(saved.seed, saved.index);
  results.length = 0;
  const answers = saved.answers.slice(0, round.length);
  results.push(...answers.map((name, i) => round[i]!.answers.find((a) => a.name === name)));
  // the peeb starts back where the dive left it, not diving there again; it rises only on Surface
  if (saved.left !== undefined || results.length) {
    ocean.jumpTo(depthOf());
  }
  if (saved.surfaced) return surface();
  if (saved.left !== undefined && results.length < round.length) return playRound(round[results.length]!, saved.left);
  return results.length ? showFeedback(false) : showStart();
}

// today's daily until it is finished, then endless dives, each on a new seed
function nextDive(): void {
  const seed = crypto.getRandomValues(new Uint32Array(1))[0]!;
  resume(dailyDone()
    ? { mode: "endless", seed, index: 0, answers: [] }
    : { mode: "daily", seed: 0, index: today(), answers: [] });
  saveDive();
}

function showStart(): void {
  const label = dive.mode === "daily" ? "Daily Dive" : "Endless Dive";
  const start = button(label, "primary begin", () => playRound(round[0]!));
  // opened on your own pick, so Enter keeps it rather than following the credit's link
  const peebTab = button("", "peeb-tab", () => {
    picker.showModal();
    picks.find((pick) => pick.classList.contains("on"))?.focus();
  });
  peebTab.append(el("span", "Choose resonator"), tabPeeb);
  // the last scored dive's results, once there is one
  const last = runs().at(-1);
  const lastTab = last && button("", "last-tab", () => showRun(last, button("Close", "primary begin", showStart)));
  // a list's three lines in the resonator's picture spot, then the label and the depth
  lastTab?.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M5 7h14M5 12h14M5 17h14"/></svg>');
  lastTab?.append(el("span", "Last dive"), el("b", `${last!.total} m`));
  show("intro", 0,
    box("title-block", el("h1", "Wuwillion"), box("tagline", "Name the rarest answers")),
    box("begin-wrap", start,
      box("meta", `${round.length} questions`, el("span", "◆"), `${SECONDS} seconds each`)),
    box("start-tabs", ...(lastTab ? [lastTab] : []), peebTab));
  start.focus();
}

/** ask `question`, with `ms` left on its clock (all of it, unless picked back up) */
function playRound(question: Question, ms = SECONDS * 1000): void {
  const at = results.length;
  dive.left = ms;
  saveDive();
  const digits = box("digits", String(Math.ceil(ms / 1000)));
  const timerRing = box("ring", digits);
  const input = el("input");
  input.autocomplete = "off";
  input.spellcheck = false;
  input.placeholder = "Answer...";
  input.setAttribute("aria-label", "Your answer");
  input.value = dive.typed ?? "";
  const send = el("button", "Dive");
  send.className = "primary";
  const form = el("form");
  form.className = "dock-inner";
  form.append(timerRing, box("input-col", input), send);
  const feedback = box("feedback");
  const dock = box("dock", form);
  show("answering", at, card(question, at, box("hint", "Rarer answers dive deeper!")), feedback, dock);
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);

  // Enter corrects a near miss into the box and submits an exact one; time running out does both at once.
  // The secret answer RESET throws the dive away: back to the surface and a new one; END surfaces with the rest scored
  const submit = (final: boolean): void => {
    const text = input.value.trim();
    if (!final && text.toLowerCase() === RESET) {
      clearInterval(timer);
      ocean.diveTo(0);
      return nextDive();
    }
    const ending = END.exec(text.toLowerCase());
    if (ending && !final) {
      clearInterval(timer);
      results.push(...round.slice(results.length)
        .map((q) => q.answers.find((a) => TIERS[a.rarity].stars === Number(ending[1]))));
      keepAnswers();
      ocean.jumpTo(depthOf());
      return surface();
    }
    const forcing = FORCE.exec(text.toLowerCase());
    if (forcing && !final) {
      const forced = question.answers.find((a) => TIERS[a.rarity].stars === Number(forcing[1]));
      if (forced) {
        clearInterval(timer);
        return showResult(forced);
      }
      input.value = "";
      feedback.className = "feedback reject";
      feedback.textContent = `No ${forcing[1]}★ answer here`;
      return;
    }
    const match = findAnswer(text, question);
    if (final || match?.exact) {
      clearInterval(timer);
      // time ran out on no answer, an empty box included: the sound Enter on one that is not accepted plays
      if (final && !match) wrong();
      showResult(match?.answer);
    } else if (match) {
      input.value = match.name;
      feedback.className = "feedback";
      feedback.textContent = "Corrected: Enter to lock it in";
    } else if (text) {
      input.value = "";
      feedback.className = "feedback reject";
      feedback.textContent = `Not accepted: ${text}`;
      wrong();
    }
  };

  const endsAt = performance.now() + ms;
  const timer = setInterval(() => {
    const ms = Math.max(0, endsAt - performance.now());
    dive.left = ms;
    dive.typed = input.value;
    saveDive();
    const left = Math.ceil(ms / 1000);
    digits.textContent = String(left);
    timerRing.style.setProperty("--left", (ms / (SECONDS * 1000)).toFixed(3));
    dock.classList.toggle("hot", left <= HOT_SECONDS);
    if (left === 0) submit(true);
  }, 100);

  // Tab only corrects a near match into the box, as Enter does: no submit, no reject, focus stays
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || e.shiftKey) return;
    e.preventDefault();
    const match = findAnswer(input.value.trim(), question);
    if (!match || match.exact) return;
    input.value = match.name;
    feedback.className = "feedback";
    feedback.textContent = "Corrected: Enter to lock it in";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submit(false);
    input.focus();
  });
}

/** where a hit on `question` landed, in the prompt card's place: its stars, tier, answer and metres, or the miss */
function banner(question: Question, hit: Rated | undefined): HTMLElement {
  const prompt = box("tier-prompt", question.prompt);
  if (!hit) {
    const miss = TIERS[Rarity.Miss];
    return box("card banner miss", box("tier-name", miss.label), box("tier-pts", el("span", "+"), `${miss.metres} m`),
      prompt);
  }
  const tier = TIERS[hit.rarity];
  const why = question.explains[hit.name];
  return tinted(box("card banner",
    box("tier-stars", starText(hit.rarity)), box("tier-name", tier.label),
    box("tier-pts", el("span", "+"), `${tier.metres} m`),
    prompt, box("tier-answer", `"${hit.name}"`), ...(why ? [box("tier-by", why)] : []),
  ), hit.rarity);
}

function showResult(hit: Rated | undefined): void {
  results.push(hit);
  keepAnswers();
  showFeedback(true);
}

/** save the answers so far; the last one scores the dive into the history */
function keepAnswers(): void {
  dive.answers = results.map((r) => r?.name ?? null);
  delete dive.left;
  delete dive.typed;
  saveDive();
  if (results.length === round.length) addRun(runOf());
}

/** the dive in play as the history keeps it */
function runOf(): Run {
  return {
    mode: dive.mode, seed: dive.seed, index: dive.index, finished: Date.now(), total: depthOf(),
    answers: round.map((q, i) => {
      const hit = results[i];
      return { prompt: q.prompt, answer: hit?.name ?? null, rarity: rarityOf(hit), metres: metresOf(hit) };
    }),
  };
}

/** the dive to the last answer's depth, then its banner and Next; `reveal` plays the convene, with its sound and a
 * bell as each star shows, for a 4★ or rarer hit before the dive, and a 1★ to 3★ hit's ding as the dive starts */
function showFeedback(reveal: boolean): void {
  const hit = results[results.length - 1];
  const stars = TIERS[rarityOf(hit)].stars;
  const wrap = box("next-wrap");
  show("feedback", results.length - 1, wrap);
  const land = (): void => {
    const go = results.length < round.length
      ? button("Next", "primary", () => playRound(round[results.length]!))
      : button("Results", "primary", surface);
    wrap.before(banner(round[results.length - 1]!, hit));
    wrap.append(go);
    go.focus();
  };
  // after any rise still under way (Surface's, an answer given before it got up)
  const dive = (): void => ocean.settled(() => {
    if (reveal && stars < REVEAL_STARS) ding(stars);
    ocean.diveTo(depthOf(), land);
  });
  if (!reveal || stars < REVEAL_STARS) return dive();
  // the peeb spins where it is through the reveal (once for a 4★, once more for each star past that), then dives
  ocean.spin(stars - 3, conveneSeconds(stars) * 1000);
  const cue = conveneCue(stars, conveneBurst(stars), conveneStars(stars));
  // skipped, the cue fades with the reveal; otherwise its tail rings on through the dive
  void playConvene(stars).then((skipped) => {
    if (skipped) cue();
    dive();
  });
}

// the results, the peeb left at its depth until Surface, which starts the next dive as it rises
function surface(): void {
  dive.surfaced = true;
  saveDive();
  if (dive.mode === "daily" && dive.index === today()) localStorage.setItem(DAILY_DONE_KEY, String(dive.index));
  showRun(runOf(), button("Surface", "primary begin", () => {
    ocean.diveTo(0);
    nextDive();
  }));
}

/** a run's results, as scored, over the dimmed sea, with `main` (Surface, or Close) beside Share */
function showRun(run: Run, main: HTMLButtonElement): void {
  const rows = run.answers.map((a) => {
    const missed = a.rarity === Rarity.Miss;
    const row = box(missed ? "row miss" : "row",
      box("row-prompt", a.prompt),
      box("row-answer", missed ? TIERS[a.rarity].label : `${a.answer} · ${starText(a.rarity)}`),
      box("row-pts", `${a.metres} m`));
    return missed ? row : tinted(row, a.rarity);
  });
  // a row (anywhere on it, its › the keyboard's way in) opens every answer to its prompt in a panel beside the
  // rows; it again closes it, another's swaps it. A prompt matching none in the game now has no answers to open
  const panel = box("answers");
  const review = box("review", box("rows", ...rows), panel);
  let open = -1;
  rows.forEach((row, i) => {
    const question = QUESTIONS.find((q) => q.prompt === run.answers[i]!.prompt);
    if (!question) return;
    const more = el("button", "›");
    more.className = "row-more";
    more.type = "button";
    more.setAttribute("aria-label", "Every answer");
    row.append(more);
    row.addEventListener("click", () => {
      open = open === i ? -1 : i;
      review.classList.toggle("open", open >= 0);
      rows.forEach((r, j) => r.classList.toggle("on", j === open));
      panel.replaceChildren(...(open >= 0 ? [answerList(question, run.answers[i]!.answer)] : []));
    });
  });
  // copies the dive as a line of squares, one per prompt by its rarity, with the depth and the site
  const label = el("span", "Share");
  const share = button("", "begin share", () => {
    void navigator.clipboard.writeText(shareText(run)).then(() => {
      label.textContent = "Copied!";
      setTimeout(() => (label.textContent = "Share"), COPIED_MS);
    });
  });
  // after the label, the copy mark: two sheets, one over the other
  share.append(label);
  share.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M15 9V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 '
    + '5.5v8A1.5 1.5 0 0 0 5.5 15H9"/></svg>');
  const when = run.mode === "daily"
    ? `Daily Dive · ${dailyDate(run.index)}`
    : `Endless Dive · Seed ${run.seed}`;
  show("done", round.length - 1, box("done", box("done-inner",
    box("done-when", when),
    box("done-total", String(run.total), el("span", " m")),
    spread(run.total, run.answers.length),
    review,
    box("done-actions", main, share))));
  main.focus();
}

function shareText(run: Run): string {
  const name = run.mode === "daily"
    ? `Wuwillion ${dailyDate(run.index)}`
    : "Wuwillion Endless";
  const squares = run.answers.map((a) => TIERS[a.rarity].emoji).join("");
  const most = run.answers.length * TIERS[Rarity.Wuwillion].metres;
  return [name, squares, `${run.total}/${most} m deep`, SITE_URL].map((line) => `🌊 ${line}`).join("\n");
}

/** every answer to `q` by rarity, the rarest first, with yours (by name) marked */
function answerList(q: Question, yours: string | null | undefined): HTMLElement {
  const sections = Object.values(Rarity).reverse().flatMap((tier) => {
    const these = q.answers.filter((a) => a.rarity === tier);
    return these.length ? [tinted(box("list-tier",
      box("list-head", `${starText(tier)} ${TIERS[tier].label}`, el("span", `${TIERS[tier].metres} m`)),
      ...these.map((a) => box(a.name === yours ? "list-answer yours" : "list-answer", a.name,
        ...(q.explains[a.name] ? [el("span", q.explains[a.name])] : [])))), tier)] : [];
  });
  return box("list-scroll", ...sections);
}

preloadConvene();
preloadSound();

// Enter anywhere presses the screen's one main button (Dive, Next, Results, Surface), whatever has focus; the
// answer box keeps its own Enter, and an open dialog its own
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || picker.open || dev.open || e.target instanceof HTMLInputElement
    || e.target instanceof HTMLSelectElement) return;
  e.preventDefault();
  if (!e.repeat) app.querySelector<HTMLButtonElement>("button.primary")?.click();
});

// an unfinished dive is finished first, an earlier day's daily or an endless one; a finished one stays on its
// results until the day's daily is due
const saved = loadDive();
if (saved && (!saved.surfaced || dailyDone())) resume(saved);
else nextDive();
