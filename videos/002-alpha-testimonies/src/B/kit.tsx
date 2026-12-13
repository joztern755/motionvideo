import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import ADV from '../data/archivo-adv.json';
import {FPS} from '../lib/data';

// Editorial Mono: warm paper, condensed black type on a visible grid, one signal red, mono timestamps.
export const PAPER = '#F1ECE3';
export const INK = '#0c0c0c';
export const RED = '#E3120B';
export const GREY = '#8a8378';

/** Scenes can be mounted a few frames early (for overlapping transitions); useF gives the scene-local frame (negative during pre-roll). */
export const OffCtx = React.createContext(0);
export const useF = () => useCurrentFrame() - React.useContext(OffCtx);

const LS = -0.02; // letter-spacing in em
/** Width (px) of a string set in Archivo 900 @ wdth 62.5, from measured advance widths. */
export const textW = (t: string, size: number) => {
  const chars = [...t.toUpperCase()];
  const adv = chars.reduce((a, c) => a + ((ADV as Record<string, number>)[c] ?? 0.5), 0);
  return adv * size + LS * size * (chars.length - 1);
};
/** Largest font size so the string fits maxW (capped). */
export const fitSize = (t: string, maxW: number, cap = 420) => Math.min(cap, maxW / (textW(t, 100) / 100));

export const bigStyle = (size: number, color = INK): React.CSSProperties => ({
  fontFamily: 'Archivo',
  fontWeight: 900,
  fontStretch: '62.5%',
  fontSize: size,
  lineHeight: 0.86,
  letterSpacing: `${LS}em`,
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  color,
});

export const mono = (size: number, color = INK): React.CSSProperties => ({
  fontFamily: 'IBM Plex Mono',
  fontWeight: 400,
  fontSize: size,
  letterSpacing: '0.06em',
  color,
  whiteSpace: 'nowrap',
});

export const Paper: React.FC<{inv?: boolean; red?: boolean; children?: React.ReactNode}> = ({inv, red, children}) => {
  const bg = red ? RED : inv ? INK : PAPER;
  const line = inv || red ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.065)';
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: '45px 45px',
          backgroundPosition: '0 0',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

const tc = (gf: number) => {
  const s = Math.floor(gf / FPS);
  const fr = gf % FPS;
  return `00:00:${String(s).padStart(2, '0')}:${String(fr).padStart(2, '0')}`;
};

/** Field-journal chrome: header rule, running timecode, voice index. All inside the safe zone. */
export const Chrome: React.FC<{gf: number; idx?: string; inv?: boolean; red?: boolean}> = ({gf, idx, inv, red}) => {
  const c = inv || red ? PAPER : INK;
  const acc = red ? PAPER : RED;
  return (
    <>
      <div style={{position: 'absolute', left: 80, top: 286, width: 870, display: 'flex', justifyContent: 'space-between', ...mono(22, c)}}>
        <span>
          <span style={{color: acc}}>■</span> ALPHA / FIELD NOTES
        </span>
        <span>TC {tc(gf)}</span>
      </div>
      <div style={{position: 'absolute', left: 80, top: 326, width: 870, height: 2, background: c, opacity: 0.85}} />
      {idx ? (
        <div style={{position: 'absolute', left: 80, top: 1480, width: 870, display: 'flex', justifyContent: 'space-between', ...mono(22, c)}}>
          <span>{idx}</span>
          <span>TABLE 14</span>
        </div>
      ) : null}
    </>
  );
};

/** Mask reveal: content slides up from behind a hard edge. */
export const Rise: React.FC<{p: number; dist?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({p, dist = 1, children, style}) => (
  <div style={{overflow: 'hidden', display: 'inline-block', verticalAlign: 'top', paddingBottom: '0.04em', ...style}}>
    <div style={{transform: `translateY(${(1 - p) * 105 * dist}%)`}}>{children}</div>
  </div>
);
