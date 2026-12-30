import type { Group } from "./data/group.js";
import { Difficulty, Family, baseOf, childrenOf, explain, groupsOf, nameOf, parentsOf, through, type Clause, type Entry, type Member, type Question, type Thing } from "./data/model.js";
import { POOL, QUESTIONS } from "./data/questions.js";
import { Rarity, starText, TIERS } from "./data/tiers.js";
import { difficultyOf } from "./game/dives.js";
import { devSave, saveDev as keep } from "./dev-save.js";
import { box, button, el, tinted } from "./dom.js";

// the dev menu, loaded by main.ts on its first opening: none of it is built until then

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
const ENTRY = new Map(POOL.entries.map((e) => [e.thing, e]));
const named = (t: Thing): string => nameOf(ENTRY.get(t)!);
const groupChip = (g: Group): HTMLElement => devChip(g, "var(--gold)", () => openGroup(g));
const GROUPS = new Set<string>(POOL.groups.map((g) => g.group));
const isGroup = (x: Thing | Group): x is Group => GROUPS.has(x);
const nameIn = (x: Thing | Group): string => (isGroup(x) ? x : named(x));
const tagChip = (x: Thing | Group): HTMLElement =>
  (isGroup(x) ? groupChip(x) : devChip(named(x), "var(--sea)", () => openTag(x)));
// a clause as boxes: its group, then its any, all (a list in it reads "A or B"), none, count ("3+ of" a list) and
// owns
function clauseBoxes(c: Clause): HTMLElement {
  const part = (label: string, tags: HTMLElement[]): HTMLElement[] => (tags.length ? [el("span", label), ...tags] : []);
  return box("dev-clause", ...(c.group ? [groupChip(c.group)] : []),
    ...part("any", (c.any ?? []).map(tagChip)),
    ...part("all", (c.all ?? []).flatMap((t) => (Array.isArray(t)
      ? t.flatMap((u, i) => (i ? [el("span", "or"), tagChip(u)] : [tagChip(u)])) : [tagChip(t)]))),
    ...part("none", (c.none ?? []).map(tagChip)),
    ...part("count", (c.count ?? []).flatMap(([of, least]) =>
      [el("span", `${least}+ of`), ...[of].flat().map(tagChip)])),
    ...part("owns", (c.owns ?? []).flatMap(([of, least]) =>
      [el("span", `${least}+ of`), ...[of].flat().map(tagChip)])),
    ...(c.ease ? [el("span", `${c.ease} tiers commoner`)] : []));
}
/** boxes under a header for each rarity, the common first, those of none first of all in grey */
function raritySections(
  items: [Rarity | undefined, (color: string) => HTMLElement][], unrated = "Unassigned",
): HTMLElement[] {
  const groups = [
    { title: unrated, color: "var(--dim)", rarity: undefined as Rarity | undefined },
    ...Object.values(Rarity).map((rarity) => ({
      title: `${TIERS[rarity].label} ${starText(rarity)}`, color: TIERS[rarity].color, rarity,
    })),
  ];
  return groups.flatMap(({ title, color, rarity }) => {
    const chips = items.filter(([r]) => r === rarity).map(([, chip]) => chip(color));
    const head = box("era", el("span", title));
    head.style.setProperty("--tc", color);
    return chips.length ? [head, box("dev-tags", ...chips)] : [];
  });
}
const detailLine = (label: string, ...value: (string | Node)[]): HTMLElement =>
  box("dev-detail-line", el("b", label), ...value);

// dev: every question on the left by family (those of none last), then the deprecated by version, each section by
// difficulty, a row (its prompt and answer count) opening on the right its answers and its clauses as boxes
const DIFFICULTIES = Object.values(Difficulty);
const retired = [...new Set(QUESTIONS.flatMap((q) => q.deprecated ?? []))];
const devSections = [
  ...[...Object.values(Family), undefined].map((family) => ({
    title: family ?? "No family", questions: QUESTIONS.filter((q) => q.family === family && !q.deprecated),
  })),
  ...retired.map((version) => ({
    title: `Deprecated from daily #${version}`, questions: QUESTIONS.filter((q) => q.deprecated === version),
  })),
].map(({ title, questions }) => ({
  title,
  questions: questions.sort((a, b) => DIFFICULTIES.indexOf(difficultyOf(a)) - DIFFICULTIES.indexOf(difficultyOf(b))),
})).filter((section) => section.questions.length);
const devOrder = devSections.flatMap((section) => section.questions);
const devRows = devOrder.map((q) => box("row dev-q", box("row-prompt", q.prompt),
  box("dev-q-count", `${q.answers.length} answers`)));
/** a difficulty's header in a family, over its rows: it hides with them */
interface DevSub {
  head: HTMLElement;
  rows: HTMLElement[];
}
const devSubs: DevSub[] = [];
/** a section in a dev list: its header's label, what hides with it, and each item by the texts a search finds it by */
interface DevGroup {
  name: string;
  key: string;
  label: HTMLElement;
  parts: HTMLElement[];
  items: [string[], HTMLElement][];
}
/** shows what a search finds in a dev list: each item with a text that has it, or, where names count, all of a
 * section whose name has it; a section with nothing shown hides, its count what shows, a folded one only its header;
 * gives back every item found */
function searchGroups(groups: DevGroup[], query: string, names: boolean): Set<HTMLElement> {
  const has = (text: string): boolean => text.toLowerCase().includes(query.trim().toLowerCase());
  const finds = new Set<HTMLElement>();
  for (const g of groups) {
    const all = names && has(g.name);
    const folded = devState.folded.includes(g.key);
    const shown = g.items.filter(([texts, node]) => {
      const found = all || texts.some(has);
      node.hidden = folded || !found;
      if (found) finds.add(node);
      return found;
    }).length;
    g.parts.forEach((part, i) => (part.hidden = !shown || (folded && i > 0)));
    g.parts[0]!.classList.toggle("folded", folded);
    g.label.textContent = `${g.name} (${shown})`;
  }
  return finds;
}
// a section's header, a click folding or unfolding it
function foldHead(key: string, label: HTMLElement): HTMLElement {
  const head = box("era dev-fold", label);
  head.addEventListener("click", () => fold(key, !devState.folded.includes(key)));
  return head;
}
function fold(key: string, folded: boolean): void {
  devState.folded = devState.folded.filter((k) => k !== key).concat(folded ? [key] : []);
  runSearch();
  saveDev();
}
// the names of every item a question's clauses ask for, so a search finds it by any
const askedFor = (q: Question): string[] => (q.from ?? []).flatMap((c) => [...c.group ? [c.group] : [],
  ...[c.any, c.all?.flat(), c.none, ...[c.count, c.owns].map((n) => n?.flatMap(([of]) => [of].flat()))]
    .flatMap((part) => (part ?? []).map(nameIn))]);
const questionGroups: DevGroup[] = devSections.map((section) => {
  const label = el("span");
  const items = section.questions.map((q): [string[], HTMLElement] =>
    [[q.prompt, ...askedFor(q)], devRows[devOrder.indexOf(q)]!]);
  const key = `Questions:${section.title}`;
  return { name: section.title, key, label, parts: [foldHead(key, label)], items };
});
// each family's header, then each difficulty's header over its rows
const devList = box("dev-rows", ...questionGroups.flatMap((g, i) => [...g.parts,
  ...DIFFICULTIES.flatMap((difficulty) => {
    const rows = devSections[i]!.questions.filter((q) => difficultyOf(q) === difficulty)
      .map((q) => devRows[devOrder.indexOf(q)]!);
    if (!rows.length) return [];
    const head = box("dev-sub", difficulty);
    devSubs.push({ head, rows });
    return [head, ...rows];
  })]));
const devPanel = box("dev-rows dev-detail");
let devOpen: Question | undefined;

// dev's Answers tab: on the left each group's things, the groups by name; one opens on the right its groups, aliases,
// note and base rarity, what it owns by their rarity, then what owns it
/** a thing on the Answers tab: its name, its boxes on the left (one a group listing it), and what it shows */
interface DevEntry {
  name: string;
  chips: HTMLButtonElement[];
  show: () => void;
}
const entries = new Map<string, DevEntry>();
function entryChip(thing: Thing, name: string, show: () => void, ...extra: Node[]): HTMLButtonElement {
  const chip = button(name, "dev-tag", () => {
    pickEntry(thing);
    saveDev();
  });
  chip.append(...extra);
  entries.set(thing, { name, chips: [...entries.get(thing)?.chips ?? [], chip], show });
  return chip;
}
const devGroup = (name: string, items: [string[], HTMLElement][]): DevGroup => {
  const label = el("span");
  const key = `Answers:${name}`;
  return { name, key, label, parts: [foldHead(key, label), box("dev-tags", ...items.map(([, chip]) => chip))], items };
};
// a thing is found by its name or what it owns ("model" finds every Resonator with a body model)
const itemEntry = (a: Entry): [string[], HTMLElement] =>
  [[nameOf(a), ...childrenOf(POOL, a.thing).map(([t]) => named(t))], entryChip(a.thing, nameOf(a), () => showItem(a))];
// a section per group of answers
const itemGroups: DevGroup[] = [...POOL.groups]
  .sort((a, b) => a.group.localeCompare(b.group, undefined, { numeric: true }))
  .map((g) => devGroup(g.group, g.entries.map(itemEntry)));
const itemRows = box("dev-rows", ...itemGroups.flatMap((g) => g.parts));
const itemPanel = box("dev-rows dev-detail");
let devEntry: string | undefined;
function pickEntry(key: string): void {
  devEntry = key;
  entries.forEach((e, k) => e.chips.forEach((c) => c.classList.toggle("on", k === key)));
  entries.get(key)!.show();
}
function showItem(a: Entry): void {
  const base = baseOf(a);
  // its group and default rarity, then its parents and children under their own dividers
  const section = (title: string, chips: HTMLElement[]): HTMLElement[] => {
    const head = box("era", el("span", title));
    head.style.setProperty("--tc", "var(--text)");
    return chips.length ? [head, box("dev-tags", ...chips)] : [];
  };
  itemPanel.replaceChildren(
    box("dev-detail-name", nameOf(a)),
    detailLine("Group", ...groupsOf(POOL, a.thing).map(groupChip)),
    detailLine("Rarity", tinted(box("dev-rarity", TIERS[base].label, el("b", starText(base))), base)),
    ...(a.aliases?.length ? [detailLine("Aliases", a.aliases.join(", "))] : []),
    ...(a.note ? [detailLine("Note", a.note)] : []),
    ...section("Parents", parentsOf(POOL, a.thing).map(linkChip)),
    ...section("Children", childrenOf(POOL, a.thing).map(linkChip)),
  );
}
// a parent or child in the colour of its rarity through the link (its default raised by the link's), with its note
const linkChip = ([t, r, note]: Member): HTMLElement => {
  const rarity = through(baseOf(ENTRY.get(t)!), r);
  return devChip(named(t), TIERS[rarity].color, () => openTag(t), ...(note ? [el("span", note)] : []));
};

// opening on the Answers tab, the search cleared: an item, or a group's section
function openOnAnswers(show: () => HTMLElement): void {
  search.value = "";
  runSearch();
  showTab("Answers");
  const node = show();
  // a thing in a folded section unfolds it
  const g = itemGroups.find((s) => s.items.some(([, n]) => n === node));
  if (g && devState.folded.includes(g.key)) fold(g.key, false);
  node.scrollIntoView({ block: "center" });
  saveDev();
}
const openEntry = (key: string): void => openOnAnswers(() => (pickEntry(key), entries.get(key)!.chips[0]!));
const openTag = (t: Thing): void => openEntry(t);
function openGroup(g: Group): void {
  const group = itemGroups.find((s) => s.name === g);
  if (group) openOnAnswers(() => group.parts[0]!);
}

const TABS = ["Questions", "Answers"] as const;
type DevTab = (typeof TABS)[number];
const tabBodies = {
  Questions: box("dev-body", devList, devPanel),
  Answers: box("dev-body", itemRows, itemPanel),
};
const tabButtons = TABS.map((tab) => button(tab,
  "picker-title dev-tab", () => {
    showTab(tab);
    search.focus();
    saveDev();
  }));
// one search for both tabs: Questions by prompt or the items and groups asked for, Answers by name, by tag, or
// by group (then all of it)
const search = el("input");
search.type = "search";
search.className = "dev-search";
search.placeholder = "Search";
// each tab's count what its search finds: a thing once, however many sections show it
function runSearch(): void {
  const questions = searchGroups(questionGroups, search.value, false).size;
  devSubs.forEach((sub) => (sub.head.hidden = sub.rows.every((row) => row.hidden)));
  const found = searchGroups(itemGroups, search.value, true);
  const answers = [...entries.values()].filter((e) => e.chips.some((c) => found.has(c))).length;
  const counts: Record<DevTab, number> = { Questions: questions, Answers: answers };
  TABS.forEach((tab, i) => (tabButtons[i]!.textContent = `${tab} (${counts[tab]})`));
}
search.addEventListener("input", () => {
  runSearch();
  saveDev();
});
const dev = el("dialog");
dev.className = "picker dev";
dev.append(
  box("picker-head", ...tabButtons, search, button("×", "picker-close", () => dev.close())),
  ...Object.values(tabBodies),
);

/** the dev menu as last left, kept between visits: open or not, its tab, question and item, the search,
 * each list's scroll, and the folded sections */
interface DevState {
  open: boolean;
  tab: DevTab;
  prompt?: string;
  answer?: string;
  rows: number;
  answers: number;
  listed: number;
  detail: number;
  query: string;
  folded: string[];
}
const CLOSED: DevState =
  { open: false, tab: "Questions", rows: 0, answers: 0, listed: 0, detail: 0, query: "", folded: [] };
const devState: DevState = { ...CLOSED, ...devSave };
// only the shown tab has scroll to read: a closed menu, or the hidden tab, keeps its last
function saveDev(): void {
  const scrolled = !dev.open ? {}
    : devState.tab === "Questions" ? { rows: devList.scrollTop, answers: devPanel.scrollTop }
    : { listed: itemRows.scrollTop, detail: itemPanel.scrollTop };
  const query = search.value;
  Object.assign(devState, scrolled, { open: dev.open, prompt: devOpen?.prompt, answer: devEntry, query });
  keep(devState);
}
function showTab(tab: DevTab): void {
  devState.tab = tab;
  pickText(undefined);
  TABS.forEach((t, i) => {
    tabBodies[t].hidden = t !== tab;
    tabButtons[i]!.classList.toggle("on", t === tab);
  });
  devList.scrollTop = devState.rows;
  devPanel.scrollTop = devState.answers;
  itemRows.scrollTop = devState.listed;
  itemPanel.scrollTop = devState.detail;
}
export function openDev(): void {
  dev.showModal();
  showTab(devState.tab);
  search.focus();
  saveDev();
}
function pickDev(i: number): void {
  devOpen = devOrder[i]!;
  devRows.forEach((r, j) => r.classList.toggle("on", j === i));
  const q = devOpen;
  devPanel.replaceChildren(
    box("dev-detail-name", q.prompt),
    detailLine("Difficulty", difficultyOf(q)),
    detailLine("Query", box("dev-from",
      ...(q.from ?? []).flatMap((c, i) => (i ? [el("span", "+"), clauseBoxes(c)] : [clauseBoxes(c)])))),
    ...(q.tell ? [detailLine("Told by", box("dev-from", ...q.tell.map(tagChip)))] : []),
    ...raritySections(q.answers.map((a) => [a.rarity, (color) =>
      devChip(a.name, color, () => openTag(a.thing), ...(explain(a) ? [el("span", explain(a))] : []))])),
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
document.body.append(dev);
const devAt = devOrder.findIndex((q) => q.prompt === devState.prompt);
if (devAt >= 0) pickDev(devAt);
if (devState.answer && entries.has(devState.answer)) pickEntry(devState.answer);
search.value = devState.query;
runSearch();
showTab(TABS.includes(devState.tab) ? devState.tab : "Questions");
