"""Build the recorded water sounds in res/sound/: the sea's waves and the dive's bubbles, each a seamless loop, and
the splash of landing in the water, each in Ogg Opus with a WAV of it for a browser that cannot decode Opus (VS Code's
built-in one).

    python -I tools/recording_assets.py <originals>

<originals> holds the recordings as downloaded from Wikimedia Commons (upload.wikimedia.org, the file names below).
Each is decoded by playwright's Chromium, highpassed (field recordings carry wind rumble), cut to a stretch (a loop's
end crossfaded into its start, a one-shot's faded out), levelled, encoded by WebCodecs as Opus and written into Ogg
pages by sound_assets.py; the WAV is the same sound in mono at half the rate, in 8-bit mu-law (about a quarter of
16-bit PCM's size). The licences and authors are in RECORDINGS.
"""
import base64
import struct
import sys
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from sound_assets import packet_samples, page  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "res" / "sound"
RATE = 48000
HIGHPASS = 120
# each sound's level (RMS, dBFS), its peaks held under PEAK
LEVEL = -24
PEAK = -1
# each sound, by its path under res/sound: [original, seconds in, seconds long, seconds of a loop's crossfade (0 for a
# one-shot, its last 0.3 s faded out instead), title, author, licence, its Commons page]
RECORDINGS = {
    "loops/crashing": ["Oceanwavescrushing.ogg", 3, 50, 2, "Oceanwavescrushing", "Luftrum", "CC BY 3.0",
                       "https://commons.wikimedia.org/wiki/File:Oceanwavescrushing.ogg"],
    "loops/bubbles": ["Water_bubbles_chortling.ogg", 17, 30, 2, "Water bubbles chortling", "stephan", "Public domain",
                      "https://commons.wikimedia.org/wiki/File:Water_bubbles_chortling.ogg"],
    "splash": ["Jump_into_Water_(Gravity_Sound).mp3", 0.05, 3, 0, "Jump into Water", "Gravity Sound", "CC BY 4.0",
               "https://commons.wikimedia.org/wiki/File:Jump_into_Water_(Gravity_Sound).mp3"],
}

ENCODE = """async ([b64, start, seconds, fade, highpass, level, peak]) => {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const src = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(bytes.buffer);
  const n = Math.round(seconds * 48000), f = Math.round(fade * 48000);
  const off = new OfflineAudioContext(2, n + f, 48000);
  const s = off.createBufferSource();
  s.buffer = src;
  const hp = off.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = highpass;
  s.connect(hp).connect(off.destination);
  s.start(0, start);
  const r = await off.startRendering();
  // a loop's end crossfaded (equal power) into its start, so it has no seam; a one-shot's last 0.3 s faded out
  const tail = 0.3 * 48000;
  const ch = [0, 1].map((c) => {
    const d = r.getChannelData(c), o = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      o[i] = !f ? d[i] * Math.min(1, (n - i) / tail)
        : i < f ? d[i] * Math.sqrt(i / f) + d[n + i] * Math.sqrt(1 - i / f) : d[i];
    }
    return o;
  });
  let sum = 0, top = 0;
  for (const o of ch) for (const v of o) { sum += v * v; top = Math.max(top, Math.abs(v)); }
  const gain = Math.min(10 ** (level / 20) / Math.sqrt(sum / (2 * n)), 10 ** (peak / 20) / top);
  for (const o of ch) for (let i = 0; i < n; i++) o[i] *= gain;
  const packets = [];
  let head = null;
  const enc = new AudioEncoder({
    output: (chunk, meta) => {
      const b = new Uint8Array(chunk.byteLength);
      chunk.copyTo(b);
      packets.push(b);
      if (meta?.decoderConfig?.description) head = new Uint8Array(meta.decoderConfig.description);
    },
    error: (e) => { throw e; },
  });
  enc.configure({ codec: "opus", sampleRate: 48000, numberOfChannels: 2, bitrate: 64000 });
  for (let i = 0; i < n; i += 48000) {
    const k = Math.min(48000, n - i), data = new Float32Array(2 * k);
    data.set(ch[0].subarray(i, i + k), 0);
    data.set(ch[1].subarray(i, i + k), k);
    enc.encode(new AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: k, numberOfChannels: 2,
      timestamp: (i / 48000) * 1e6, data }));
  }
  await enc.flush();
  // the WAV's: mono at 24 kHz, halved by a short filter that wraps round the end, so a loop stays seamless
  const mono = (i) => (ch[0][(i + n) % n] + ch[1][(i + n) % n]) / 2, low = new Int16Array(n / 2);
  for (let k = 0; k < n / 2; k++) {
    const v = (mono(2 * k - 1) + 3 * mono(2 * k) + 3 * mono(2 * k + 1) + mono(2 * k + 2)) / 8;
    low[k] = Math.max(-32768, Math.min(32767, Math.round(v * 32767)));
  }
  const b64of = (u8) => { let t = ""; for (let i = 0; i < u8.length; i += 32768)
    t += String.fromCharCode(...u8.subarray(i, i + 32768)); return btoa(t); };
  return { packets: packets.map(b64of), head: head && b64of(head), n, gain: 20 * Math.log10(gain),
    low: b64of(new Uint8Array(low.buffer)) };
}"""


def ogg(packets: list[bytes], samples: int, preskip: int) -> bytes:
    """Opus packets in Ogg pages, the last page's granule trimming the end to `samples`."""
    serial = zlib.crc32(b"".join(packets[:4]))
    head = struct.pack("<8sBBHIhB", b"OpusHead", 1, 2, preskip, RATE, 0, 0)
    vendor = b"wuwillion recording_assets.py"
    tags = b"OpusTags" + struct.pack("<I", len(vendor)) + vendor + struct.pack("<I", 0)
    out = [page([head], 0, 0, serial, 2), page([tags], 0, 1, serial, 0)]
    end = preskip + samples
    granule, group = 0, []
    for i, p in enumerate(packets):
        group.append(p)
        granule += packet_samples(p)
        last = i == len(packets) - 1
        if last or len(group) == 50:
            out.append(page(group, min(granule, end) if last else granule, len(out), serial, 4 if last else 0))
            group = []
    return b"".join(out)


def mulaw(sample: int) -> int:
    """A 16-bit sample in G.711 mu-law."""
    sign = 0x80 if sample < 0 else 0
    v = min(abs(sample), 32635) + 0x84
    exp = v.bit_length() - 8
    return ~(sign | exp << 4 | (v >> (exp + 3)) & 0x0F) & 0xFF


MULAW = bytes(mulaw(s) for s in range(-32768, 32768))


def wav(pcm: bytes, rate: int) -> bytes:
    """Mono 16-bit PCM as a mu-law WAV."""
    data = bytes(MULAW[s + 32768] for s in memoryview(pcm).cast("h"))
    fmt = struct.pack("<HHIIHHH", 7, 1, rate, rate, 1, 8, 0)
    body = (b"WAVE" + b"fmt " + struct.pack("<I", len(fmt)) + fmt + b"fact" + struct.pack("<II", 4, len(data))
            + b"data" + struct.pack("<I", len(data)) + data)
    return b"RIFF" + struct.pack("<I", len(body)) + body


def main() -> None:
    from playwright.sync_api import sync_playwright
    originals = Path(sys.argv[1])
    with sync_playwright() as p:
        browser = p.chromium.launch()
        tab = browser.new_page()
        # WebCodecs needs a secure context: a blank page at an https address, served by the route
        tab.route("https://sea.invalid/", lambda route: route.fulfill(body="<!doctype html>", content_type="text/html"))
        tab.goto("https://sea.invalid/")
        for name, (file, start, seconds, fade, *_) in RECORDINGS.items():
            b64 = base64.b64encode((originals / file).read_bytes()).decode()
            r = tab.evaluate(ENCODE, [b64, start, seconds, fade, HIGHPASS, LEVEL, PEAK])
            packets = [base64.b64decode(x) for x in r["packets"]]
            # WebCodecs gives the encoder's OpusHead, whose pre-skip is at bytes 10-11; libopus's is 312
            preskip = struct.unpack_from("<H", base64.b64decode(r["head"]), 10)[0] if r["head"] else 312
            data = ogg(packets, r["n"], preskip)
            (OUT / name).parent.mkdir(parents=True, exist_ok=True)
            (OUT / f"{name}.ogg").write_bytes(data)
            low = wav(base64.b64decode(r["low"]), RATE // 2)
            (OUT / f"{name}.wav").write_bytes(low)
            print(f"{name}.ogg: {len(data)} bytes, {r['n'] / RATE:.0f} s, gain {r['gain']:+.1f} dB, pre-skip {preskip};"
                  f" {name}.wav: {len(low)} bytes")
        browser.close()


if __name__ == "__main__":
    main()
