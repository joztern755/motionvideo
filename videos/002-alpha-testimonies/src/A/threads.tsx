import React from 'react';
import {DATA} from '../lib/data';

// Seven threads, one per voice in the recording, shaped by that person's real waveform.
export const THREAD_COLORS = ['#F7C873', '#FBA37F', '#FF7A9A', '#E98BC9', '#B79BEA', '#8FC7E8', '#7FE3D6'];
export const IDX = {speaker1: 0, michelle: 1, josh: 2, leonard: 3, ryan: 4, daniel: 5, alex: 6};

const sampleWave = (w: number[], u: number) => {
  const x = (((u % 1) + 1) % 1) * (w.length - 1);
  const i = Math.floor(x);
  const fr = x - i;
  return w[i] * (1 - fr) + w[Math.min(w.length - 1, i + 1)] * fr;
};

/** Catmull-Rom through points -> smooth cubic path. */
export const smoothPath = (pts: [number, number][]) => {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};

export type ThreadOpts = {
  f: number;
  centerY: number;
  spread?: number; // vertical spacing between thread bases
  amp?: number; // slow sine amplitude
  waveAmp?: number; // waveform displacement
  speed?: number;
  x0?: number;
  x1?: number;
  converge?: number; // 0 = spread, 1 = all on one line
  boost?: number[]; // per-thread extra waveform amplitude (voice)
};

export const threadPoints = (j: number, o: ThreadOpts): [number, number][] => {
  const {f, centerY, spread = 26, amp = 60, waveAmp = 120, speed = 1, x0 = -80, x1 = 1160, converge = 0, boost = []} = o;
  const w = DATA.speakers[j].wave;
  const n = 44;
  const pts: [number, number][] = [];
  const base = centerY + (j - 3) * spread * (1 - converge);
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const x = x0 + (x1 - x0) * u;
    const env = Math.sin(Math.PI * u) ** 0.6; // calmer at the edges
    const wv = (sampleWave(w, u * 0.55 + f * 0.0022 * speed + j * 0.13) - 0.25) * (waveAmp + (boost[j] ?? 0));
    const y =
      base +
      Math.sin(u * Math.PI * 2 * 1.15 + f * 0.035 * speed + j * 0.9) * amp * env +
      Math.sin(u * Math.PI * 2 * 2.7 - f * 0.027 * speed + j * 1.7) * amp * 0.35 * env -
      wv * env * (1 - converge * 0.7);
    pts.push([x, y]);
  }
  return pts;
};

/** Glowing silk threads. `reveal` (0..1 per thread) draws each thread on from the left. */
export const Threads: React.FC<
  ThreadOpts & {
    highlight?: number;
    reveal?: number[];
    opacity?: number;
    width?: number;
    glow?: number;
    id: string;
  }
> = (p) => {
  const {highlight = -1, reveal, opacity = 1, width = 2.2, glow = 1, id} = p;
  const paths = THREAD_COLORS.map((_, j) => smoothPath(threadPoints(j, p)));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        {THREAD_COLORS.map((c, j) => (
          <linearGradient key={j} id={`${id}-g${j}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={c} stopOpacity={0} />
            <stop offset="0.12" stopColor={c} />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="0.88" stopColor={THREAD_COLORS[(j + 2) % 7]} />
            <stop offset="1" stopColor={THREAD_COLORS[(j + 2) % 7]} stopOpacity={0} />
          </linearGradient>
        ))}
        <filter id={`${id}-blur`} x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation={7} />
        </filter>
      </defs>
      <g opacity={opacity}>
        <g filter={`url(#${id}-blur)`} opacity={0.75 * glow}>
          {paths.map((d, j) => (
            <path
              key={j}
              d={d}
              fill="none"
              stroke={THREAD_COLORS[j]}
              strokeWidth={(j === highlight ? width * 5 : width * 3) }
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={reveal ? `${reveal[j]} 1` : undefined}
              opacity={highlight >= 0 && j !== highlight ? 0.35 : 1}
            />
          ))}
        </g>
        {paths.map((d, j) => (
          <path
            key={j}
            d={d}
            fill="none"
            stroke={`url(#${id}-g${j})`}
            strokeWidth={j === highlight ? width * 1.9 : width}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={reveal ? `${reveal[j]} 1` : undefined}
            opacity={highlight >= 0 && j !== highlight ? 0.45 : 1}
          />
        ))}
      </g>
    </svg>
  );
};

/** A small glowing spark (thread head / particles). */
export const Spark: React.FC<{x: number; y: number; r?: number; color?: string; o?: number}> = ({x, y, r = 10, color = '#fff', o = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r * 4,
      top: y - r * 4,
      width: r * 8,
      height: r * 8,
      borderRadius: '50%',
      opacity: o,
      background: `radial-gradient(circle, #fff 0%, ${color} 12%, ${color}55 30%, transparent 62%)`,
    }}
  />
);

/** Point on a thread at parameter u (for sparks riding the line). */
export const threadPointAt = (j: number, o: ThreadOpts, u: number): [number, number] => {
  const pts = threadPoints(j, o);
  const x = u * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(x));
  const fr = x - i;
  return [pts[i][0] * (1 - fr) + pts[i + 1][0] * fr, pts[i][1] * (1 - fr) + pts[i + 1][1] * fr];
};

export const NAVY_BG = 'radial-gradient(120% 75% at 50% 58%, #131c42 0%, #080b1a 52%, #03040a 100%)';
export const GRAD_TEXT: React.CSSProperties = {
  background: 'linear-gradient(90deg,#F7C873 0%,#FF7A9A 50%,#7FE3D6 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

/** Floating dust for parallax depth. */
export const Dust: React.FC<{f: number; n?: number; depth?: number; seed?: number; dx?: number; color?: string}> = ({
  f,
  n = 40,
  depth = 1,
  seed = 1,
  dx = 0,
  color = '#cfd8ff',
}) => {
  const items = [];
  for (let i = 0; i < n; i++) {
    const r1 = Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) % 1;
    const r2 = Math.abs(Math.sin(i * 39.3468 + seed * 11.135) * 24634.6345) % 1;
    const r3 = Math.abs(Math.sin(i * 73.156 + seed * 52.235) * 12345.6789) % 1;
    const x = ((r1 * 1300 - 110 + dx * depth - f * 0.4 * depth) % 1300 + 1300) % 1300 - 110;
    const y = r2 * 1920 + Math.sin(f / 40 + i) * 12 * depth;
    const s = (0.8 + r3 * 2.4) * depth;
    items.push(
      <div
        key={i}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: s * 2,
          height: s * 2,
          borderRadius: '50%',
          background: color,
          opacity: 0.12 + r3 * 0.35,
          filter: depth > 1.6 ? `blur(${(depth - 1.4) * 3}px)` : undefined,
        }}
      />,
    );
  }
  return <>{items}</>;
};
