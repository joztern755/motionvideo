import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise, rand} from '../lib/anim';

// Liquid Glass Prism: graphite studio void, one glass object, white light splitting into a spectrum.
export const BG = 'radial-gradient(90% 60% at 55% 42%, #1b1d26 0%, #0a0b0f 70%)';
export const SPECTRUM = ['#ff3b5c', '#ff9f1c', '#ffe14d', '#4cd964', '#2ec5ff', '#7a5cff'];
export const SPEC_GRAD = `linear-gradient(90deg, ${SPECTRUM.join(', ')})`;
export const specText = (angle = 90): React.CSSProperties => ({
  backgroundImage: `linear-gradient(${angle}deg, #ffd36e, #ff7ab6 35%, #b18cff 65%, #7ad7ff)`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
});
export const sans = (size: number, weight = 600, color = '#f4f6fb'): React.CSSProperties => ({
  fontFamily: 'Manrope',
  fontWeight: weight,
  fontSize: size,
  lineHeight: 1.04,
  letterSpacing: `${-0.025 * (size > 80 ? 1.2 : 1)}em`,
  color,
});
export const dmono = (size: number, color = '#8b90a3'): React.CSSProperties => ({
  fontFamily: 'DM Mono',
  fontSize: size,
  letterSpacing: '0.12em',
  color,
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
});

type V3 = [number, number, number];
const TRI: [number, number][] = [
  [0, -1],
  [-0.866, 0.5],
  [0.866, 0.5],
];
const DEPTH = 0.7;
const VERTS: V3[] = [...TRI.map(([x, y]) => [x, y, -DEPTH] as V3), ...TRI.map(([x, y]) => [x, y, DEPTH] as V3)];
const FACES = [
  [0, 1, 2],
  [5, 4, 3],
  [0, 3, 4, 1],
  [1, 4, 5, 2],
  [2, 5, 3, 0],
];

const rot = (v: V3, rx: number, ry: number, rz: number): V3 => {
  let [x, y, z] = v;
  // Y
  let c = Math.cos(ry);
  let s = Math.sin(ry);
  [x, z] = [x * c + z * s, -x * s + z * c];
  // X
  c = Math.cos(rx);
  s = Math.sin(rx);
  [y, z] = [y * c - z * s, y * s + z * c];
  // Z
  c = Math.cos(rz);
  s = Math.sin(rz);
  [x, y] = [x * c - y * s, x * s + y * c];
  return [x, y, z];
};

export type PrismProps = {
  cx: number;
  cy: number;
  size: number;
  rx?: number;
  ry?: number;
  rz?: number;
  beam?: number; // 0..1 how far the white beam has travelled in
  spectrum?: number; // 0..1 spectrum fan out
  fanLen?: number;
  glow?: number;
  id: string;
  blur?: number;
  beamFromX?: number;
};

/** A real 3D-projected glass prism (SVG), with an incoming white beam and an outgoing spectrum fan. */
export const Prism: React.FC<PrismProps> = ({cx, cy, size, rx = 0.18, ry = 0.5, rz = 0, beam = 0, spectrum = 0, fanLen = 1400, glow = 1, id, blur = 0, beamFromX = -200}) => {
  const P = VERTS.map((v) => rot(v, rx, ry, rz));
  const D = 4.5;
  const proj = (v: V3): [number, number] => [cx + (v[0] * size * D) / (D + v[2]), cy + (v[1] * size * D) / (D + v[2])];
  const S = P.map(proj);
  const faces = FACES.map((fc, i) => {
    const a = P[fc[0]];
    const b = P[fc[1]];
    const c = P[fc[2]];
    const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const w: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const len = Math.hypot(...n) || 1;
    const nz = n[2] / len;
    const light = Math.max(0, (-n[0] * 0.5 - n[1] * 0.6 - n[2] * 0.6) / len);
    const depth = fc.reduce((acc, k) => acc + P[k][2], 0) / fc.length;
    return {i, fc, front: nz < 0, light, depth};
  });
  faces.sort((p, q) => q.depth - p.depth);
  // entry point: centre of the left side face (1,4,5,2 is bottom; left face is 0,3,4,1); exit: right face 2,5,3,0
  const centre = (fc: number[]) => {
    const pts = fc.map((k) => S[k]);
    return [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length] as [number, number];
  };
  const entry = centre(FACES[2]);
  const exit = centre(FACES[4]);
  const bx = beamFromX + (entry[0] - beamFromX) * Math.min(1, beam);
  const by = cy + 120 + (entry[1] - cy - 120) * Math.min(1, beam);
  const sx0 = beamFromX;
  const sy0 = cy + 120;
  const fan = spectrum;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', filter: blur ? `blur(${blur}px)` : undefined}}>
      <defs>
        <filter id={`gl-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`fb-${id}`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id={`face-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.32} />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity={0.05} />
          <stop offset="1" stopColor="#a0c8ff" stopOpacity={0.22} />
        </linearGradient>
      </defs>
      {/* spectrum fan */}
      {fan > 0
        ? SPECTRUM.map((c, k) => {
            const spread = 0.05 + 0.32 * fan;
            const a0 = -0.12 + ((k - 2.5) / 6) * spread;
            const a1 = -0.12 + ((k - 1.5) / 6) * spread;
            const L = fanLen * Math.min(1, fan * 1.4);
            return (
              <polygon
                key={k}
                points={`${exit[0]},${exit[1]} ${exit[0] + Math.cos(a0) * L},${exit[1] + Math.sin(a0) * L} ${exit[0] + Math.cos(a1) * L},${exit[1] + Math.sin(a1) * L}`}
                fill={c}
                opacity={0.85}
                filter={`url(#fb-${id})`}
                style={{mixBlendMode: 'screen'}}
              />
            );
          })
        : null}
      {/* incoming beam */}
      {beam > 0 ? (
        <>
          <line x1={sx0} y1={sy0} x2={bx} y2={by} stroke="#fff" strokeWidth={22} opacity={0.35 * glow} filter={`url(#gl-${id})`} />
          <line x1={sx0} y1={sy0} x2={bx} y2={by} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        </>
      ) : null}
      {beam >= 1 && fan > 0 ? <line x1={entry[0]} y1={entry[1]} x2={exit[0]} y2={exit[1]} stroke="#fff" strokeWidth={4} opacity={0.55} /> : null}
      {/* glass body */}
      {faces.map((fc) => {
        const pts = fc.fc.map((k) => S[k].join(',')).join(' ');
        return (
          <polygon
            key={fc.i}
            points={pts}
            fill={`url(#face-${id})`}
            fillOpacity={fc.front ? 0.55 + fc.light * 0.6 : 0.25}
            stroke={fc.front ? 'rgba(255,255,255,0.9)' : 'rgba(190,210,255,0.35)'}
            strokeWidth={fc.front ? 2.4 : 1.4}
            strokeLinejoin="round"
          />
        );
      })}
      {/* chromatic rim glow */}
      {faces
        .filter((fc) => fc.front)
        .map((fc) => (
          <polygon key={'r' + fc.i} points={fc.fc.map((k) => S[k].join(',')).join(' ')} fill="none" stroke="#9cf" strokeWidth={6} opacity={0.25 * glow} filter={`url(#gl-${id})`} />
        ))}
    </svg>
  );
};

/** Soft out-of-focus light orbs for depth. */
export const Bokeh: React.FC<{n?: number; seed?: number; blur?: number; opacity?: number; drift?: number}> = ({n = 14, seed = 1, blur = 18, opacity = 0.5, drift = 1}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', filter: `blur(${blur}px)`, opacity}}>
      {Array.from({length: n}).map((_, i) => {
        const r = 20 + rand(i, seed) * 90;
        const x = rand(i, seed + 1) * 1080 + noise(f / 90 + i, seed) * 60 * drift - f * 0.3 * drift * (rand(i, seed + 4) - 0.5);
        const y = rand(i, seed + 2) * 1920 + noise(f / 110 + i, seed + 3) * 60 * drift;
        const c = SPECTRUM[i % 6];
        return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: `radial-gradient(circle, ${c}cc 0%, ${c}22 60%, transparent 70%)`}} />;
      })}
    </AbsoluteFill>
  );
};

export const Caption: React.FC<{text: string; y?: number; opacity?: number}> = ({text, y = 1440, opacity = 1}) => (
  <div style={{position: 'absolute', left: 80, top: y, ...dmono(24), opacity}}>{text}</div>
);

/** Light-sweep reveal: text uncovers left to right behind a bright moving edge. */
export const Sweep: React.FC<{p: number; children: React.ReactNode; style?: React.CSSProperties}> = ({p, children, style}) => {
  const e = p * 140 - 20;
  return (
    <div style={{position: 'relative', display: 'inline-block', ...style}}>
      <div style={{WebkitMaskImage: `linear-gradient(90deg, #000 ${e - 20}%, rgba(0,0,0,0.0) ${e}%)`, maskImage: `linear-gradient(90deg, #000 ${e - 20}%, rgba(0,0,0,0.0) ${e}%)`}}>{children}</div>
      {p > 0 && p < 1 ? (
        <div style={{position: 'absolute', inset: 0, WebkitMaskImage: `linear-gradient(90deg, transparent ${e - 22}%, #000 ${e - 8}%, transparent ${e + 2}%)`, maskImage: `linear-gradient(90deg, transparent ${e - 22}%, #000 ${e - 8}%, transparent ${e + 2}%)`, filter: 'brightness(3) blur(1px)'}}>
          {children}
        </div>
      ) : null}
    </div>
  );
};
