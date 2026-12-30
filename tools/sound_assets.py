"""Build assets/sound/: the game's convene and firework sounds, repacked from Wwise Opus into Ogg Opus that browsers decode.

    python -I tools/sound_assets.py <folder>

The .wem media are exported to <folder> by the data export's `unpak raw`, with the regex `WwiseAudio_Generated/Media/`
and the ids below (named by Wwise media id); each event's AkAudioEvent JSON names the media it plays. No re-encoding: the Opus packets
are copied as they are into Ogg pages. A WAV of each, decoded from that Ogg by playwright's Chromium, is the fallback
for a browser that cannot decode Ogg Opus.
"""
import struct
import sys
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets" / "sound"
# the event each sound plays in game, and its media (ssr_chouka_ui_popup326.wav, streamed)
SOUNDS = {
    "convene": ("play_ssr_chouka_ui_popup", 146836439),
    # the forte form's Basic Attacks 1 and 2 in Jinhsi's Peach Blossom outfit (R2T1JinxiMd20011)
    "firework-launch": ("play_role_jinxi_skill_airattack_01_md20011", 223793066),
    "firework-burst": ("play_role_jinxi_skill_airattack_02_md20011", 751403783),
}


def chunks(data: bytes) -> dict[bytes, bytes]:
    out, pos = {}, 12
    while pos + 8 <= len(data):
        cid, size = data[pos:pos + 4], struct.unpack_from("<I", data, pos + 4)[0]
        out[cid] = data[pos + 8:pos + 8 + size]
        pos += 8 + size + (size & 1)
    return out


def packet_samples(packet: bytes) -> int:
    """An Opus packet's length in 48 kHz samples, from its TOC byte (RFC 6716 3.1)."""
    toc = packet[0]
    config = toc >> 3
    if config < 12:
        frame = (480, 960, 1920, 2880)[config & 3]
    elif config < 16:
        frame = (480, 960)[config & 1]
    else:
        frame = (120, 240, 480, 960)[config & 3]
    code = toc & 3
    count = 1 if code == 0 else 2 if code < 3 else packet[1] & 0x3F
    return frame * count


# Ogg's CRC-32: polynomial 0x04C11DB7, unreflected, zero initial value
CRC = [0] * 256
for i in range(256):
    r = i << 24
    for _ in range(8):
        r = ((r << 1) ^ 0x04C11DB7) if r & 0x80000000 else r << 1
    CRC[i] = r & 0xFFFFFFFF


def crc(data: bytes) -> int:
    r = 0
    for b in data:
        r = ((r << 8) ^ CRC[((r >> 24) ^ b) & 0xFF]) & 0xFFFFFFFF
    return r


def page(packets: list[bytes], granule: int, seq: int, serial: int, flags: int) -> bytes:
    lacing = b"".join(bytes([255] * (len(p) // 255) + [len(p) % 255]) for p in packets)
    head = struct.pack("<4sBBqIIIB", b"OggS", 0, flags, granule, serial, seq, 0, len(lacing)) + lacing
    body = head + b"".join(packets)
    return body[:22] + struct.pack("<I", crc(body)) + body[26:]


def remux(wem: bytes) -> bytes:
    c = chunks(wem)
    fmt = c[b"fmt "]
    codec, channels, rate = struct.unpack_from("<HHI", fmt)
    assert codec == 0x3041, f"not Wwise Opus: {codec:#x}"
    samples, frames, preskip = struct.unpack_from("<IIH", fmt, 0x18)
    assert fmt[0x23] == 0 and channels <= 2, "only mapping family 0 (mono or stereo) is handled"
    sizes = struct.unpack(f"<{len(c[b'seek']) // 2}H", c[b"seek"])
    assert len(sizes) == frames and sum(sizes) == len(c[b"data"]), "seek table does not match the data"
    data, packets, pos = c[b"data"], [], 0
    for size in sizes:
        packets.append(data[pos:pos + size])
        pos += size

    serial = zlib.crc32(wem)
    head = struct.pack("<8sBBHIhB", b"OpusHead", 1, channels, preskip, rate, 0, 0)
    vendor = b"wuwillion sound_assets.py"
    tags = b"OpusTags" + struct.pack("<I", len(vendor)) + vendor + struct.pack("<I", 0)
    out = [page([head], 0, 0, serial, 2), page([tags], 0, 1, serial, 0)]
    # the last page's granule trims the end to the media's own sample count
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


def wav(ogg: bytes, seconds: float) -> bytes:
    """The Ogg decoded by Chromium (playwright), its first `seconds` as 16-bit PCM WAV, the last 0.3 s faded out."""
    import base64
    import io
    import wave
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        pcm = page.evaluate("""async ([b64, seconds]) => {
          const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
          const buf = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(bytes.buffer);
          const n = Math.min(buf.length, Math.round(seconds * buf.sampleRate)), fade = 0.3 * buf.sampleRate;
          const out = new Int16Array(n * buf.numberOfChannels);
          for (let c = 0; c < buf.numberOfChannels; c++) {
            const d = buf.getChannelData(c);
            for (let i = 0; i < n; i++) {
              const v = d[i] * Math.min(1, (n - i) / fade);
              out[i * buf.numberOfChannels + c] = Math.max(-32768, Math.min(32767, Math.round(v * 32767)));
            }
          }
          let s = "";
          const u8 = new Uint8Array(out.buffer);
          for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode(...u8.subarray(i, i + 32768));
          return [btoa(s), buf.numberOfChannels, buf.sampleRate];
        }""", [base64.b64encode(ogg).decode(), seconds])
        browser.close()
    data, channels, rate = pcm
    out = io.BytesIO()
    with wave.open(out, "wb") as w:
        w.setnchannels(channels)
        w.setsampwidth(2)
        w.setframerate(int(rate))
        w.writeframes(base64.b64decode(data))
    return out.getvalue()


def main() -> None:
    media = Path(sys.argv[1]) / "Client/Content/Aki/WwiseAudio_Generated/Media"
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (_, media_id) in SOUNDS.items():
        ogg = remux((media / f"{media_id}.wem").read_bytes())
        (OUT / f"{name}.ogg").write_bytes(ogg)
        print(f"{name}.ogg: {len(ogg)} bytes")
        # the fallback for a browser that cannot decode Ogg Opus; past 6 s the tail is under -45 dB
        pcm = wav(ogg, 6)
        (OUT / f"{name}.wav").write_bytes(pcm)
        print(f"{name}.wav: {len(pcm)} bytes")


if __name__ == "__main__":
    main()
