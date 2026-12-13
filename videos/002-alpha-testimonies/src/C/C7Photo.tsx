import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, handheld, lerp, prog} from '../lib/anim';
import {BG, Bokeh, dmono, sans, specText, SPEC_GRAD} from './prism';

// The photo on a glass card out of the white light: specular sweeps, a slow 3D turn, a tighter second angle, then the card turns edge-on.
export const C7Photo: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const white = 1 - prog(f, 0, 12, ease.out);
  const CUT = 50;
  const shot2 = f >= CUT;
  const edge = prog(f, s.dur - 10, s.dur, ease.expoIn);
  const hh = handheld(f, 0.7, 9);
  const ry = shot2 ? lerp(-14, -4, prog(f, CUT, s.dur - 10, ease.out)) + edge * 86 : lerp(22, 6, prog(f, 0, CUT, ease.out));
  const rx = shot2 ? 4 : lerp(8, 3, prog(f, 0, CUT, ease.out));
  const sc = shot2 ? 1.16 : lerp(0.92, 1, prog(f, 0, CUT, ease.out));
  const sweepA = prog(f, 12, 34, ease.inOut);
  const sweepB = prog(f, CUT + 10, CUT + 32, ease.inOut);
  const sweep = shot2 ? sweepB : sweepA;
  const CW = 600;
  const CH = Math.round((CW * 1080) / 608);
  const title = prog(f, 10, 24, ease.expoOut);
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 140, top: 520, width: 800, height: 900, background: SPEC_GRAD, filter: 'blur(120px)', opacity: 0.35}} />
      <Bokeh n={12} seed={21} blur={24} opacity={0.35} />
      {!shot2 ? (
        <div style={{position: 'absolute', left: 80, top: 292, ...sans(64, 700), opacity: title, transform: `translateY(${(1 - title) * 24}px)`}}>
          7 people. <span style={specText()}>1 table.</span>
        </div>
      ) : null}
      <AbsoluteFill style={{perspective: 1800}}>
        <div
          style={{
            position: 'absolute',
            left: (1080 - CW) / 2 + (shot2 ? -40 : 0),
            top: shot2 ? 380 : 400,
            width: CW,
            height: CH,
            transform: `translate(${hh.x}px, ${hh.y}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${sc})`,
            transformStyle: 'preserve-3d',
            borderRadius: 40,
            padding: 14,
            boxSizing: 'border-box',
            background: 'linear-gradient(150deg, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 50%, rgba(160,200,255,0.18))',
            border: '1.5px solid rgba(255,255,255,0.55)',
            boxShadow: '0 50px 100px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.7)',
          }}
        >
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 28, overflow: 'hidden'}}>
            <Img src={staticFile('alpha-group-photo.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + f * 0.0008})`}} />
            {/* specular sweep */}
            <div style={{position: 'absolute', top: -200, left: lerp(-700, 900, sweep), width: 260, height: CH + 400, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)', mixBlendMode: 'screen'}} />
          </div>
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 80, top: shot2 ? 300 : 1452, ...dmono(24), opacity: (shot2 ? 1 : prog(f, 16, 26)) * (1 - edge)}}>
        Table 14 · Alpha 2026
      </div>
      <AbsoluteFill style={{background: '#fff', opacity: white}} />
    </AbsoluteFill>
  );
};
