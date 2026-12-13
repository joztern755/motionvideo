import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import M from '../data/mosaic.json';
import {Scene} from '../lib/data';
import {ease, handheld, lerp, prog} from '../lib/anim';
import {bigStyle, Chrome, INK, mono, PAPER, Paper, RED, useF} from './kit';

const OX = 220;
const OY = 380;
const KEY = new Set(['once', 'real', 'life', 'faith', 'jesus', 'foundation', 'transformational', 'open', 'stronger']);
const words = (M as unknown as {words: [string, number, number, number][]}).words;
const CW = M.fs * 0.6;
const TILE = words.find((w) => w[0].toLowerCase().replace(/[^a-z]/g, '') === 'once')!;
const TX = OX + TILE[1];
const TY = OY + TILE[2];
const TW = TILE[0].length * CW;

// Wow moment: the red ONCE panel shrinks into one word; ~1,300 words the group actually said assemble into their photo, which resolves into the real image.
export const B7Photo: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const shrink = prog(f, 0, 12, ease.inOut);
  const photoIn = prog(f, 42, 58, ease.inOut);
  const keyOut = prog(f, 56, 66, ease.inOut);
  // v1.1: timed for the 100-frame photo scene on track 3's grid (was 135 frames, CUT 84)
  const CUT = 66;

  if (f < CUT) {
    // camera starts close enough to read the words, then pulls back until they become the photo
    const Z = lerp(3.2, 1, prog(f, 4, 50, ease.inOut));
    const tgt = [TX - 3 * Z, TY - 1 * Z, (TW + 6) * Z, M.lh * Z];
    const rect = [lerp(0, tgt[0], shrink), lerp(0, tgt[1], shrink), lerp(1080, tgt[2], shrink), lerp(1920, tgt[3], shrink)];
    const items = words.map(([t, x, y], i) => {
      const isTile = t === TILE[0] && x === TILE[1] && y === TILE[2];
      const dist = Math.hypot(OX + x - TX, OY + y - TY);
      const at = 5 + dist / 33;
      const p = prog(f, at, at + 4, ease.out);
      const key = KEY.has(t.toLowerCase().replace(/[^a-z]/g, ''));
      return {t, x, y, i, isTile, p, key};
    });
    const span = (it: (typeof items)[number], color: string, op: number, extra: React.CSSProperties = {}) =>
      op <= 0.005 ? null : (
        <span key={it.i} style={{position: 'absolute', left: it.x, top: it.y, ...mono(M.fs, color), letterSpacing: 0, opacity: op, transform: `scale(${lerp(0.3, 1, it.p)})`, transformOrigin: '0 50%', ...extra}}>
          {it.t}
        </span>
      );
    return (
      <Paper>
        <Chrome gf={s.from + f} />
        <AbsoluteFill style={{transform: `scale(${Z})`, transformOrigin: `${TX}px ${TY}px`}}>
          {/* photo seen through the letters: black type + the photo screened on top, isolated on paper */}
          <div style={{position: 'absolute', left: OX, top: OY, width: M.w, height: M.h, isolation: 'isolate', background: PAPER}}>
            {items.map((it) => (it.isTile || it.key ? null : span(it, INK, it.p)))}
            <Img src={staticFile('alpha-group-photo.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 45%', mixBlendMode: 'screen', filter: 'contrast(1.2) saturate(1.1)'}} />
          </div>
          <Img src={staticFile('alpha-group-photo.png')} style={{position: 'absolute', left: OX, top: OY, width: M.w, height: M.h, objectFit: 'cover', objectPosition: '50% 45%', opacity: photoIn}} />
          <div style={{position: 'absolute', left: OX, top: OY, width: M.w, height: M.h}}>
            {items.map((it) =>
              it.isTile
                ? span(it, PAPER, shrink >= 1 ? 1 - keyOut : 0, {background: RED, transform: 'none'})
                : it.key
                  ? span(it, RED, it.p * (1 - keyOut))
                  : null,
            )}
          </div>
        </AbsoluteFill>
        {shrink < 1 ? <div style={{position: 'absolute', left: rect[0], top: rect[1], width: rect[2], height: rect[3], background: RED}} /> : null}
        <div style={{position: 'absolute', left: 80, top: 346, ...mono(22, INK), opacity: prog(f, 13, 22) * (1 - photoIn), background: PAPER, padding: '2px 6px 2px 0'}}>
          MADE ONLY OF WORDS THEY SAID <span style={{color: RED}}>●</span>
        </div>
      </Paper>
    );
  }

  const g = f - CUT;
  const hh = handheld(f, 0.8, 4);
  const settle = prog(g, 0, 14, ease.expoOut);
  const CWID = 597;
  const CH = Math.round((CWID * 1080) / 608);
  return (
    <Paper>
      <Chrome gf={s.from + f} />
      <div style={{position: 'absolute', left: 80, top: 352, width: 870, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{...bigStyle(76, INK), transform: `translateY(${(1 - settle) * 30}px)`, opacity: settle}}>
          7 PEOPLE. <span style={{color: RED}}>1 TABLE.</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: (1080 - CWID) / 2,
          top: 440,
          width: CWID,
          height: CH,
          transform: `translate(${hh.x}px, ${hh.y}px) rotate(${lerp(2.5, 0, settle) + hh.r}deg) scale(${lerp(1.08, 1, settle)})`,
          boxShadow: '0 30px 60px rgba(0,0,0,0.25)',
          background: PAPER,
          border: `10px solid ${PAPER}`,
          overflow: 'hidden',
        }}
      >
        <Img src={staticFile('alpha-group-photo.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + g * 0.0016})`, transformOrigin: '50% 60%'}} />
        <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', padding: '14px 18px', background: PAPER, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', ...mono(20, INK)}}>
          <span>FIG. 05 — TABLE 14</span>
          <span style={{color: RED}}>ALPHA 2026</span>
        </div>
      </div>
    </Paper>
  );
};
