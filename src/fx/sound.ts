// Every sound: the effects (the game's 5★ convene cue, res/sound by tools/sound_assets.py, and synthesised dings,
// knock and prompt cue) and the ambience (the sea's and the dive's recorded loops and the splash,
// tools/recording_assets.py), all under the one mute button.

/** the cue's boom, in seconds from the start of its file: lined up with the reveal's burst */
const CUE_HIT = 1.53;
/** each reveal's cue by its stars: how loud, the share of it sent to the hall, and how hard an impact hits under its
 *  boom; the 4★'s, the game's 5★ cue, softer */
const CUE_FX: Record<number, { level: number; hall: number; impact: number }> = {
  4: { level: 0.5, hall: 0, impact: 0 },
  5: { level: 1, hall: 0, impact: 0 },
  6: { level: 1, hall: 1.6, impact: 1.5 },
};
/** a reveal's chime, a note for each star as it shows, rising up the chord: semitones over C6 and level */
const STAR_NOTES: [number, number][] = [[0, 0.5], [4, 0.52], [7, 0.55], [12, 0.6], [16, 0.65], [19, 0.7]];
/** the depth at which the sea is about two-thirds of the way to fully muffled */
const MUFFLE_METRES = 125;

// a struck glass bell: each partial's [frequency ratio, level, seconds to die away]
const PARTIALS: [number, number, number][] = [[1, 1, 1.2], [2, 0.32, 0.7], [3.01, 0.12, 0.4], [4.17, 0.07, 0.22]];
// each tier's notes as [seconds in, semitones over C6, level]: a 2★ falls to a softer, sadder A♭; the rest rise,
// more, higher and brighter the rarer
const DINGS: Record<number, [number, number, number][]> = {
  1: [[0, 4, 0.5]],
  2: [[0, 0, 0.5], [0.14, -4, 0.42]],
  3: [[0, 0, 0.5], [0.08, 4, 0.55], [0.16, 7, 0.65]],
  4: [[0, 0, 0.5], [0.07, 4, 0.55], [0.14, 7, 0.6], [0.21, 12, 0.7], [0.33, 16, 0.3], [0.33, 19, 0.3]],
};
/** each tier's share sent to the room */
const ROOM_SEND: Record<number, number> = { 1: 0.15, 2: 0.22, 3: 0.3, 4: 0.42 };
const C6 = 1046.5;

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

// the sea, muffled the deeper the peeb goes by two lowpasses in a row, steep as water is
const muffles = [ctx.createBiquadFilter(), ctx.createBiquadFilter()];
muffles[0]!.connect(muffles[1]!).connect(out);
// the dive's sound, louder and brighter the faster the peeb goes
const diveTone = ctx.createBiquadFilter();
diveTone.type = "lowpass";
const diveGain = ctx.createGain();
diveGain.gain.value = 0;
diveTone.connect(diveGain).connect(out);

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
  bubbles: volume(0.1, diveTone),
  splash: volume(0.048, out),
  convene: volume(0.276, out),
  dings: volume(0.069, out),
  wrong: volume(0.353, out),
  prompt: volume(0.12, out),
};

/** a short reverb the dings ring into */
const room = ctx.createConvolver();
room.buffer = impulse(1.8);
room.connect(volumes.dings);
/** a long, dark hall the rarest cue rings into: a beat of pre-delay, its highs rolled off */
const hall = ctx.createConvolver();
hall.buffer = impulse(4.5);
const hallDelay = ctx.createDelay(0.1);
hallDelay.delayTime.value = 0.05;
const hallTone = ctx.createBiquadFilter();
hallTone.type = "lowpass";
hallTone.frequency.value = 3200;
hallDelay.connect(hall).connect(hallTone).connect(volumes.convene);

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
 *  impact (CUE_FX), and a bell as each of its stars' moments comes, `shows` seconds from now; the returned call fades
 *  them out early. */
export function conveneCue(stars: number, burst: number, shows: number[]): () => void {
  // a suspended context would only hold it, to play late on unmuting
  if (muted) return () => undefined;
  wake();
  const fx = CUE_FX[Math.min(stars, 6)] ?? CUE_FX[5]!;
  const chime = bells(shows.map((at, i) => {
    const [semis, level] = STAR_NOTES[Math.min(i, STAR_NOTES.length - 1)]!;
    return [at, semis, level];
  }), ROOM_SEND[4]!);
  const gain = ctx.createGain();
  gain.gain.value = fx.level;
  gain.connect(volumes.convene);
  if (fx.hall) {
    const send = ctx.createGain();
    send.gain.value = fx.hall;
    gain.connect(send).connect(hallDelay);
  }
  if (fx.impact) impact(ctx.currentTime + burst, fx.impact, gain);
  let source: AudioBufferSourceNode | undefined;
  let stopped = false;
  // a cue still loading starts that much further in, so its boom keeps to the burst
  const asked = performance.now();
  sound("convene").then((buffer) => {
    if (stopped) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(gain);
    source.start(ctx.currentTime, Math.max(0, CUE_HIT - burst + (performance.now() - asked) / 1000));
  }).catch(() => undefined);
  return () => {
    stopped = true;
    chime();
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

/** A ding for a hit of `stars` stars, 1 to 4: a rising run of glass bells. */
export function ding(stars: number): void {
  const notes = DINGS[stars];
  if (notes && !muted) bells(notes, ROOM_SEND[stars]!);
}

/** Glass bells, each [seconds from now, semitones over C6, level], `send` of them ringing into the room, at the dings'
 *  volume; the returned call fades out those still to ring. */
function bells(notes: [number, number, number][], send: number): () => void {
  const toRoom = ctx.createGain();
  toRoom.gain.value = send;
  toRoom.connect(room);
  const out = ctx.createGain();
  out.connect(volumes.dings);
  out.connect(toRoom);
  const now = ctx.currentTime + 0.02;
  for (const [at, semis, level] of notes) {
    const freq = C6 * 2 ** (semis / 12);
    for (const [ratio, part, decay] of PARTIALS) {
      const osc = ctx.createOscillator();
      // a hair sharp as it is struck, settling onto the note: the "pling"
      osc.frequency.setValueAtTime(freq * ratio * 1.012, now + at);
      osc.frequency.exponentialRampToValueAtTime(freq * ratio, now + at + 0.04);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, now + at);
      g.gain.linearRampToValueAtTime(level * part, now + at + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + at + decay);
      osc.connect(g).connect(out);
      osc.start(now + at);
      osc.stop(now + at + decay + 0.05);
    }
  }
  return () => out.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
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

/** A swoosh rising through the highs, then two bright notes up a fourth (B5, E6): a prompt shown, its clock started.
 *  After krillion.io's "category" sound. */
export function promptCue(): void {
  if (muted) return;
  const now = ctx.currentTime + 0.02;
  impactNoise ??= pinkNoise(1);
  const src = ctx.createBufferSource();
  src.buffer = impactNoise;
  const low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.setValueAtTime(900, now);
  low.frequency.exponentialRampToValueAtTime(4200, now + 0.35);
  const high = ctx.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 400;
  src.connect(low).connect(high).connect(swell(now, 0.003, 0.35, 0.55));
  src.start(now);
  src.stop(now + 0.45);
  // each note's [seconds in, Hz, seconds to die away]
  for (const [at, freq, decay] of [[0.12, 988, 0.32], [0.24, 1319, 0.55]] as const) {
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 4000;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = freq;
    osc.connect(tone).connect(swell(now + at, 0.004, decay, 1));
    osc.start(now + at);
    osc.stop(now + at + decay + 0.05);
  }
}

/** a gain into the prompt cue's volume, rising to `level` over `attack` s from `at`, then dying away over `decay` s */
function swell(at: number, attack: number, decay: number, level: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(level, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  g.connect(volumes.prompt);
  return g;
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
/** the ambience's recordings, credited in the button's tooltip */
const CREDIT = "Oceanwavescrushing by Luftrum (CC BY 3.0), Water bubbles chortling by stephan (public domain), "
  + "Jump into Water by Gravity Sound (CC BY 4.0), from Wikimedia Commons";

/** The mute button, silencing every sound: the page places it. */
export function soundControls(): HTMLElement {
  const controls = document.createElement("div");
  controls.className = "sound";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "mute";
  const show = (): void => {
    const label = muted ? "Unmute sound" : "Mute sound";
    b.setAttribute("aria-label", label);
    b.title = `${label}\n${CREDIT}`;
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${speaker()}</svg>`;
  };
  b.addEventListener("click", () => {
    muted = !muted;
    localStorage.setItem(MUTED_KEY, muted ? "1" : "0");
    out.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05);
    if (muted) setTimeout(() => muted && void ctx.suspend(), 300);
    else wake();
    show();
    b.blur();
  });
  show();
  controls.append(b);
  return controls;
}

/** A splash as the peeb lands in the water or surfaces, part of the ambience: only while the sound is live, so a peeb
 *  put back in the water as the page loads lands quietly. */
export function splash(): void {
  if (muted || ctx.state !== "running") return;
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
  setInterval(tick, 100);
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
