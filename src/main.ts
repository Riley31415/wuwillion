import { conveneBurst, playConvene, preloadConvene, REVEAL_STARS } from "./fx/convene.js";
import { ROUNDS, dailyDate, dailyNumber, diveAt, today } from "./game/dives.js";
import { addRun, runs, type Mode, type Run } from "./game/history.js";
import { findAnswer, nearest } from "./game/match.js";
import { Ocean } from "./sea/ocean.js";
import { DEV_KEY, box, button, el, tinted } from "./dom.js";
import { titleBlock } from "./title.js";
import { DEFAULT_PEEBS, PEEBS, SECTIONS, eraOf, peebSrc, type Peeb } from "./sea/peebs.js";
import { explain, type Question, type Rated } from "./data/model.js";
import { QUESTIONS } from "./data/questions.js";
import { DING_FIRST, DING_METRES, conveneCue, ding, miss, preloadSound, promptCue, soundControls, splash, startAmbience, wrong } from "./fx/sound.js";
import { spread } from "./game/spread.js";
import { Rarity, TIERS } from "./data/tiers.js";

const SECONDS = 25;
/** linked from a shared result */
const SITE_URL = "https://wuwillion.com";
const COPIED_MS = 2000;
/** the results' fade in and out (.done in style.css) */
const FADE_MS = 500;
/** the last seconds, when the timer and the dock turn hot */
const HOT_SECONDS = 5;
/** typed as an answer, starts a new dive */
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

/** the dive in play, kept between visits: the daily is the same for everyone on a UTC date; an endless dive, played
 *  once the day's daily is done, is a fresh draw each time */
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
  /** by prompt, what was left typed where time ran out on no answer */
  tried?: (string | null)[];
}
const DIVE_KEY = "wuwillion.dive";
/** the day of the last daily finished */
const DAILY_DONE_KEY = "wuwillion.dailyDone";
let dive: Dive = { mode: "daily", seed: 0, index: today(), answers: [] };
const saveDive = (): void => localStorage.setItem(DIVE_KEY, JSON.stringify(dive));
// an open prompt's clock to the last moment, as the page is closed, reloaded or put away
addEventListener("pagehide", () => dive.left !== undefined && saveDive());
document.addEventListener("visibilitychange", () => document.hidden && dive.left !== undefined && saveDive());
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
// until one is picked, one of the defaults at random, kept too so a reload never swaps it
const PEEB_KEY = "wuwillion.peeb";
const savedPeeb = localStorage.getItem(PEEB_KEY);
let myPeeb = PEEBS.some((p) => p.file === savedPeeb)
  ? savedPeeb!
  : DEFAULT_PEEBS[Math.floor(Math.random() * DEFAULT_PEEBS.length)]!;
localStorage.setItem(PEEB_KEY, myPeeb);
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

// the dev bar and menu only on our dev server (tools/dev.py serves 127.0.0.2), never on a copy hosted anywhere
if (location.hostname === "127.0.0.2") {
  // the dev menu, built on its first opening, at once if it was left open
  const openDev = (): void => void import("./dev.js").then((d) => d.openDev());
  document.body.append(box("dev-bar", button("Dev", "dev-open", openDev)));
  try {
    if ((JSON.parse(localStorage.getItem(DEV_KEY) ?? "{}") as { open?: boolean }).open) openDev();
  } catch {
    // an unreadable save just means the menu starts closed
  }
}

function showPeeb(): void {
  ocean.wear(myPeeb);
  const others = PEEBS.filter((p) => p.section !== "Artist" && p.file !== myPeeb).map((p) => p.file);
  for (const img of tabPeebs) img.src = peebSrc(others.splice(Math.floor(Math.random() * others.length), 1)[0]!);
}
showPeeb();

/** set the phase the sheet shows (intro, answering, feedback, done) and the HUD for prompt `at` */
function show(phase: string, at: number, ...kids: Node[]): void {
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

// the prompt card's height, kept on the page (style.css's --card-h) so the gaps round the peeb can make room for it
const cardSize = new ResizeObserver(([e]) =>
  app.style.setProperty("--card-h", `${Math.ceil(e!.target.getBoundingClientRect().height)}px`));

function card(question: Question, ...rest: Node[]): HTMLElement {
  return box("card", box("prompt", question.prompt), ...rest);
}

// pick a dive back up: its prompts drawn again from the seed, its answers looked up by name, then the screen it was on
function resume(saved: Dive): void {
  dive = saved;
  round = diveAt(saved.seed, saved.index);
  results.length = 0;
  const answers = saved.answers.slice(0, round.length);
  results.push(...answers.map((name, i) => round[i]!.answers.find((a) => a.name === name)));
  // the peeb starts back where the dive left it, not diving there again; it rises only on Surface
  if (saved.left !== undefined || results.length) ocean.jumpTo(depthOf());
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
  const label = dive.mode === "daily" ? `Daily Dive ${dailyNumber(dive.index)}` : "Endless Dive";
  const start = button(label, "primary begin", () => playRound(round[0]!));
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
    titleBlock(),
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
  input.placeholder = "type your answer...";
  input.setAttribute("aria-label", "Your answer");
  input.value = dive.typed ?? "";
  const send = el("button", "Dive");
  send.className = "primary";
  // pressed, it leaves the focus in the answer box, so a phone's keyboard stays up and the dock holds still
  send.addEventListener("pointerdown", (e) => e.preventDefault());
  const form = el("form");
  form.className = "dock-inner";
  form.append(timerRing, box("input-col", input), send);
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
  // The secret answer RESET throws the dive away: back to the surface and a new one; END surfaces with the rest scored
  const submit = (final: boolean): void => {
    const text = input.value.trim();
    // a near miss of a command corrected into the box, as an answer's is
    const command = text.startsWith("-") && !final ? nearest(text, COMMANDS) : undefined;
    if (command && command !== text.toLowerCase()) {
      input.value = command;
      feedback.className = "feedback";
      feedback.textContent = "Corrected: Enter to lock it in";
      return;
    }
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
      const stars = forcing[1] === "miss" ? 0 : Number(forcing[1]);
      const forced = question.answers.find((a) => TIERS[a.rarity].stars === stars);
      if (forced || !stars) {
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
      showResult(match?.answer, text);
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
  if (results.length === round.length) addRun(runOf());
}

/** the dive in play as the history keeps it */
function runOf(): Run {
  return {
    mode: dive.mode, seed: dive.seed, index: dive.index, finished: Date.now(), total: depthOf(),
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
    if (!counting) return;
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
  // a ding every DING_METRES from DING_FIRST m down, the landing's included, each a step higher; none for a miss
  const down = depthOf() - from;
  for (let n = 0; reveal && stars && DING_FIRST + n * DING_METRES <= down; n++) {
    ocean.passing(from + DING_FIRST + n * DING_METRES, () => ding(n));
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

// the finished dive's results open at once, the peeb rising to the top behind them as the next dive starts
function surface(): void {
  const run = runOf();
  if (dive.mode === "daily" && dive.index === today()) localStorage.setItem(DAILY_DONE_KEY, String(dive.index));
  ocean.diveTo(0);
  nextDive();
  showRun(run);
}

/** a run's results, as scored, over the dimmed sea, with Close (back to the start) beside Copy and Share */
function showRun(run: Run): void {
  // Close: the start shown underneath (its title fading in), the results laid back over it fading out, then gone
  const main = button("Close", "primary begin", () => {
    linger(done);
    showStart();
  });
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
  // the dive as a line of squares, one per prompt by its rarity, with the depth and the site: Copy puts it on the
  // clipboard; Share, only where the device has a share sheet, hands it to that
  const text = shareText(run);
  const copyLabel = el("span", "Copy");
  const copy = button("", "begin share", () => {
    void navigator.clipboard.writeText(text).then(() => {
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
  // TEMPORARY: `|| true` forces Share to show, to see it; take it out again
  if ((typeof navigator.share === "function" && (navigator.canShare?.({ text }) ?? true)) || true) {
    // closing the sheet unshared, or a refusal, leaves things as they were
    const share = button("", "begin share", () => void navigator.share({ text }).catch(() => undefined));
    // the share mark: an arrow out of a box's corner, as for a new tab
    share.append(el("span", "Share"));
    share.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true">'
      + '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11'
      + 'A1.5 1.5 0 0 1 5.5 6H10"/></svg>');
    sending.push(share);
  }
  const when = run.mode === "daily"
    ? `Daily Dive ${dailyNumber(run.index)} · ${dailyDate(run.index)}`
    : `Endless Dive · Seed ${run.seed}`;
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
      box("list-head", TIERS[tier].label, el("span", `${TIERS[tier].metres} m`)),
      ...these.map((a) => box(a.name === yours ? "list-answer yours" : "list-answer", a.name,
        ...(explain(a) ? [el("span", explain(a))] : [])))), tier)] : [];
  });
  return box("list-scroll", ...sections);
}

preloadConvene();
preloadSound();

// Enter anywhere presses the screen's main button (Dive, Next, Surface, Close), never one fading in or out; the
// answer box and an open dialog keep their own Enter
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || document.querySelector("dialog[open]") || e.target instanceof HTMLInputElement
    || e.target instanceof HTMLSelectElement) return;
  e.preventDefault();
  const main = [...app.querySelectorAll<HTMLButtonElement>("button.primary")]
    .find((b) => !b.closest(".arriving, .leaving"));
  if (!e.repeat) main?.click();
});

// an unfinished dive is finished first, an earlier day's daily or an endless one
const saved = loadDive();
if (saved) resume(saved);
else nextDive();
