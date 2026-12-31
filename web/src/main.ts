import { conveneBurst, playConvene, preloadConvene, REVEAL_STARS } from "./fx/convene.js";
import { ROUNDS, dailyAt, dailyDate, dailyNumber, dailySeed, dailyStart, today } from "./game/dives.js";
import { addRun, dropRuns, runs, type Run } from "./game/history.js";
import { findAnswer, nearest } from "./game/match.js";
import { Ocean, STEP_METRES } from "./sea/ocean.js";
import { creditsButton, kofiLink } from "./credits.js";
import { DEV, clearSaves, devSave } from "./dev-save.js";
import { box, button, el, menu, outLink, tinted } from "./dom.js";
import { resnow, titleBlock } from "./title.js";
import { eventOn, eventPicker, eventToggle } from "./events.js";
import { DEFAULT_PEEBS, PEEBS, SECTIONS, dressPeeb, eraOf, peebNode, type Peeb } from "./sea/peebs.js";
import { explain, type Question, type Rated } from "./data/model.js";
import { QUESTIONS } from "./data/questions.js";
import { playFireworks, readyFireworks, stopFireworks } from "./fx/fireworks.js";
import { conveneCue, ding, miss, preloadSound, promptCue, soundControls, splash, startBubbles, wrong } from "./fx/sound.js";
import { deeperThan, spread } from "./game/spread.js";
import { count as countEvent } from "./stats.js";
import { Rarity, TIERS } from "./data/tiers.js";

const SECONDS = 25;
/** linked from a shared result */
const SITE_URL = "https://wuwillion.com";
const COPIED_MS = 2000;
/** the results' fade in and out (.done in style.css) */
const FADE_MS = 500;
/** the last seconds, when the timer and the dock turn hot */
const HOT_SECONDS = 5;
/** typed as an answer on the dev server, as are the two below, starts the dive over */
const RESET = "-reset";
/** typed as an answer (-end3, say), scores this and every prompt after it as an answer with that many stars (a miss
 *  where it has none, or with 0 or none given), and goes to the results from that depth: temporary, to test */
const END = /^-end([0-6])?$/;
/** typed as an answer (-5, say), scores as one of the prompt's answers with that many stars, or (-0, -miss) as a
 * miss: temporary, to test */
const FORCE = /^-([0-6]|miss)$/;
/** every answer the three above take, for a near miss of one to be corrected to it */
const COMMANDS = [RESET, "-end", "-miss", ..."0123456".split("").flatMap((n) => [`-end${n}`, `-${n}`])];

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

/** the daily in play, kept between visits, the same for everyone everywhere */
interface Dive {
  /** its day's seed: one saved before the day was given another is not that day's dive */
  seed: number;
  /** its number, from 1 */
  index: number;
  /** each prompt answered so far, by the answer's name, null where time ran out */
  answers: (string | null)[];
  /** ms left on the open prompt's clock, which stops while the page is closed */
  left?: number;
  /** what is typed in the open prompt's answer box */
  typed?: string;
  /** by prompt, what was left typed where time ran out on no answer */
  tried?: (string | null)[];
  /** when it was begun, in ms since 1970; missing from one begun before this was kept */
  started?: number;
}
/** the begun dives not finished */
const DIVES_KEY = "wuwillion.dive";
const newDaily = (index = today()): Dive => ({ seed: dailySeed(index), index, answers: [] });
let dive = newDaily();
/** what tells one dive, or the run it was scored as, from another */
type DiveId = Pick<Dive, "seed" | "index">;
const sameDive = (a: DiveId, b: DiveId): boolean => a.seed === b.seed && a.index === b.index;
/** what the visit counts call it: a replay if begun after its day */
const kindOf = (d: Dive): string => ((d.started ?? 0) < dailyStart(d.index + 1) ? "daily" : "replay");
/** save the dive in play; `keep` false throws it away */
function saveDive(keep = true): void {
  const others = loadDives().filter((d) => !sameDive(d, dive));
  localStorage.setItem(DIVES_KEY, JSON.stringify(keep ? [...others, dive] : others));
}
// an open prompt's clock to the last moment, as the page is closed, reloaded or put away
const asking = (): boolean => app.dataset.phase === "answering";
addEventListener("pagehide", () => asking() && saveDive());
document.addEventListener("visibilitychange", () => document.hidden && asking() && saveDive());
// Back to the page as the browser froze it opens it anew, as what is saved may have changed since: out of any phase
// first, or leaving would save the open dive again
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  delete app.dataset.phase;
  location.reload();
});

/** whether a link may ask for `day`: a past one, never one to come but in dev */
const linkable = (day: number): boolean => day < today() || (DEV && day > today());
/** the day the page's link asks for (?day=3), unless it is finished; in dev, finished too */
function linkedDay(): number | undefined {
  const day = Number(new URLSearchParams(location.search).get("day"));
  return Number.isInteger(day) && day > 0 && linkable(day) && (DEV || !isPlayed(newDaily(day))) ? day : undefined;
}
/** put `day` in the page's address if it may be linked, so a reload goes on with it, else take out the one there */
const showDay = (day = today()): void =>
  history.replaceState(null, "", location.pathname + (linkable(day) ? `?day=${day}` : ""));

const isPlayed = (d: DiveId, scored = runs()): boolean => scored.some((run) => sameDive(run, d));
/** the latest past daily not finished yet, if any */
function dayToReplay(): number | undefined {
  const scored = runs();
  let day = today() - 1;
  while (day > 0 && isPlayed(newDaily(day), scored)) day--;
  return day > 0 ? day : undefined;
}

const isBegun = (d: Dive): boolean => d.left !== undefined || d.answers.length > 0;
function loadDives(): Dive[] {
  try {
    return [JSON.parse(localStorage.getItem(DIVES_KEY) ?? "[]") as Dive | null].flat().filter((d): d is Dive =>
      // an index of 0 is an endless dive's, from before they were taken out
      Number.isInteger(d?.seed) && Number.isInteger(d?.index) && d!.index > 0
      && Array.isArray(d!.answers) && isBegun(d!) && d!.answers.length < ROUNDS);
  } catch {
    return []; // an unreadable save just means a new dive
  }
}

// over the sea while diving: a diamond per prompt, centred at the top, and the depth (the score) on the left, level
// with the peeb, the depth marks passing it
const dots = box("dots");
const count = box("count");
// as tall as the waterline is far down the page, so the sea keeps to where style.css puts it
const level = box("level");
new ResizeObserver(([e]) => { ocean.waterline = Math.round(e!.contentRect.height); }).observe(level);
app.append(level, box("hud", box("hud-mid", dots, count)), box("gauge", ocean.depth));
const screen = box("screen");
app.append(screen);
const corner = soundControls();
corner.prepend(eventToggle(() => {
  resnow();
  stopFireworks();
}));
// the corner across from it, on every screen: the credits, closing the results before they open, and the Ko-fi link
const leftCorner = box("left-corner", creditsButton(() => app.dataset.phase === "done" && closeResults()), kofiLink());
document.body.append(corner, leftCorner);
startBubbles(() => ocean.speed);
ocean.splashed = splash;

// the peeb you dive as, picked from a grid of every emote under the start's Dive and kept between visits;
// until one is picked, one of the defaults at random, kept too so a reload never swaps it
const PEEB_KEY = "wuwillion.peeb";
const savedPeeb = localStorage.getItem(PEEB_KEY);
let myPeeb = PEEBS.some((p) => p.file === savedPeeb)
  ? savedPeeb!
  : DEFAULT_PEEBS[Math.floor(Math.random() * DEFAULT_PEEBS.length)]!;
localStorage.setItem(PEEB_KEY, myPeeb);
// the tab's picture: four others at random, none the artist's nor your own pick
const tabPeebs = [0, 1, 2, 3].map(() => peebNode());
const tabPeeb = box("peeb-quad", ...tabPeebs);
// the newest major version first, each in release order, the own sections after (in SECTIONS' order)
const listed = (p: Peeb): number => (p.section ? 1 + SECTIONS.indexOf(p.section) : 0);
const inOrder = [...PEEBS].sort((a, b) => listed(a) - listed(b) || Math.floor(b.release) - Math.floor(a.release)
  || a.release - b.release || (a.file < b.file ? -1 : 1));
const picks = inOrder.map((p) => {
  const pick = button("", p.file === myPeeb ? "peeb-pick on" : "peeb-pick", () => {
    myPeeb = p.file;
    localStorage.setItem(PEEB_KEY, myPeeb);
    for (const other of picks) other.classList.toggle("on", other === pick);
    showPeeb();
    ocean.dropIn();
    picker.close();
  });
  pick.title = `${p.name} (${p.artist ?? "by @yumetheyumyum"})`;
  pick.append(peebNode(p.file, true), el("span", p.name));
  return pick;
});
// the artist's credit, worded and linked as on phrololab
const artist = outLink("@yumetheyumyum", "https://carrotbang.carrd.co/");
const credit = box("picker-credit", "Most icons by ", artist);
// the peebs not by @yumetheyumyum, a line for each note: "Brant, Lupa, …: artist unknown"
const notes = [...new Set(PEEBS.flatMap((p) => p.artist ?? []))];
credit.title = notes.map((n) => `${PEEBS.filter((p) => p.artist === n).map((p) => p.name).join(", ")}: ${n}`)
  .join("\n");
const picker = menu("peebs", "Choose your resonator", [credit], box("peeb-grid", ...picks.flatMap((pick, i) => {
  const era = eraOf(inOrder[i]!);
  return i && era === eraOf(inOrder[i - 1]!) ? [pick] : [box("era", el("span", era)), pick];
})));
document.body.append(picker);

if (DEV) {
  // the dev menu, built on its first opening, at once if it was left open
  const openDev = (): void => void import("./dev.js").then((d) => d.openDev());
  // everything saved but the event picked, gone, as on a first visit: out of any phase first, or leaving would save
  // the open dive again
  const clearData = (): void => {
    delete app.dataset.phase;
    clearSaves();
    showDay();
    location.reload();
  };
  // any daily by its number, those to come too: picking one opens it as it was left, Enter begins it anew
  const day = el("input");
  day.type = "number";
  day.min = "1";
  day.value = String(linkedDay() ?? today());
  const goToDay = (anew: boolean): void => {
    if (!day.value || !day.reportValidity()) return;
    if (asking()) saveDive();
    delete app.dataset.phase;
    if (anew) {
      dropRuns(day.valueAsNumber);
      localStorage.setItem(DIVES_KEY, JSON.stringify(loadDives().filter((d) => d.index !== day.valueAsNumber)));
    }
    showDay(day.valueAsNumber);
    location.reload();
  };
  day.addEventListener("change", () => goToDay(false));
  day.addEventListener("keydown", (e) => e.key === "Enter" && goToDay(true));
  const dayBox = el("label", "Day");
  dayBox.className = "dev-open dev-day";
  dayBox.append(day);
  leftCorner.append(box("dev-bar", button("Dev", "dev-open", openDev),
    button("Clear data", "dev-open", clearData), eventPicker(), dayBox));
  if (devSave.open) openDev();
}

function showPeeb(): void {
  ocean.wear(myPeeb);
  const others = PEEBS.filter((p) => p.section !== "Artist" && p.file !== myPeeb).map((p) => p.file);
  for (const peeb of tabPeebs) dressPeeb(peeb, others.splice(Math.floor(Math.random() * others.length), 1)[0]!);
}
showPeeb();

/** the open prompt's clock, or the start's countdown, stopped as another screen shows */
let clock = 0;

/** set the phase the sheet shows (intro, answering, feedback, done) and the HUD for prompt `at` */
function show(phase: string, at: number, ...kids: Node[]): void {
  clearInterval(clock);
  app.dataset.phase = phase;
  ocean.think(phase === "answering");
  ocean.grabbable = phase !== "done";
  dots.replaceChildren(...round.map((_, i) => {
    const dot = el("i");
    const hit = results[i];
    if (hit) tinted(dot, hit.rarity).className = "hit";
    else if (i < results.length) dot.className = "miss";
    else if (i === at) dot.className = "cur";
    return dot;
  }));
  count.textContent = `Prompt ${at + 1} / ${round.length}`;
  // anything fading out (linger) stays where it is till it is gone, moving it would restart its animations; the
  // new screen fades in as it goes, on the same curve, so neither shows before the other
  for (const node of [...screen.children]) if (!node.classList.contains("leaving")) node.remove();
  const arriving = screen.children.length ? kids.filter((kid) => kid instanceof Element) : [];
  for (const kid of arriving) kid.classList.add("arriving");
  screen.append(...kids);
  // nothing in it can be pressed till it has faded in (the click guard below)
  for (const kid of arriving) {
    const arrived = (): void => kid.classList.remove("arriving");
    void Promise.all(kid.getAnimations().map((a) => a.finished)).then(arrived, arrived);
  }
}

// a click (or Enter, or Space) on anything still fading in, or out, does nothing
document.addEventListener("click", (e) => {
  if (!(e.target instanceof Element) || !e.target.closest(".arriving, .leaving")) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}, true);

/** fade `node` out where it is on the screen, through the next show, then take it off; nothing in it pressable */
function linger(node: Element): void {
  node.classList.add("leaving");
  setTimeout(() => node.remove(), FADE_MS);
}

// the prompt card's height, kept on the page (style.css's --card-h) so the gaps round the peeb can make room for it;
// set on the next frame, as it can move the waterline, whose own observer (level) may not run twice in one
const cardSize = new ResizeObserver(([e]) => {
  const height = Math.ceil(e!.target.getBoundingClientRect().height);
  requestAnimationFrame(() => app.style.setProperty("--card-h", `${height}px`));
});

function card(question: Question, ...rest: Node[]): HTMLElement {
  return box("card", box("prompt", question.prompt), ...rest);
}

// make a dive the one in play: its prompts drawn again from its number, its answers looked up by name, or by an alias
// where the name was another when it was saved
function take(saved: Dive): void {
  dive = saved;
  showDay(saved.index);
  round = dailyAt(saved.index);
  results.length = 0;
  const answers = saved.answers.slice(0, round.length);
  results.push(...answers.map((name, i) => round[i]!.answers.find((a) => a.name === name)
    ?? round[i]!.answers.find((a) => name !== null && a.aliases?.includes(name))));
}

// pick the dive in play, already begun, back up on the screen it was on
function resume(): void {
  // the peeb starts back where the dive left it, not diving there again; it rises only on Surface
  ocean.jumpTo(depthOf());
  if (dive.left !== undefined) playRound(round[results.length]!, dive.left);
  else showFeedback(false);
}

// take up past day `day`, the link's if it has one, else today's, finished or not
function nextDive(day = linkedDay()): void {
  const daily = newDaily(day);
  take(loadDives().find((d) => sameDive(d, daily)) ?? daily);
}

function showStart(): void {
  const played = isPlayed(dive) && linkedDay() !== dive.index;
  const kind = dive.index < today() ? "Replay Dive" : isBegun(dive) ? "Resume Daily" : "Daily Dive";
  const label = `${kind} ${dailyNumber(dive.index)}`;
  // one begun before goes on from its depth and its open prompt's clock
  const begin = (): void => {
    if (!isBegun(dive)) {
      dive.started = Date.now();
      countEvent(`begin-${kindOf(dive)}-${dive.index}`);
    }
    if (results.length) ocean.diveTo(depthOf());
    playRound(round[results.length]!, dive.left);
  };
  const start = button(label, "primary begin", () => {
    // left open past the day's end, the start asks the new day's daily
    if (dive.index !== today() && !isBegun(dive)) nextDive();
    begin();
  });
  // under the countdown, the latest past daily still to finish, going on if begun
  const day = played ? dayToReplay() : undefined;
  const replay = day && button(`Replay Dive ${dailyNumber(day)}`, "primary begin", () => {
    nextDive(day);
    begin();
  });
  // finished, it is grayed out, counting down to the next day's; pressed, it only knocks
  const countdown = button("", "begin countdown", wrong);
  // opened on your own pick, so Enter keeps it rather than following the credit's link
  const peebTab = button("", "peeb-tab", () => {
    picker.showModal();
    picks.find((pick) => pick.classList.contains("on"))?.focus();
  });
  peebTab.append(el("span", "Resonator"), tabPeeb);
  // the last scored dive's results, once there is one
  const last = runs().at(-1);
  const lastTab = last && button("", "last-tab", () => showRun(last));
  // the label and the depth
  lastTab?.append(el("span", "Last dive"), el("b", `${last!.total} m`));
  // no card on the start: laid out as on a first visit, whatever prompt came before
  cardSize.disconnect();
  app.style.removeProperty("--card-h");
  show("intro", 0,
    titleBlock((x) => ocean.surfaceAt(x)),
    box("begin-wrap", ...(played ? [box("begin-pair", countdown, ...(replay ? [replay] : []))]
      : [start, box("meta", `${round.length} questions`, el("span", "◆"), `${SECONDS} seconds each`)])),
    box("start-tabs", ...(lastTab ? [lastTab] : []), peebTab),
    box("disclaimer", "Not affiliated with or endorsed by Kuro Games"));
  // Safari scrolls late, to whatever has the focus by then: the end of the results, if they open over this
  (replay || start).focus({ preventScroll: true });
  if (!played) return;
  const tick = (): void => {
    const left = dailyStart(dive.index + 1) - Date.now();
    if (left > 0) {
      countdown.textContent = `Dive ${dailyNumber(dive.index + 1)} in ${clockText(left)}`;
    } else {
      nextDive();
      showStart();
    }
  };
  clock = setInterval(tick, 100);
  tick();
}

/** `ms` as hours, minutes and seconds: 5:07:09 */
function clockText(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const two = (n: number): string => String(n).padStart(2, "0");
  return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
}

/** ask `question`, with `ms` left on its clock (all of it, unless picked back up) */
function playRound(question: Question, ms = SECONDS * 1000): void {
  const at = results.length;
  // again on each prompt, as the dive's day may have ended since
  showDay(dive.index);
  dive.left = ms;
  saveDive();
  const digits = box("digits", String(Math.ceil(ms / 1000)));
  const timerRing = box("ring", digits);
  // a textarea, as Chrome on Android puts its bar of passwords, cards and addresses over the keyboard for an input
  const input = el("textarea");
  input.rows = 1;
  input.autocomplete = "off";
  input.autocapitalize = "off";
  input.setAttribute("autocorrect", "off");
  input.spellcheck = false;
  input.enterKeyHint = "go";
  input.placeholder = "type your answer...";
  input.setAttribute("aria-label", "Your answer");
  input.value = dive.typed ?? "";
  const send = el("button", "Dive");
  send.className = "primary";
  // pressed, it leaves the focus in the answer box, so a phone's keyboard stays up and the dock holds still; not by
  // pointerdown, which in Safari takes the click with it
  send.addEventListener("mousedown", (e) => e.preventDefault());
  const form = el("form");
  form.className = "dock-inner";
  // a miss at once, whatever is typed; not on a phone (style.css)
  const skip = button("Skip", "skip", () => showResult(undefined));
  form.append(timerRing, box("input-col", input), send, skip);
  const feedback = box("feedback");
  const dock = box("dock", form);
  const prompt = card(question, box("hint", "Rarer answers dive deeper!"));
  show("answering", at, box("over-peeb asking", prompt), feedback, dock);
  cardSize.disconnect();
  cardSize.observe(prompt);
  promptCue();
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);

  // Enter corrects a near miss into the box and submits an exact one; time running out does both at once.
  // In DEV, RESET throws the dive away: back to the surface to begin again; END surfaces with the rest scored
  const submit = (final: boolean): void => {
    const text = input.value.trim();
    // a near miss of a command corrected into the box, as an answer's is
    const secret = DEV && !final && text.startsWith("-") ? text.toLowerCase() : "";
    const command = secret && nearest(secret, COMMANDS);
    if (command && command !== secret) {
      input.value = command;
      feedback.className = "feedback";
      feedback.textContent = "Corrected: Enter to lock it in";
      return;
    }
    if (secret === RESET) {
      ocean.diveTo(0);
      saveDive(false);
      nextDive();
      return showStart();
    }
    const ending = END.exec(secret);
    if (ending) {
      results.push(...round.slice(results.length)
        .map((q) => q.answers.find((a) => TIERS[a.rarity].stars === Number(ending[1]))));
      keepAnswers();
      ocean.jumpTo(depthOf());
      return surface();
    }
    const forcing = FORCE.exec(secret);
    if (forcing) {
      const stars = forcing[1] === "miss" ? 0 : Number(forcing[1]);
      const forced = question.answers.find((a) => TIERS[a.rarity].stars === stars);
      if (forced || !stars) {
        return showResult(forced);
      }
      input.value = "";
      feedback.className = "feedback reject";
      feedback.textContent = `No ${forcing[1]}★ answer here`;
      return;
    }
    const match = findAnswer(text, question);
    if (final || match?.exact) {
      showResult(match?.answer, text);
    } else if (match) {
      input.value = match.name;
      feedback.className = "feedback";
      feedback.textContent = "Corrected: Enter to lock it in";
    } else {
      wrong();
      if (!text) return;
      // kept, to be put right, and selected, to be typed over
      input.select();
      feedback.className = "feedback reject";
      feedback.textContent = `Not accepted: ${text}`;
    }
  };

  const endsAt = performance.now() + ms;
  clock = setInterval(() => {
    const ms = Math.max(0, endsAt - performance.now());
    const left = Math.ceil(ms / 1000);
    const second = digits.textContent !== String(left);
    const typed = dive.typed !== input.value;
    dive.left = ms;
    dive.typed = input.value;
    // saved as the second or the box changes, and as the page goes (below)
    if (second || typed) saveDive();
    if (second) digits.textContent = String(left);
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

  // Enter, a phone keyboard's too, submits rather than starting a new line
  input.addEventListener("beforeinput", (e) => {
    if (e.inputType !== "insertLineBreak") return;
    e.preventDefault();
    form.requestSubmit();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submit(false);
    input.focus();
  });
}

/** with what was typed, kept where time ran out on no answer */
function showResult(hit: Rated | undefined, typed = ""): void {
  if (!hit && typed) (dive.tried ??= [])[results.length] = typed;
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
  if (results.length < round.length) return;
  addRun(runOf());
  showDay();
  countEvent(`score-${kindOf(dive)}-${dive.index}-${depthOf()}`);
}

/** the dive in play as the history keeps it */
function runOf(): Run {
  return {
    mode: "daily", seed: dive.seed, index: dive.index, started: dive.started, finished: Date.now(),
    total: depthOf(),
    answers: round.map((q, i) => {
      const hit = results[i];
      const typed = hit ? undefined : dive.tried?.[i] ?? undefined;
      return { prompt: q.prompt, answer: hit?.name ?? null, ...typed && { typed }, rarity: rarityOf(hit),
        metres: metresOf(hit) };
    }),
  };
}

/** how many times round the peeb spins landing an answer of so many stars: 3★ once, 4★ twice, 5★ four times */
const SPINS = [0, 0, 0, 1, 2, 4];
/** the colour `d` m into a dive landing at `rarity`: each tier's at its depth, blended between, none past its own */
function tintAt(d: number, rarity: Rarity): string {
  const stops = Object.values(Rarity).slice(0, TIERS[rarity].stars + 1).map((r) => TIERS[r]);
  const i = stops.findIndex((t) => t.metres >= d);
  if (i < 0) return stops.at(-1)!.color;
  const [a, b] = [stops[Math.max(0, i - 1)]!, stops[i]!];
  const p = b.metres > a.metres ? (d - a.metres) / (b.metres - a.metres) : 1;
  return `color-mix(in oklch, ${b.color} ${(p * 100).toFixed(1)}%, ${a.color})`;
}

/** the dive to the last answer's depth, its colour blending tier to tier on the way, then its rarity and Next; with
 *  `reveal`, dings on the way, a convene for 4★ or rarer and a spin on landing */
function showFeedback(reveal: boolean): void {
  const hit = results[results.length - 1];
  const answer = hit?.name ?? dive.tried?.[results.length - 1];
  const rarity = rarityOf(hit);
  const stars = TIERS[rarity].stars;
  const convene = reveal && stars >= REVEAL_STARS;
  const wrap = box("next-wrap");
  if (reveal && !stars) miss();
  // in the prompt card's place: the rarity (its room kept till landing), the answer, the metres counting up and any
  // note, all in the miss's grey to start so the colour gives nothing away
  const tier = box("said-tier", TIERS[rarity].label);
  const metres = document.createTextNode("0");
  const said = tinted(box("said",
    tier, ...(answer ? [box("said-answer", `“${answer}”`)] : []),
    // a miss goes nowhere, so it has no metres
    ...(stars ? [box("said-pts", metres, el("span", "\u00a0m"))] : []),
    // why it counts, where the data tells, under the metres on landing
    ...(hit && explain(hit) ? [box("said-why", explain(hit))] : [])), Rarity.Miss);
  show("feedback", results.length - 1, wrap);
  // the dive from the depth before this answer, timed as one from there wherever the peeb is; without the reveal
  // (picked back up), it is there already
  const from = reveal ? depthOf() - TIERS[rarity].metres : depthOf();
  let counting = true;
  const tick = (): void => {
    if (!counting || !said.isConnected) return;
    const d = Math.min(TIERS[rarity].metres, Math.max(0, ocean.progress * (depthOf() - from)));
    metres.data = String(Math.round(d));
    said.style.setProperty("--tc", tintAt(d, rarity));
    requestAnimationFrame(tick);
  };
  const land = (): void => {
    counting = false;
    metres.data = String(TIERS[rarity].metres);
    tinted(said, rarity).classList.add("landed");
    const go = results.length < round.length
      ? button("Next", "primary", () => playRound(round[results.length]!))
      : button("Surface", "primary", surface);
    wrap.append(go);
    go.focus();
  };
  // lands once the dive and any convene are both over
  let waiting = convene ? 2 : 1;
  const over = (): void => {
    if (!--waiting) land();
  };
  // at once, a rise still under way (Surface's, an answer given before it got up) turned straight to the new depth
  wrap.before(box("over-peeb", said));
  ocean.diveTo(depthOf(), () => {
    // a 3★ or rarer peeb spins as it lands, the convene or no, SPINS[stars] times
    const turns = SPINS[stars] ?? 0;
    if (reveal && turns > 0) ocean.spin(turns, 900 + 500 * turns);
    over();
  }, from);
  tick();
  // a ding and a bubble as each of the dive's steps ends, the landing's included, each a note higher; none for a miss
  for (let n = 0; reveal && (n + 1) * STEP_METRES <= depthOf() - from; n++) {
    ocean.passing(from + (n + 1) * STEP_METRES, () => {
      ding(n);
      ocean.bubble();
    });
  }
  const rarities = Object.values(Rarity);
  // a reveal's convene comes in 10 m past the tier before its own
  if (convene) ocean.passing(from + TIERS[rarities[stars - 1]!].metres + 10, startConvene);
  function startConvene(): void {
    const cue = conveneCue(stars, conveneBurst(stars));
    // skipped, the cue fades with the reveal; otherwise its tail rings on
    void playConvene(stars).then((skipped) => {
      if (skipped) cue();
      over();
    });
  }
}

function letOff(): void {
  playFireworks(ocean.air, ocean.waterline, (x) => ocean.wavesAt(x));
}
// the finished dive's results open at once, the peeb rising to the top behind them as the next dive starts
function surface(): void {
  const run = runOf();
  // New Year's fireworks as it gets there, fetched by now unless the event has only just begun
  const festive = eventOn("new years");
  if (festive) readyFireworks();
  ocean.diveTo(0, () => festive && letOff());
  nextDive();
  showStart();
  showRun(run);
}

/** the start shown underneath (its title fading in), the results laid back over it fading out, then gone */
function closeResults(): void {
  linger(screen.querySelector(".done:not(.leaving)")!);
  showStart();
}

/** a run's results, as scored, over the dimmed sea, with Close (back to the start) beside Copy and Share */
function showRun(run: Run): void {
  const main = button("Close", "primary begin", closeResults);
  const rows = run.answers.map((a) => {
    const missed = a.rarity === Rarity.Miss;
    const row = box(missed ? "row miss" : "row",
      box("row-q", a.prompt),
      box("row-answer", missed && !a.typed ? TIERS[a.rarity].label : `“${a.answer ?? a.typed}”`),
      box("row-pts", `${a.metres} m`));
    return missed ? row : tinted(row, a.rarity);
  });
  // a row (its › the keyboard's way in) opens or closes every answer to its prompt in a panel beside the rows, or
  // over them when too narrow, with Back; a prompt no longer in the game has none to open
  const panel = box("answers");
  const review = box("review", box("rows", ...rows), panel);
  let open = -1;
  const pick = (i: number): void => {
    open = i;
    review.classList.toggle("open", open >= 0);
    rows.forEach((r, j) => r.classList.toggle("on", j === open));
  };
  // in the questions' own text, after a chevron drawn as the rows' is, turned back
  const back = button("Back", "answers-back", () => pick(-1));
  back.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>');
  rows.forEach((row, i) => {
    const question = QUESTIONS.find((q) => q.prompt === run.answers[i]!.prompt);
    if (!question) return;
    const more = el("button");
    more.className = "row-more";
    more.type = "button";
    more.setAttribute("aria-label", "Every answer");
    // a chevron drawn, not typed, so it sits in the row's middle whatever the font's metrics
    more.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
    row.append(more);
    // closing keeps the list, so it is still there as it slides or narrows away
    row.addEventListener("click", () => {
      pick(open === i ? -1 : i);
      if (open >= 0) panel.replaceChildren(back, answerList(question, run.answers[i]!.answer));
    });
  });
  // the dive as a line of squares, one per prompt by its rarity, with the depth, its % and the site: Copy puts it on
  // the clipboard; Share, only where the device has a share sheet, hands it to that
  const text = shareText(run);
  const copyLabel = el("span", "Copy");
  const copy = button("", "begin share", () => {
    void navigator.clipboard.writeText(text).then(() => {
      countEvent("share");
      copyLabel.textContent = "Copied";
      setTimeout(() => (copyLabel.textContent = "Copy"), COPIED_MS);
    });
  });
  // the copy mark: two sheets, one over the other
  copy.append(copyLabel);
  copy.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M15 9V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 '
    + '5.5v8A1.5 1.5 0 0 0 5.5 15H9"/></svg>');
  const sending = [copy];
  if (typeof navigator.share === "function" && (navigator.canShare?.({ text }) ?? true)) {
    // closing the sheet unshared, or a refusal, leaves things as they were
    const share = button("", "begin share", () =>
      void navigator.share({ text }).then(() => countEvent("share")).catch(() => undefined));
    // the share mark: an arrow out of a box's corner, as for a new tab
    share.append(el("span", "Share"));
    share.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true">'
      + '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11'
      + 'A1.5 1.5 0 0 1 5.5 6H10"/></svg>');
    sending.push(share);
  }
  const when = run.mode === "daily"
    ? `Daily Dive ${dailyNumber(run.index)} · ${dailyDate(run.index)}`
    : "Endless Dive";
  const done = box("done", box("done-inner",
    box("done-when", when),
    box("done-total", String(run.total), el("span", " m")),
    spread(run.total, run.answers.length),
    review,
    box("done-actions", main, box("done-send", ...sending))));
  // whatever was on screen (the start, opened from it) fades out under the results fading in
  for (const node of screen.children) linger(node);
  show("done", round.length - 1, done);
  // on a screen too short for it all, it opens at its top, not scrolled down to Close
  main.focus({ preventScroll: true });
}

function shareText(run: Run): string {
  const name = run.mode === "daily"
    ? `Wuwillion Daily ${dailyNumber(run.index)}`
    : "Wuwillion Endless";
  const squares = run.answers.map((a) => TIERS[a.rarity].emoji).join("");
  const most = run.answers.length * TIERS[Rarity.Wuwillion].metres;
  const deeper = deeperThan(run.total, run.answers.length);
  return [name, squares, `${run.total} / ${most} m deep`, deeper, SITE_URL].map((line) => `🌊 ${line}`).join("\n");
}

/** every answer to `q` by rarity, the rarest first, with yours (by name) marked */
function answerList(q: Question, yours: string | null | undefined): HTMLElement {
  const sections = Object.values(Rarity).reverse().flatMap((tier) => {
    const these = q.answers.filter((a) => a.rarity === tier);
    return these.length ? [tinted(box("list-tier",
      box("list-head", TIERS[tier].label, el("span", `${TIERS[tier].metres} m`)),
      ...these.map((a) => box(a.name === yours ? "list-answer yours" : "list-answer", a.name,
        ...(explain(a) ? [el("span", explain(a))] : [])))), tier)] : [];
  });
  return box("list-scroll", ...sections);
}

void preloadConvene();
preloadSound();
if (eventOn("new years")) readyFireworks();

// Enter anywhere presses the screen's main button (Dive, Next, Surface, Close), never one fading in or out; the
// answer box and an open dialog keep their own Enter
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || document.querySelector("dialog[open]")
    || (e.target as Element).closest("input, textarea, .dropdown")) return;
  const main = [...app.querySelectorAll<HTMLButtonElement>("button.primary")]
    .find((b) => !b.closest(".arriving, .leaving"));
  // with none (the countdown with nothing to replay), Enter presses whatever has the focus, as it would anyway
  if (!main) return;
  e.preventDefault();
  if (!e.repeat) main.click();
});

nextDive();
// one begun goes on at once, as on a reload
if (isBegun(dive)) {
  resume();
} else {
  showStart();
}
