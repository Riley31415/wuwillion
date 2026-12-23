// Every sound: the effects (the game's 5★ convene cue, res/sound by tools/sound_assets.py, the synthesised
// knock, and the dings and question start after krillion.io's) and the ambience (the sea's and the dive's recorded
// loops and the splash, tools/recording_assets.py), all under the mute button; the music button silences the
// ambience alone.

/** the cue's boom, in seconds from the start of its file: lined up with the reveal's burst */
const CUE_HIT = 1.53;
/** each reveal's cue by its stars: how loud, the share of it sent to the hall, how hard an impact hits under its
 *  boom, how fast it plays (pitch and all), and whether its peaks are squashed flat */
const CUE_FX: Record<number, { level: number; hall: number; impact: number; rate: number; squash: boolean }> = {
  4: { level: 0.5, hall: 0, impact: 0, rate: 1.25, squash: true },
  5: { level: 1, hall: 0, impact: 0, rate: 1, squash: false },
  6: { level: 1, hall: 1.6, impact: 1.5, rate: 1, squash: false },
};
/** the depth at which the sea is about two-thirds of the way to fully muffled */
const MUFFLE_METRES = 125;

/** a dive's dings: krillion.io's tier-line chirp (a triangle gliding up an octave through a 2.5 kHz lowpass), from C5,
 *  a fifth under its G5; one every DING_METRES from DING_FIRST m down, each a step up the major scale */
export const DING_FIRST = 0;
export const DING_METRES = 10;
const DING_ROOT = 523.25;
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
/** krillion's tier line: its length, and its peak into its master */
const CHIRP_SECONDS = 0.07;
const CHIRP_PEAK = 0.13;

const ctx = new AudioContext();
// a limiter last, so the loudest moments (the 6★ cue and its impact together) never clip
const limiter = ctx.createDynamicsCompressor();
limiter.threshold.value = -2;
limiter.knee.value = 3;
limiter.ratio.value = 12;
limiter.attack.value = 0.003;
limiter.release.value = 0.25;
limiter.connect(ctx.destination);

/** every sound goes through `out`, silenced while `muted`, kept between visits */
const MUTED_KEY = "wuwillion.muted";
let muted = localStorage.getItem(MUTED_KEY) === "1";
const out = ctx.createGain();
out.gain.value = muted ? 0 : 1;
out.connect(limiter);
/** the ambience goes through `ambience` into `out`, silenced while `ambienceOff`, kept between visits */
const AMBIENCE_KEY = "wuwillion.ambienceOff";
let ambienceOff = localStorage.getItem(AMBIENCE_KEY) === "1";
const ambience = ctx.createGain();
ambience.gain.value = ambienceOff ? 0 : 1;
ambience.connect(out);

// the sea, muffled the deeper the peeb goes by two lowpasses in a row, steep as water is
const muffles = [ctx.createBiquadFilter(), ctx.createBiquadFilter()];
muffles[0]!.connect(muffles[1]!).connect(ambience);
// the dive's sound, louder and brighter the faster the peeb goes
const diveTone = ctx.createBiquadFilter();
diveTone.type = "lowpass";
const diveGain = ctx.createGain();
diveGain.gain.value = 0;
diveTone.connect(diveGain).connect(ambience);

/** a gain at `level` into `out`, for one sound's own volume */
function volume(level: number, out: AudioNode): GainNode {
  const gain = ctx.createGain();
  gain.gain.value = level;
  gain.connect(out);
  return gain;
}
// each sound's volume, all of it passing through (its echo too), as picked by ear
const volumes = {
  waves: volume(0.052, muffles[0]!),
  bubbles: volume(0.08, diveTone),
  splash: volume(0.048, ambience),
  convene: volume(0.276, out),
  wrong: volume(0.353, out),
};

let hallIn: DelayNode | undefined;
/** a long, dark hall the rarest cue rings into: a beat of pre-delay, its highs rolled off; built when first wanted */
function hall(): DelayNode {
  if (hallIn) return hallIn;
  const room = ctx.createConvolver();
  room.buffer = impulse(4.5);
  hallIn = ctx.createDelay(0.1);
  hallIn.delayTime.value = 0.05;
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 3200;
  hallIn.connect(room).connect(tone).connect(volumes.convene);
  return hallIn;
}

const load = (file: string): Promise<AudioBuffer> => fetch(`./res/sound/${file}`).then((r) => {
  if (!r.ok) throw new Error(`${file}: ${r.status}`);
  return r.arrayBuffer();
}).then((b) => ctx.decodeAudioData(b));
// a sound's Ogg (Opus), else its WAV where Opus will not decode (VS Code's built-in browser decodes no Opus at all)
const decode = (name: string): Promise<AudioBuffer> => load(`${name}.ogg`).catch(() => load(`${name}.wav`));
const sounds = new Map<string, Promise<AudioBuffer>>();
// a one-shot sound, fetched and decoded once, when first wanted; a load that fails is tried again the next time
function sound(name: string): Promise<AudioBuffer> {
  let loaded = sounds.get(name);
  if (!loaded) {
    loaded = decode(name).catch((e: unknown) => {
      sounds.delete(name);
      console.warn(`the sound ${name} did not load:`, e);
      throw e;
    });
    sounds.set(name, loaded);
  }
  return loaded;
}

// the browser starts audio only after a gesture; a hidden tab, or a muted page, goes quiet
const wake = (): void => {
  if (!muted && !document.hidden) void ctx.resume();
};
for (const e of ["pointerdown", "keydown"]) addEventListener(e, wake, { capture: true });
document.addEventListener("visibilitychange", () => (document.hidden ? void ctx.suspend() : wake()));

/** Fetch and decode the convene cue now, so the first reveal has it at once. */
export function preloadSound(): void {
  sound("convene").catch(() => undefined);
}

/** Play the convene cue for a `stars` reveal so its boom lands `burst` seconds from now, with that reveal's hall and
 *  impact (CUE_FX); the returned call fades it out early. */
export function conveneCue(stars: number, burst: number): () => void {
  // a suspended context would only hold it, to play late on unmuting
  if (muted) return () => undefined;
  wake();
  const fx = CUE_FX[Math.min(stars, 6)] ?? CUE_FX[5]!;
  const gain = ctx.createGain();
  gain.gain.value = fx.level;
  gain.connect(volumes.convene);
  if (fx.hall) {
    const send = ctx.createGain();
    send.gain.value = fx.hall;
    gain.connect(send).connect(hall());
  }
  if (fx.impact) impact(ctx.currentTime + burst, fx.impact, gain);
  // its peaks squashed: the boom trimmed, not flattened
  let into: AudioNode = gain;
  if (fx.squash) {
    const squash = ctx.createDynamicsCompressor();
    squash.threshold.value = -16;
    squash.knee.value = 10;
    squash.ratio.value = 4;
    squash.attack.value = 0.005;
    squash.release.value = 0.2;
    squash.connect(gain);
    into = squash;
  }
  let source: AudioBufferSourceNode | undefined;
  let stopped = false;
  // a cue still loading starts that much further in, so its boom keeps to the burst
  const asked = performance.now();
  sound("convene").then((buffer) => {
    if (stopped) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = fx.rate;
    source.connect(into);
    // the file's own seconds pass `rate` times as fast
    const left = burst - (performance.now() - asked) / 1000;
    source.start(ctx.currentTime, Math.max(0, CUE_HIT - left * fx.rate));
  }).catch(() => undefined);
  return () => {
    stopped = true;
    gain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    source?.stop(ctx.currentTime + 0.5);
  };
}

let impactNoise: AudioBuffer | undefined;

/** A hit at `at`, `level` strong: a sub drop with an overtone small speakers carry, a low thump and a bright crack */
function impact(at: number, level: number, out: AudioNode): void {
  // each tone's [wave, Hz from, Hz to, level, seconds]
  const drops: [OscillatorType, number, number, number, number][] = [
    ["sine", 90, 32, 0.8, 1.8], ["triangle", 180, 64, 0.3, 1],
  ];
  for (const [type, from, to, gain, decay] of drops) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(to, at + decay * 0.7);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain * level, at + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    osc.connect(g).connect(out);
    osc.start(at);
    osc.stop(at + decay + 0.05);
  }
  // each noise's [filter, Hz, level, seconds]
  const bursts: [BiquadFilterType, number, number, number][] = [
    ["lowpass", 350, 1.2, 0.4], ["highpass", 2500, 0.5, 0.12],
  ];
  impactNoise ??= pinkNoise(1);
  for (const [type, hz, gain, decay] of bursts) {
    const src = ctx.createBufferSource();
    src.buffer = impactNoise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = hz;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain * level, at + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    src.connect(filter).connect(g).connect(out);
    src.start(at);
    src.stop(at + decay + 0.05);
  }
}

/** The `n`th ding of a dive (the first 0): krillion's tier-line chirp, n steps up the major scale from C5. */
export function ding(n: number): void {
  if (muted) return;
  const semis = 12 * Math.floor(n / MAJOR.length) + MAJOR[n % MAJOR.length]!;
  const at = ctx.currentTime + 0.02;
  const freq = DING_ROOT * 2 ** (semis / 12);
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, at);
  osc.frequency.exponentialRampToValueAtTime(freq * 2, at + CHIRP_SECONDS);
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 2500;
  osc.connect(tone).connect(cueGain(at, 0.005, CHIRP_SECONDS, CHIRP_PEAK));
  osc.start(at);
  osc.stop(at + CHIRP_SECONDS + 0.05);
}

/** A soft, muffled two-note "bonk" falling a minor third: an answer not accepted. */
export function wrong(): void {
  if (muted) return;
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 1400;
  tone.connect(volumes.wrong);
  const now = ctx.currentTime + 0.02;
  for (const [at, freq] of [[0, 233], [0.11, 196]] as const) {
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    // each note sags a little as it sounds, like a dull wooden knock
    osc.frequency.setValueAtTime(freq, now + at);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.94, now + at + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, now + at);
    g.gain.linearRampToValueAtTime(1, now + at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + at + 0.22);
    osc.connect(g).connect(tone);
    osc.start(now + at);
    osc.stop(now + at + 0.25);
  }
}

/** the question-start cue's swoosh: white noise through a lowpass sweeping `from` to `to` Hz over `dur` s, above
 *  `highpass` (0 none) */
interface CueSweep {
  from: number;
  to: number;
  highpass: number;
  dur: number;
  level: number;
}
/** one of the question-start cue's notes: `wave` at `hz` gliding to `toHz` as it dies away over `decay` s, `at` s in,
 *  through a `lowpass` (0 none) */
interface CueNote {
  wave: OscillatorType;
  hz: number;
  toHz: number;
  at: number;
  decay: number;
  level: number;
  lowpass: number;
}
interface CustomCue {
  sweep: CueSweep;
  notes: CueNote[];
}
/** krillion.io's question start ("begin" for the first, "descend" for the rest, one sound), as its code plays it (its
 *  peaks, into its 0.75 master) */
const KRILLION_CUE: CustomCue = {
  sweep: { from: 2000, to: 240, highpass: 0, dur: 1.1, level: 0.15 },
  notes: [
    { wave: "sine", hz: 110, toHz: 48, at: 0, decay: 1.2, level: 0.32, lowpass: 0 },
    { wave: "triangle", hz: 784, toHz: 784, at: 0, decay: 0.5, level: 0.12, lowpass: 3000 },
    { wave: "triangle", hz: 523, toHz: 523, at: 0.22, decay: 0.75, level: 0.12, lowpass: 3000 },
  ],
};
/** krillion's master, for the sounds taken from it: their levels are krillion's peaks */
const cueOut = ctx.createGain();
cueOut.gain.value = 0.75;
cueOut.connect(out);
/** a gain into krillion's master, as its envelope: up to `level` over `attack` s from `at`, then
 *  dying away over `decay` s */
function cueGain(at: number, attack: number, decay: number, level: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(level, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  g.connect(cueOut);
  return g;
}
/** Play the question-start cue: its swoosh and its notes. */
function playKrillionCue(): void {
  const now = ctx.currentTime + 0.02;
  const { from, to, highpass, dur, level } = KRILLION_CUE.sweep;
  if (level > 0 && dur > 0) {
    // fresh white noise, mono, as krillion's
    const n = Math.ceil(ctx.sampleRate * (dur + 0.1));
    const noise = ctx.createBuffer(1, n, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const low = ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.setValueAtTime(from, now);
    low.frequency.exponentialRampToValueAtTime(to, now + dur);
    let last: AudioNode = src.connect(low);
    if (highpass > 0) {
      const high = ctx.createBiquadFilter();
      high.type = "highpass";
      high.frequency.value = highpass;
      last = low.connect(high);
    }
    last.connect(cueGain(now, 0.003, dur, level));
    src.start(now);
    src.stop(now + dur + 0.1);
  }
  for (const { wave, hz, toHz, at, decay, level: noteLevel, lowpass } of KRILLION_CUE.notes) {
    const start = now + at;
    const osc = ctx.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(hz, start);
    if (toHz !== hz) osc.frequency.exponentialRampToValueAtTime(Math.max(1, toHz), start + decay);
    let last: AudioNode = osc;
    if (lowpass > 0) {
      const tone = ctx.createBiquadFilter();
      tone.type = "lowpass";
      tone.frequency.value = lowpass;
      last = osc.connect(tone);
    }
    last.connect(cueGain(start, 0.005, decay, noteLevel));
    osc.start(start);
    osc.stop(start + decay + 0.05);
  }
}

/** krillion's miss: a sine falling from 220 to 52 Hz over 0.7 s, and a low thud of noise just after it. */
export function miss(): void {
  if (muted) return;
  wake();
  const now = ctx.currentTime + 0.02;
  const osc = ctx.createOscillator();
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(52, now + 0.7);
  osc.connect(cueGain(now, 0.005, 0.7, 0.24));
  osc.start(now);
  osc.stop(now + 0.76);
  const at = now + 0.05;
  const n = Math.ceil(ctx.sampleRate * 0.6);
  const noise = ctx.createBuffer(1, n, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 400;
  src.connect(low).connect(cueGain(at, 0.003, 0.5, 0.14));
  src.start(at);
  src.stop(at + 0.6);
}

/** The question-start cue, krillion's: a prompt shown, its clock started. */
export function promptCue(): void {
  if (muted) return;
  wake();
  playKrillionCue();
}

/** Loop the recording `name` (res/sound/loops, from Wikimedia Commons) into `out` from where the wall clock puts it,
 *  faded in; a load that fails is tried again 5 s on. */
function loop(name: string, out: AudioNode): Promise<AudioBufferSourceNode> {
  return decode(`loops/${name}`).then((buffer) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(gain).connect(out);
    source.start(ctx.currentTime, (Date.now() / 1000) % buffer.duration);
    gain.gain.setTargetAtTime(1, ctx.currentTime, 0.4);
    return source;
  }, (e: unknown) => {
    console.warn(`the sound ${name} did not load:`, e);
    return new Promise<void>((retry) => setTimeout(retry, 5000)).then(() => loop(name, out));
  });
}

// a speaker, crossed out while muted
const speaker = (): string => '<path d="M4 9h4l5-4v14l-5-4H4z"/>'
  + (muted ? '<path d="M16 9l6 6M22 9l-6 6"/>' : '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>');
// a pair of beamed notes, struck through while the ambience is off
const notes = (): string => '<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'
  + (ambienceOff ? '<path d="M3 3l18 18"/>' : "");
/** the ambience's recordings, credited in the button's tooltip */
const CREDIT = "Oceanwavescrushing by Luftrum (CC BY 3.0), Water bubbles chortling by stephan (public domain), "
  + "Jump into Water by Gravity Sound (CC BY 4.0), from Wikimedia Commons";

/** A sound control's button: `draw` its icon, and its label and tooltip from `label`, again after each click. */
function toggle(className: string, label: () => string, draw: () => string, click: () => void): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.className = className;
  const show = (): void => {
    b.setAttribute("aria-label", label().split("\n")[0]!);
    b.title = label();
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${draw()}</svg>`;
  };
  b.addEventListener("click", () => {
    click();
    show();
    b.blur();
  });
  show();
  return b;
}

/** The mute button, silencing every sound, and the music button, the ambience alone: the page places them. */
export function soundControls(): HTMLElement {
  const controls = document.createElement("div");
  controls.className = "sound";
  const music = toggle("mute music", () => `${ambienceOff ? "Play" : "Mute"} ambient sound\n${CREDIT}`, notes, () => {
    ambienceOff = !ambienceOff;
    localStorage.setItem(AMBIENCE_KEY, ambienceOff ? "1" : "0");
    ambience.gain.setTargetAtTime(ambienceOff ? 0 : 1, ctx.currentTime, 0.05);
  });
  const mute = toggle("mute", () => (muted ? "Unmute sound" : "Mute sound"), speaker, () => {
    muted = !muted;
    localStorage.setItem(MUTED_KEY, muted ? "1" : "0");
    out.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05);
    if (muted) setTimeout(() => muted && void ctx.suspend(), 300);
    else wake();
  });
  controls.append(music, mute);
  return controls;
}

/** A splash as the peeb lands in the water or surfaces, part of the ambience: only while the sound is live, so a peeb
 *  put back in the water as the page loads lands quietly. */
export function splash(): void {
  if (muted || ambienceOff || ctx.state !== "running") return;
  sound("splash").then((buffer) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(volumes.splash);
    source.start();
  }).catch(() => undefined);
}

/** Start the ambience: the sea's waves, muffled as deep as `metres` says each tick, and the dive's bubbles, louder,
 *  quicker and brighter as fast as `speed` (0 to 1) says. */
export function startAmbience(metres: () => number, speed: () => number): void {
  sound("splash").catch(() => undefined);
  void loop("crashing", volumes.waves);
  let bubbles: AudioBufferSourceNode | undefined;
  void loop("bubbles", volumes.bubbles).then((source) => (bubbles = source));
  const tick = (): void => {
    const now = ctx.currentTime;
    // 0 at the surface, nearing 1 far down
    const d = 1 - Math.exp(-Math.max(0, metres()) / MUFFLE_METRES);
    for (const muffle of muffles) muffle.frequency.setTargetAtTime(8000 * (300 / 8000) ** d, now, 0.25);
    const v = Math.max(0, Math.min(1, speed()));
    diveGain.gain.setTargetAtTime(2 * v ** 1.3, now, 0.12);
    diveTone.frequency.setTargetAtTime(600 + 7000 * v ** 1.5, now, 0.12);
    bubbles?.playbackRate.setTargetAtTime(0.75 + 0.6 * v, now, 0.12);
  };
  tick();
  // nothing to steer while the sound is asleep (muted, or not yet woken)
  setInterval(() => ctx.state === "running" && tick(), 100);
}

/** `seconds` of stereo noise from `next`, a sample at a time, looping without a click: its end crossfaded (equal
 *  power) into its start */
function loopNoise(seconds: number, next: () => number): AudioBuffer {
  const n = Math.round(seconds * ctx.sampleRate);
  const fade = Math.round(0.5 * ctx.sampleRate);
  const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const raw = Float32Array.from({ length: n + fade }, next);
    const data = buffer.getChannelData(c);
    for (let i = 0; i < n; i++) {
      data[i] = i < fade ? raw[i]! * Math.sqrt(i / fade) + raw[n + i]! * Math.sqrt(1 - i / fade) : raw[i]!;
    }
  }
  return buffer;
}

/** pink noise (Kellet's filter): even power per octave */
function pinkNoise(seconds: number): AudioBuffer {
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  return loopNoise(seconds, () => {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856;
    b4 = 0.55 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.016898;
    const out = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
    b6 = w * 0.115926;
    return out;
  });
}

/** a stereo room's impulse: decaying noise, `seconds` long */
function impulse(seconds: number): AudioBuffer {
  const n = Math.round(seconds * ctx.sampleRate);
  const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
  }
  return buffer;
}
