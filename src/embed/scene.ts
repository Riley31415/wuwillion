// The embed image's scene, in the editor's frame (embed.html?scene): the start's title and tagline in the night sky
// over the sea, the default peeb afloat, laid out as the page lays them out in a window that size, every moving part
// held at the moment the editor's sliders set. The camera is a crop of it (crop()); Save PNG has the dev server
// screenshot that (tools/embed_shot.py).
import { box } from "../dom.js";
import { BURST_MS, STAGGER_MS, stopBursts } from "../fx/glitch.js";
import { ROUNDS } from "../game/dives.js";
import { seeded } from "../game/random.js";
import { Rarity, TIERS } from "../data/tiers.js";
import { REST_BOB, REST_SWAY, SIZE, SURFACE_DRIFT, waterBackground, wobble } from "../sea/ocean.js";
import { Surface } from "../sea/surface.js";
import { DEFAULT_PEEBS, peebSrc } from "../sea/peebs.js";
import { TAGLINE, titleBlock } from "../title.js";

/** the image's size, the link embeds' */
export const IMAGE_W = 1200;
export const IMAGE_H = 630;

/** the moment shown: each a slider in the editor */
export interface SceneState {
  /** s on the waves' clock */
  waves: number;
  /** ms into the title's bob and tilt */
  title: number;
  /** ms into each tagline word's burst, as the page glitches a word at a time; 0 for none */
  glitch: number[];
  /** the share of the peeb above the waterline at rest (1 - ocean.ts's BELOW on the page) */
  float: number;
  /** how far down the image the camera puts the waterline, as far as the page reaches */
  waterline: number;
  /** how far the camera zooms in: at 1 the image is as wide as the window, or as tall */
  zoom: number;
  /** the window the page is laid out in, as the editor's own */
  width: number;
  height: number;
}

/** the camera: the part of the window (px) the image shows, centred across, the waterline where it asks */
export function crop(state: SceneState): { x: number; y: number; w: number; h: number } {
  const w = Math.min(state.width / state.zoom, (state.height * IMAGE_W) / IMAGE_H);
  const h = (w * IMAGE_H) / IMAGE_W;
  const line = Math.round(state.height * 0.5); // ocean.ts's waterline
  const y = Math.max(0, Math.min(line - state.waterline * h, state.height - h));
  return { x: (state.width - w) / 2, y, w, h };
}

/** what the editor calls on its frame's window */
export interface Scene {
  /** the tagline's words: one glitch slider each */
  words: string[];
  show(state: SceneState): void;
  /** crop(), for the dev server's screenshot */
  crop(state: SceneState): { x: number; y: number; w: number; h: number };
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
    const sky = box("sky", box("sky-art"));
    const water = box("water");
    water.style.background = waterBackground(ROUNDS * TIERS[Rarity.Wuwillion].metres);
    const peeb = document.createElement("img");
    peeb.src = peebSrc(DEFAULT_PEEBS[0]!);
    sinker = box("sinker", peeb);
    const world = box("world", sky, water, surface.back, sinker, surface.front, box("snow"));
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
    words,
    crop,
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
      // (the title's fade-in) done
      for (const animation of document.getAnimations()) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        const char = target ? letters.findIndex((letter) => letter.char === target) : -1;
        animation.pause();
        if (char >= 0) animation.currentTime = into[char]!;
        else if (target?.closest(".title-block h1")) animation.currentTime = state.title;
        else {
          const end = Number(animation.effect?.getComputedTiming().endTime ?? 0);
          animation.currentTime = Number.isFinite(end) ? end : 0;
        }
      }
    },
  };
  build();
  (window as unknown as { scene: Scene }).scene = scene;
}
