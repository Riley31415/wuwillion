// The link embeds' scene (embed.html): the start's title and tagline in the night sky over the sea, the default peeb
// afloat, laid out as the page lays them out in a window that size, every moving part held at the moment
// tools/embed_shot.py asks for.
import { box } from "../dom.js";
import { BURST_MS, STAGGER_MS, stopBursts } from "../fx/glitch.js";
import { ROUNDS } from "../game/dives.js";
import { seeded } from "../game/random.js";
import { Rarity, TIERS } from "../data/tiers.js";
import { REST_BOB, REST_SWAY, SIZE, SURFACE_DRIFT, waterBackground, wobble } from "../sea/ocean.js";
import { snowfall } from "../sea/snowfall.js";
import { Surface } from "../sea/surface.js";
import { DEFAULT_PEEBS, peebNode } from "../sea/peebs.js";
import { TAGLINE, titleBlock } from "../title.js";

/** the moment shown */
export interface SceneState {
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
  show(state: SceneState): void;
}

export function startScene(): void {
  const words = TAGLINE.split(" ");
  let built = "";
  let surface: Surface | undefined;
  let line = 0;
  let sinker: HTMLElement | undefined;
  /** each tagline character: its word, and how far behind the word's first it starts its glitch */
  let letters: { char: HTMLElement; word: number; delay: number }[] = [];

  /** the scene laid out as the page lays out its start, built afresh when the window's size changes */
  function build(): void {
    const key = `${innerWidth}x${innerHeight}`;
    if (key === built) return;
    built = key;
    line = Math.round(innerHeight * 0.5); // ocean.ts's waterline
    surface = new Surface(line);
    const sky = box("sky", box("sky-art"), snowfall());
    const water = box("water");
    water.style.background = waterBackground(ROUNDS * TIERS[Rarity.Wuwillion].metres);
    sinker = box("sinker", peebNode(DEFAULT_PEEBS[0]!));
    const world = box("world", sky, water, surface.back, box("snow"), sinker, surface.front);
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
    show(state) {
      build();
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
      // (the title's fade-in) done, but for the snow, endless, falling on the waves' clock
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
