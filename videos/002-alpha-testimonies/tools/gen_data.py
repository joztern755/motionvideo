"""Build data for video 002: beat-snapped timelines, voice envelopes, speaker waveforms, words.

Run from the project root:  python3 -I tools/gen_data.py
Writes src/data/data.json.
"""
import json, os
import numpy as np
import librosa

FPS = 30
TOTAL = 30.0
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)

# Verified word timings inside each cleaned clip (seconds), from re-transcription of the final clips.
CLIPS = [
    {"id": "d1", "speaker": "Daniel", "file": "voice/d1.wav", "words": [
        ["Alpha", 0.00], ["has", 0.46], ["shown", 1.20], ["me", 1.56], ["real", 2.16], ["life.", 2.40]]},
    {"id": "le", "speaker": "Leonard", "file": "voice/le.wav", "words": [
        ["Alpha", 0.00], ["really", 0.50], ["taught", 0.90], ["me", 1.12], ["how", 1.40], ["to", 1.66],
        ["communicate", 2.20], ["faith", 2.70], ["much", 3.02], ["better", 3.36]]},
    {"id": "r1", "speaker": "Ryan", "file": "voice/r1.wav", "words": [
        ["it's", 0.05], ["so", 0.82], ["transformational", 1.12], ["that", 1.76], ["people", 1.98],
        ["would", 2.20], ["be", 2.42], ["more", 2.58], ["open", 2.80], ["to", 3.08], ["listen", 3.36],
        ["about", 3.64], ["Jesus.", 4.16]]},
    {"id": "d2", "speaker": "Daniel", "file": "voice/d2.wav", "words": [
        ["I've", 0.00], ["become", 0.28], ["stronger", 0.70], ["in", 1.14], ["my", 1.40], ["foundation.", 1.64]]},
    {"id": "r2", "speaker": "Ryan", "file": "voice/r2.wav", "words": [
        ["everyone", 0.00], ["should", 0.54], ["have", 0.90], ["at", 1.18], ["least", 1.26], ["gone", 1.60],
        ["through", 1.83], ["at", 2.06], ["least", 2.28], ["once", 2.48]]},
]

# The 7 speakers in the source recording (absolute seconds) -> their thread shapes.
SPEAKERS = [
    ("Speaker 1", 0.2, 14.6), ("Michelle", 17.6, 34.7), ("Josh", 41.7, 58.1), ("Leonard", 59.5, 86.9),
    ("Ryan", 88.4, 118.9), ("Daniel", 122.9, 147.0), ("Alex", 152.0, 166.0),
]

# v1 used track-1 (A) and track-2 (B); Josh chose track 3 for all three on 2026-12-13.
TRACKS = {"A": "music/track-3.mp3", "B": "music/track-3.mp3", "C": "music/track-3.mp3"}
# Per-video length and pacing. B runs the whole of track 3 (music from 0s; it decays to silence by ~33.5s) so its
# two-shot opening reads at normal speed and its photo scene keeps its full length (Josh, 2026-12-13).
# A and C: 30s, music starts 4 beats in. Beat times are track times; with an integer-beat offset the same grid holds.
CFG = {
    "A": {"total": 30.0, "hook_min": 2.45, "photo_min": 4.1},
    "B": {"total": 33.6, "hook_min": 5.3, "photo_min": 4.5},
    "C": {"total": 30.0, "hook_min": 2.45, "photo_min": 4.1},
}


def beat_grid(path):
    y, sr = librosa.load(P(path), sr=44100, mono=True)
    hop = 256
    oenv = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    ot = librosa.times_like(oenv, sr=sr, hop_length=hop)
    oenv = oenv / (oenv.max() + 1e-9)
    # fit period + phase to onsets: maximise onset strength sampled on the grid (8s-29s, the full-band part)
    m = (ot > 8) & (ot < 29)
    best = None
    for bpm in np.arange(85, 130, 0.05):
        per = 60 / bpm
        for ph in np.arange(0, per, 0.005):
            g = np.arange(ph + np.ceil((8 - ph) / per) * per, 29, per)
            idx = np.searchsorted(ot, g)
            idx = idx[idx < len(oenv)]
            score = oenv[idx].mean()
            if best is None or score > best[0]:
                best = (score, per, ph)
    _, period, phase = best
    grid = [phase + i * period for i in range(int(40 / period)) if phase + i * period <= 34]
    return {"bpm": 60 / period, "period": period, "beats": grid}


def snap_up(t, grid):
    for b in grid:
        if b >= t - 1e-6:
            return b
    return t


def timeline(grid, cfg):
    beats = grid["beats"]
    TOTAL = cfg["total"]
    lead, tail = 0.15, 0.15
    t = snap_up(cfg["hook_min"], beats)
    scenes = [{"id": "hook", "start": 0.0, "end": t}]
    for c in CLIPS:
        dur = clip_dur(c)
        vs = t + lead
        end = snap_up(vs + dur + tail, beats)
        scenes.append({"id": c["id"], "start": t, "end": end, "voiceStart": vs, "voiceDur": dur})
        t = end
    photo_end = snap_up(t + cfg["photo_min"], beats)
    if TOTAL - photo_end < 4.8:  # keep >= 4.8s for the end card
        photo_end = max(b for b in beats if b <= TOTAL - 4.8)
    scenes.append({"id": "photo", "start": t, "end": photo_end})
    scenes.append({"id": "cta", "start": photo_end, "end": TOTAL})
    for s in scenes:
        s["from"] = round(s["start"] * FPS)
        s["to"] = round(s["end"] * FPS)
        s["dur"] = s["to"] - s["from"]
        if "voiceStart" in s:
            s["voiceFrom"] = round(s["voiceStart"] * FPS)
    return scenes


_durs = {}
def clip_dur(c):
    if c["id"] not in _durs:
        y, sr = librosa.load(P("public", c["file"]), sr=None)
        _durs[c["id"]] = len(y) / sr
    return _durs[c["id"]]


def clip_envelope(c):
    y, sr = librosa.load(P("public", c["file"]), sr=48000, mono=True)
    hop = sr // FPS
    env = np.array([np.sqrt(np.mean(y[i:i + hop] ** 2)) for i in range(0, len(y), hop)])
    env = env / (env.max() + 1e-9)
    return [round(float(v), 3) for v in env]


def speaker_waves():
    y, sr = librosa.load(P("source", "alpha-group-audio-2026-12-13.mp3"), sr=16000, mono=True)
    out = []
    for name, a, b in SPEAKERS:
        seg = y[int(a * sr):int(b * sr)]
        n = 160
        hop = len(seg) // n
        env = np.array([np.sqrt(np.mean(seg[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
        env = env / (env.max() + 1e-9)
        # light smoothing so the thread reads as a silk line, not noise
        k = np.array([1, 2, 3, 2, 1]) / 9
        env = np.convolve(env, k, mode="same")
        out.append({"name": name, "wave": [round(float(v), 3) for v in env]})
    return out


def main():
    data = {"fps": FPS, "total": TOTAL, "clips": [], "speakers": speaker_waves(), "videos": {}}
    for c in CLIPS:
        data["clips"].append({**c, "dur": round(clip_dur(c), 3), "env": clip_envelope(c)})
    for k, path in TRACKS.items():
        g = beat_grid(path)
        data["videos"][k] = {"track": path, "bpm": round(g["bpm"], 2), "period": g["period"],
                             "beats": [round(b, 3) for b in g["beats"]], "total": CFG[k]["total"],
                             "frames": round(CFG[k]["total"] * FPS), "scenes": timeline(g, CFG[k])}
    os.makedirs(P("src", "data"), exist_ok=True)
    with open(P("src", "data", "data.json"), "w") as f:
        json.dump(data, f)
    for k, v in data["videos"].items():
        print(k, v["bpm"], "BPM")
        for s in v["scenes"]:
            print(f"   {s['id']:6s} {s['start']:6.2f}-{s['end']:6.2f}  frames {s['from']}-{s['to']} ({s['dur']})")


if __name__ == "__main__":
    main()
