import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {clip, FPS, Scene} from './data';

/** Animated film grain from pre-made noise tiles (cheap to render). */
export const Grain: React.FC<{opacity?: number; blend?: React.CSSProperties['mixBlendMode']}> = ({
  opacity = 0.12,
  blend = 'overlay',
}) => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 2) % 6;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: blend, opacity}}>
      <Img src={staticFile(`grain-${i}.png`)} style={{width: '100%', height: '100%', imageRendering: 'pixelated'}} />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number; color?: string}> = ({strength = 0.55, color = '0,0,0'}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(120% 80% at 50% 50%, rgba(${color},0) 45%, rgba(${color},${strength}) 100%)`,
    }}
  />
);

/** Word timing helper: for a voiced scene, returns each word with its local start frame. */
export const useWords = (s: Scene) => {
  const c = clip(s.id);
  const vLocal = (s.voiceFrom ?? s.from) - s.from;
  return c.words.map(([w, t], i) => {
    const start = vLocal + Math.round(t * FPS);
    const next = c.words[i + 1] ? vLocal + Math.round(c.words[i + 1][1] * FPS) : vLocal + Math.round(c.dur * FPS);
    return {w, i, start, end: next};
  });
};

/** The verified QR (encodes https://kingdomcity.com/alpha). Rendered flat, never rotated or blurred. */
export const QR: React.FC<{size: number; radius?: number; pad?: number; style?: React.CSSProperties}> = ({
  size,
  radius = 18,
  pad = 0,
  style,
}) => (
  <div style={{width: size, height: size, background: '#fff', borderRadius: radius, padding: pad, boxSizing: 'border-box', ...style}}>
    <Img src={staticFile('qr-alpha.png')} style={{width: '100%', height: '100%', display: 'block', imageRendering: 'pixelated'}} />
  </div>
);

export const Logo: React.FC<{name: 'kc-white' | 'kc-disc' | 'kc-black' | 'alpha'; h: number; style?: React.CSSProperties}> = ({name, h, style}) => {
  const file = {
    'kc-white': 'White-Logo-480w.png',
    'kc-disc': 'Kingdomcity-Round-Logo-White.png',
    'kc-black': 'Kingdomcity-Logo-Black-Round-300px.png',
    alpha: 'Alpha-Logo-Red-v2.png',
  }[name];
  return <Img src={staticFile(file)} style={{height: h, width: 'auto', display: 'block', ...style}} />;
};

export const ONSCREEN_URL = 'kingdomcity.com/alpha';
