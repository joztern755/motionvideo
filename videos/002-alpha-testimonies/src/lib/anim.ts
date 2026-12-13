import {Easing, interpolate, spring} from 'remotion';
import {FPS} from './data';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const ease = {
  expoOut: Easing.bezier(0.16, 1, 0.3, 1),
  expoIn: Easing.bezier(0.7, 0, 0.84, 0),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  out: Easing.bezier(0.22, 1, 0.36, 1),
  backOut: Easing.bezier(0.34, 1.56, 0.64, 1),
  snap: Easing.bezier(0.85, 0, 0.15, 1),
};

/** 0..1 progress between frames a and b with easing. */
export const prog = (f: number, a: number, b: number, e: (x: number) => number = ease.expoOut) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const spr = (f: number, delay = 0, damping = 12, stiffness = 140, mass = 0.8) =>
  spring({frame: f - delay, fps: FPS, config: {damping, stiffness, mass}});

/** Smooth deterministic noise in [-1, 1]. */
export const noise = (x: number, seed = 0) => {
  const s = (n: number) => {
    const v = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const i = Math.floor(x);
  const fr = x - i;
  const u = fr * fr * (3 - 2 * fr);
  return (s(i) * (1 - u) + s(i + 1) * u) * 2 - 1;
};

/** Handheld float offset for a frame. */
export const handheld = (f: number, amt = 1, seed = 1) => ({
  x: noise(f / 38, seed) * 6 * amt,
  y: noise(f / 44, seed + 3) * 5 * amt,
  r: noise(f / 60, seed + 7) * 0.35 * amt,
});

/** Deterministic pseudo-random in [0,1). */
export const rand = (i: number, seed = 0) => {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** Word index visible at local frame given word start times (s) offset by voice start frame. */
export const wordProgress = (localFrame: number, voiceFromLocal: number, startSec: number, len = 6) =>
  clamp((localFrame - voiceFromLocal - startSec * FPS) / len);
