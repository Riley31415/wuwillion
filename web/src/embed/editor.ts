// The embed image's editor (embed.html): the scene, laid out in a frame the size of this window as the page would
// be, shown through the camera at the image's shape; sliders for the moment and the camera, kept between visits;
// and Save PNG.
import { box, button, el } from "../dom.js";
import { BURST_MS, STAGGER_MS } from "../fx/glitch.js";
import { IMAGE_H, IMAGE_W, crop, type Scene, type SceneState } from "./scene.js";

const KEY = "wuwillion.embed";
/** each slider: its label, range, step, unit, and how a value reads */
const SLIDERS = {
  waves: { label: "Waves", min: 0, max: 60, step: 0.02, read: (v: number) => `${v.toFixed(2)} s` },
  title: { label: "Title", min: 0, max: 2400, step: 10, read: (v: number) => `${v} ms` },
  float: { label: "Float", min: 0, max: 1, step: 0.01, read: (v: number) => `${Math.round(v * 100)}% up` },
  waterline: {
    label: "Waterline", min: 0.05, max: 0.95, step: 0.005, read: (v: number) => `${(v * 100).toFixed(1)}%`,
  },
  zoom: { label: "Zoom", min: 1, max: 2, step: 0.01, read: (v: number) => `${v.toFixed(2)}×` },
};
type Setting = keyof typeof SLIDERS;
/** a word's burst, its last character's glitch included: past it, every character is back to itself */
const GLITCH_MS = BURST_MS + STAGGER_MS;

/** the settings the shipped assets/embed.png was made with, until moved */
const DEFAULTS: SceneState = {
  waves: 32.04, title: 1680, glitch: [0, 0, 0, 0], float: 0.8, waterline: 0.885, zoom: 1.87,
  width: innerWidth, height: innerHeight,
};

function load(): SceneState {
  try {
    return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<SceneState>) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function startEditor(): void {
  const state = load();
  const frame = el("iframe");
  frame.className = "embed-frame";
  frame.src = "embed.html?scene";
  const preview = box("embed-preview", frame);
  const save = button("Save PNG", "primary", () => void savePng());
  const head = box("embed-head", el("h1", "Embed image"), el("span", `${IMAGE_W}×${IMAGE_H}`), save);
  const controls = box("embed-controls");
  const glitches = box("embed-glitches");
  document.body.classList.add("embed-editor");
  document.body.append(box("embed-page", head, preview, controls, box("embed-label", "Glitch"), glitches));

  let scene: Scene | undefined;
  let queued = false;
  /** the scene shown as the sliders set it, and the sliders saved: once a frame however many move */
  function update(): void {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      fit();
      localStorage.setItem(KEY, JSON.stringify(state));
      scene?.show(state);
    });
  }

  /** the frame laid out at this window's size, as the page is, and the camera's part of it filling the preview */
  function fit(): void {
    state.width = innerWidth;
    state.height = innerHeight;
    const { x, y, w } = crop(state);
    frame.style.width = `${state.width}px`;
    frame.style.height = `${state.height}px`;
    frame.style.transform = `scale(${preview.clientWidth / w}) translate(${-x}px, ${-y}px)`;
  }
  new ResizeObserver(update).observe(preview);
  addEventListener("resize", update);

  for (const [name, spec] of Object.entries(SLIDERS) as [Setting, (typeof SLIDERS)[Setting]][]) {
    const input = slider(spec.min, spec.max, spec.step, state[name]);
    const value = el("span", spec.read(state[name]));
    input.addEventListener("input", () => {
      state[name] = Number(input.value);
      value.textContent = spec.read(state[name]);
      update();
    });
    controls.append(box("embed-slider", el("span", spec.label), input, value));
  }

  frame.addEventListener("load", () => {
    scene = (frame.contentWindow as unknown as { scene: Scene }).scene;
    // a slider for each tagline word: how far into its burst it is, 0 for none
    if (state.glitch.length !== scene.words.length) state.glitch = scene.words.map(() => 0);
    glitches.replaceChildren(...scene.words.map((word, i) => {
      const input = slider(0, GLITCH_MS, 5, state.glitch[i]!);
      const value = el("span", `${state.glitch[i]} ms`);
      input.addEventListener("input", () => {
        state.glitch[i] = Number(input.value);
        value.textContent = `${state.glitch[i]} ms`;
        update();
      });
      return box("embed-slider", el("span", word), input, value);
    }));
    update();
  });

  /** the camera's part of the scene drawn by Chrome at the image's size, through the dev server
   * (tools/embed_shot.py), downloaded */
  async function savePng(): Promise<void> {
    save.disabled = true;
    try {
      const res = await fetch(`/__embed.png?state=${encodeURIComponent(JSON.stringify(state))}`);
      if (res.status === 404) throw new Error("Save PNG needs tools/dev.py, restarted since /__embed.png was added");
      if (!res.ok) throw new Error(await res.text());
      const blob = await res.blob();
      const link = el("a");
      link.href = URL.createObjectURL(blob);
      link.download = "wuwillion-embed.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } finally {
      save.disabled = false;
    }
  }
}

function slider(min: number, max: number, step: number, value: number): HTMLInputElement {
  const input = el("input");
  Object.assign(input, { type: "range", min: String(min), max: String(max), step: String(step) });
  input.value = String(value);
  return input;
}
