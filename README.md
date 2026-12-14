# motionvideo

Motion-graphics social videos for **Kingdomcity / Alpha**, made with Claude Code, the `launch-video` skill, Remotion and Higgsfield.

## What's here

| Path | What it is |
|---|---|
| `skill/launch-video.skill` | The packaged skill. Upload this to Claude to install or update `/launch-video`. |
| `skill/launch-video/` | The skill source: `SKILL.md` (rules and gates), `styles.md` (inspiration bank + "Used before" list), `assets/logos/`. |
| `brand/logos/` | Official Kingdomcity and Alpha logos. The only assets that carry over between videos. Use them unmodified. |
| `prompts/launch-video-block-prompt.md` | The block prompt to copy, fill in and paste to start a new video. |
| `prompts/launch-video-prompt-artifact.html` | Source of the pinned "Launch Video Prompt" copy page. |
| `videos/001-testimony-funpromo/` | Video #1: Remotion project, assets, music and final render. |
| `videos/002-alpha-testimonies/` | Video #2: three versions (A/B/C) of the Alpha → Connects 2027 invite, real voices. |

## OpenMotion (optional, locked down)
- Copy: `joztern755/openmotion-snapshot` (plain private repo, **not a fork**, so there's no "Sync fork" button). It holds reviewed commit `05a28737dc8e12da3909219b81eda812c99a112e` (27 Nov 2026, Apache-2.0).
- **Verify before use:** in the snapshot, `git rev-parse HEAD^{tree}` must equal `9f3fbf477fce37940f842a33963a163f84de52ec`. It is the reviewed source tree `0d50bd08…` minus 272 empty media placeholders plus `SNAPSHOT.md` (see that file).
- **No updates:** never pull from `nexu-io/openmotion`.
- **No downloads from OpenMotion:** no install script, no `npx skills add`, no `@openmotion/*` npm packages, no Cloud MCP or open-design.ai sign-in, no release media.
- **Telemetry off:** always run with `OPENMOTION_TELEMETRY=0 DO_NOT_TRACK=1`.
- **Don't use** the `web-clone` scraping tools or "recreate" on other people's videos.
- Safety review (29 Nov 2026): no malicious code found in install scripts, hooks, binaries, secret-file access or remote-code patterns. Telemetry is on by default only in their packaged apps and cloud.

## Every video must have
1. **Seamless music:** 4 original tracks, a real ending, no audible edits.
2. **A fresh motion-graphics look:** about 90% new versus past videos. Only the logos carry over.
3. **Varied animation:** a different signature move and transition per scene, a camera that moves with purpose, secondary motion and human-touch details.
4. **4 art styles + 5 motion styles + 4 music tracks to pick from**, then a 4–5 scene motion test before the full build.
5. **An end card** with the logos, the CTA and a scannable, verified **QR code**.

## Render a video project
```bash
cd videos/001-testimony-funpromo
npm install
npx remotion render src/index.ts Testimony-FunPromo out/testimony-funpromo-9x16-v1.mp4
```
In the Claude cloud container, add `--browser-executable=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell --concurrency=4`.
Fonts are bundled in `public/fonts/`, because Chromium can't load Google Fonts through the proxy.

## After each new video
- Add the project under `videos/NNN-<topic>-<occasion>/` (source + `out/` final mp4).
- Append its styles to **"Used before"** in `skill/launch-video/styles.md`, re-package the `.skill`, and upload it again.

## Video log
| # | Video | Length | Style | Notes |
|---|---|---|---|---|
| 001 | Testimony fun promo (Nov 2026) | 30s, 9:16 | Clay × Collage, Sunday group chat | Music loop join audible at ~20s (accepted). Feedback: needs more motion variety. Now rules in the skill. |
| 002 | Alpha testimonies → Connects 2027 (Dec 2026) | B 33.6s (A/C 30s), 9:16 | A Midnight Silk threads · **B Editorial Mono kinetic type (final)** · C Liquid Glass Prism | All on track 3, licensed transition SFX, QR verified. **The whole group loved B; nobody liked A or C.** |
