# 002: Alpha testimonies → "Next year, Alpha comes to Connects" (Dec 2026)

Three full versions of one brief, built for Josh to choose from. Each is 30s, 1080×1920, 30fps, H.264 + AAC, for IG.

| File | Concept | Art × Motion | Music |
|---|---|---|---|
| `out/alpha-testimonies-connects-9x16-A-v1.mp4` | Seven Threads | Midnight Silk × Weave & Orbit | `music/track-1.mp3` (piano + strings, 100 BPM) |
| `out/alpha-testimonies-connects-9x16-B-v1.mp4` | The Words | Editorial Mono × Beat-Locked Kinetic | `music/track-2.mp3` (keynote electronic, 120 BPM) |
| `out/alpha-testimonies-connects-9x16-C-v1.mp4` | Prism | Liquid Glass Prism × Luxe Glide + depth | `music/track-3.mp3` (ambient-electronic, 90 BPM) |

- **Voices:** real clips from `source/alpha-group-audio-2026-12-13.mp3`, cut, denoised and loudness-matched into
  `public/voice/` (d1, le, r1, d2, r2). Each was re-transcribed to confirm word boundaries. Daniel's 1.3s pause in
  d1 is tightened (approved). Captions follow the audio word for word; in r1 the captions say "would" (2 of 3
  transcription passes heard "would", one heard "will").
- **Photo:** `source/alpha-group-photo.png` (supplied by Josh). Labelled "Table 14 · Alpha 2026". No names on faces.
- **QR:** `public/qr-alpha.png` encodes `https://kingdomcity.com/alpha`; the screen shows `kingdomcity.com/alpha`.
  Decoded from 9 rendered end-card frames in every version; held still 4.1–4.5s.
- **Music:** 4 tracks generated (ElevenLabs Music v2.5 via Higgsfield), 2 regenerated after failing checks
  (`music/rejected/`). No joins or loops. Each track starts exactly 4 beats in (A 2.4s, B 2.0s, C 2.67s;
  `MUSIC_OFFSET` in `src/lib/AudioMix.tsx`) so its own ending decays to silence by 0:30 and the beat grid stays aligned.
  Music ducks to 30% under voices.
- **Credits:** 28.8 Higgsfield credits (6 music generations). No images or video generated; everything else is code.
- **Code:** `src/A`, `src/B`, `src/C` (one folder per version), shared `src/lib`. Data: `tools/gen_data.py`
  (timelines + beat grids), `tools/gen_sfx_qr.py` (sound design + QR), `tools/gen_mosaic.py` (B word mosaic),
  `tools/gen_adv.py` (Archivo widths), `tools/qa.py` (Gate 6 QA), `tools/stills.mjs` (test stills).
- **Render:** `npx remotion render src/index.ts <A-SevenThreads|B-TheWords|C-Prism> out/<file>.mp4`
  (+ `--browser-executable=… --concurrency=3` in the cloud container).

## Revisions
- **2026-12-13, audio only:** Josh found the "occasional bell sound" annoying. The `shimmer` SFX (a high sine cluster, 2–5 kHz,
  heard as a chime on "real", "transformational", the photo reveal and the A/C openings) is now a breathy, non-tonal air bloom
  (filtered noise, no pitch). Same file name and cue points; every other SFX and the QR are byte-identical. Audio was re-rendered
  and remuxed into the v1 mp4s (video stream untouched). QA: QR 9/9 on all three; A −17.04 / B −17.34 / C −17.49 LUFS.
  Avoid sine-cluster "sparkle" chimes in future videos.
- **2026-12-13, Josh's notes round 2:**
  - **Music: track 3 for all three.** A and B were re-timed onto track 3's 90 BPM grid (`tools/gen_data.py` CFG). A and C: 30s, music
    from 4 beats in (80 frames). **B is now 33.6s (1008 frames)**: it plays the whole of track 3 from 0s, so the end card lands on the
    track's final hit (~29s) and the music decays to silence by ~33.5s.
  - **B opening at reading pace** (Josh: "accelerated so fast I haven't even read"): 161 frames (was 76). Natural typing pace, ~1s
    holds on "LET THEM TELL YOU." and on "7 PEOPLE. 1 TABLE. REAL ANSWERS." **Never rush text to fit a length; lengthen the video instead.**
  - B's photo scene keeps its full length and the original word-mosaic pace (140 frames; an interim 22% speed-up was reverted at Josh's request).
  - **Transition SFX** (whoosh, swipe, flare): replaced the synth versions with licensed Epidemic Sound "Swooshes, Whoosh, Classic, Airy,
    Cinematic" (id 5ee53a73-e569-4517-8f13-7e36a47b15e6), downloaded once per video via Higgsfield (`public/sfx/licensed/<A|B|C>/`;
    `es-transition-<k>.mp3` is that video's 320 kbps download). Three cuts per video: full sweep (whoosh), short highpassed (swipe),
    bright highpassed (flare), each level-matched to the v1 peaks. `AudioMix` LEAD offsets put each file's peak where the v1 sound peaked.
    Licence covers that video only: download again for any new video.
- **2026-12-14, verdict:** the whole Alpha group loved **B "The Words"**; nobody liked A or C. B
  (`out/alpha-testimonies-connects-9x16-B-v1.mp4`, 33.6s) is the final video. Recorded in the skill as "What the audience loves".
