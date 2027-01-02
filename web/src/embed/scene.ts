// The link embeds' scene (embed.html): the start's title and tagline in the night sky over the sea, the default peeb
// afloat, laid out as the page lays them out in a window that size, every moving part held at the moment
// tools/embed_shot.py asks for.
import { box } from "../dom.js";
import { eventOn } from "../events.js";
import { fireworkShow, loadArt, shellAt } from "../fx/fireworks.js";
import { BURST_MS, STAGGER_MS, stopBursts } from "../fx/glitch.js";
import { ROUNDS } from "../game/dives.js";
import { seeded } from "../game/random.js";
import { Rarity, TIERS } from "../data/tiers.js";
import { REST_BOB, REST_SWAY, SIZE, SURFACE_DRIFT, waterBackground, wobble } from "../sea/ocean.js";
import { snowfall } from "../sea/snowfall.js";
import { Surface } from "../sea/surface.js";
import { DEFAULT_PEEBS, peebNode, picture } from "../sea/peebs.js";
import { TAGLINE, titleBlock } from "../title.js";

/** s the GIF loops in: one swing of the title's bob, as embed_shot.py's FRAMES / FPS */
const LOOP = 4.8;
/** New Year's shells: when each goes up, s into the loop, and how far across the sky it bursts (0 to 1) */
const SHELLS: [number, number][] = [[3.65, .42], [4.61, .64], [.77, .3], [1.73, .22], [2.69, .76]];
/** New Year's lanterns, each in its place: px across and down the window, and px across */
const LANTERNS: [number, number, number][] = [
  [205, 285, 72], [295, 255, 36], [360, 322, 40], [735, 318, 44], [795, 245, 32], [835, 275, 76],
];

/** a lantern, rising, falling and rocking there and back once a loop, each somewhere else in it */
function lantern([x, y, size]: [number, number, number], i: number): HTMLElement {
  const image = picture("./assets/new-year/lantern.webp", "lantern", false);
  image.style.maxWidth = image.style.maxHeight = `${size}px`;
  const node = box("shoal", image);
  Object.assign(node.style, { position: "absolute", left: `${x}px`, top: `${y}px` });
  node.style.setProperty("--tilt", "0deg");
  node.style.setProperty("--weave", "6px");
  for (const [moving, step] of [[node, .618], [image, .382]] as const) {
    moving.style.animationDuration = `${LOOP / 2}s`;
    moving.style.animationDelay = `${-((i * step) % 1) * LOOP}s`;
  }
  return node;
}

/** the moment shown */
export interface SceneState {
  /** s into the loop, negative before it: the fireworks' clock */
  loop: number;
  /** s on the waves' clock, the snow's too */
  waves: number;
  /** ms into the title's bob and tilt */
  title: number;
  /** ms into each tagline word's burst, as the page glitches a word at a time; 0 for none */
  glitch: number[];
  /** the share of the peeb above the waterline at rest (1 - ocean.ts's BELOW on the page) */
  float: number;
}

/** what the script calls on the window */
export interface Scene {
  /** done once what show() draws is loaded */
  ready: Promise<unknown>;
  show(state: SceneState): void;
}

export function startScene(): void {
  const words = TAGLINE.split(" ");
  let built = "";
  let surface: Surface | undefined;
  let line = 0;
  let sinker: HTMLElement | undefined;
  let fireworks: ReturnType<typeof fireworkShow> | undefined;
  let waves = 0;
  let art: Awaited<ReturnType<typeof loadArt>> | undefined;
  /** each tagline character: its word, and how far behind the word's first it starts its glitch */
  let letters: { char: HTMLElement; word: number; delay: number }[] = [];

  /** the scene laid out as the page lays out its start, built afresh when the window's size changes */
  function build(): void {
    const key = `${innerWidth}x${innerHeight}`;
    if (key === built) return;
    built = key;
    line = Math.round(innerHeight * 0.5); // ocean.ts's waterline
    surface = new Surface(line);
    const sky = box("sky", box("sky-art"));
    const water = box("water");
    water.style.background = waterBackground(ROUNDS * TIERS[Rarity.Wuwillion].metres);
    sinker = box("sinker", peebNode(DEFAULT_PEEBS[0]!));
    const festive = eventOn("new years");
    const lanterns = box("lanterns", ...(festive ? LANTERNS.map(lantern) : []));
    const air = box("air");
    const world = box("world", sky, lanterns, water, surface.back, snowfall(), box("snow"), air, sinker, surface.front);
    if (festive) {
      const random = seeded(2027);
      const shells = SHELLS.map(([at, across]) => shellAt(at, across, innerWidth, line, random));
      fireworks = fireworkShow(air, line, (x) => line - surface!.heightAt(x - innerWidth / 2, waves), shells);
    }
    world.style.height = "100%";
    world.style.setProperty("--surface", `${line}px`);
    const app = document.createElement("main");
    app.id = "app";
    const title = titleBlock();
    stopBursts();
    app.append(title);
    // a word's characters start their glitches a little apart, as a burst on the page does, the same each time
    const chars = [...title.querySelectorAll<HTMLElement>(".glitch")];
    letters = [];
    words.forEach((word, w) => {
      const random = seeded(w);
      for (const char of chars.splice(0, word.length)) letters.push({ char, word: w, delay: random() * STAGGER_MS });
    });
    document.body.replaceChildren(box("ocean", world), app);
  }

  const scene: Scene = {
    ready: eventOn("new years") ? loadArt().then((loaded) => (art = loaded)) : Promise.resolve(),
    show(state) {
      build();
      waves = state.waves;
      if (art) fireworks?.draw(state.loop, art, LOOP);
      surface!.draw(state.waves);
      // afloat at rest on the waves, swaying, bobbing and drifting as the page's peeb does, on the waves' clock
      const move = wobble(state.waves * 1000, REST_SWAY, REST_BOB, SURFACE_DRIFT);
      const top = line - surface!.heightAt(move.x, state.waves) + move.y - SIZE * state.float;
      sinker!.style.transform = `translate3d(${move.x.toFixed(2)}px, ${top.toFixed(2)}px, 0) `
        + `rotate(${move.turn.toFixed(2)}deg)`;
      // how far into its own glitch each character is, in its word's burst: none before it starts or once done
      const into = letters.map(({ word, delay }) => (state.glitch[word] ?? 0) - delay);
      letters.forEach(({ char }, i) => char.classList.toggle("glitching", into[i]! > 0 && into[i]! < BURST_MS));
      // every animation held: the title's letters at its moment, each glitching character at its own, the rest
      // (the title's fade-in) done, but for the endless ones (the snow, the lanterns), on the waves' clock
      for (const animation of document.getAnimations()) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        const char = target ? letters.findIndex((letter) => letter.char === target) : -1;
        animation.pause();
        if (char >= 0) animation.currentTime = into[char]!;
        else if (target?.closest(".title-block h1")) animation.currentTime = state.title;
        else {
          const end = Number(animation.effect?.getComputedTiming().endTime ?? 0);
          animation.currentTime = Number.isFinite(end) ? end : state.waves * 1000;
        }
      }
    },
  };
  build();
  (window as unknown as { scene: Scene }).scene = scene;
}
