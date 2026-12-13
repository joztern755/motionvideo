import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {BG, Bokeh, Caption, Prism, sans, specText} from './prism';

// Ryan 1: "transformational" converges out of an RGB split; the camera orbits the prism for the karaoke line; "Jesus." gets an anamorphic flare.
export const C4Ryan: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const CUT1 = 55;
  const CUT2 = 112;
  const cap = <Caption text="Ryan — 03 / 05" />;

  if (f < CUT1) {
    const p = prog(f, st(2) - 1, st(2) + 12, ease.expoOut);
    const on = f >= st(2) - 1;
    return (
      <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
        <Bokeh n={10} seed={8} blur={24} opacity={0.35} />
        <Prism id="c4a" cx={250} cy={470} size={120} ry={1.2 + f * 0.03} rx={0.3} rz={0.4} beam={1} spectrum={0.9} fanLen={900} beamFromX={-300} />
        <div style={{position: 'absolute', left: 80, top: 640, display: 'flex', gap: 18}}>
          <div style={{...sans(72, 500), opacity: prog(f, st(0) - 1, st(0) + 6)}}>“It’s</div>
          <div style={{...sans(72, 500), opacity: prog(f, st(1) - 1, st(1) + 6)}}>so</div>
        </div>
        {on ? (
          <div style={{position: 'absolute', left: 80, top: 740}}>
            {['#ff3b5c', '#4cd964', '#2ec5ff'].map((c, i) => (
              <div key={c} style={{position: 'absolute', left: (i - 1) * (1 - p) * 70, top: (i - 1) * (1 - p) * 18, ...sans(96, 800, c), mixBlendMode: 'screen', opacity: 1 - p * 0.9, whiteSpace: 'nowrap'}}>
                transformational
              </div>
            ))}
            <div style={{...sans(96, 800), whiteSpace: 'nowrap', opacity: p}}>transformational</div>
          </div>
        ) : null}
        {cap}
      </AbsoluteFill>
    );
  }

  if (f < CUT2) {
    const g = f - CUT1;
    const lines = [
      [3, 4, 5, 6],
      [7, 8, 9, 10],
    ];
    return (
      <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
        <Bokeh n={16} seed={11} blur={20} opacity={0.4} drift={-2.5} />
        <Prism id="c4b" cx={540 + Math.sin(g / 22) * 40} cy={640} size={220} ry={g * 0.06} rx={0.25 + Math.sin(g / 30) * 0.15} beam={1} spectrum={1} fanLen={1000} beamFromX={-300} />
        <div style={{position: 'absolute', left: 80, top: 1000}}>
          {lines.map((ln, li) => (
            <div key={li} style={{display: 'flex', gap: 20, marginBottom: 8}}>
              {ln.map((i) => {
                const lit = prog(f, st(i) - 1, st(i) + 4);
                const t = w[i].w;
                return (
                  <div key={i} style={{...sans(76, 650), ...(t === 'open' ? specText() : {}), opacity: 0.22 + lit * 0.78, transform: `translateY(${(1 - lit) * 8}px)`}}>
                    {t}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        {cap}
      </AbsoluteFill>
    );
  }

  const j = st(12);
  const jp = prog(f, j - 1, j + 10, ease.expoOut);
  const flare = prog(f, j, j + 6, ease.expoOut) * (0.75 + 0.25 * Math.sin((f - j) / 3));
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <Bokeh n={10} seed={14} blur={30} opacity={0.3} />
      <div style={{position: 'absolute', left: 80, top: 720, ...sans(76, 500), opacity: prog(f, CUT2, CUT2 + 8)}}>about</div>
      {f >= j - 1 ? (
        <div style={{position: 'absolute', left: 70, top: 820, ...sans(210, 800), transform: `scale(${lerp(1.1, 1, jp)})`, transformOrigin: '0 50%', opacity: jp, filter: `blur(${(1 - jp) * 12}px)`, textShadow: '0 0 40px rgba(122,215,255,0.35)'}}>
          Jesus.”
        </div>
      ) : null}
      {/* anamorphic flare */}
      <div style={{position: 'absolute', left: -200, top: 960, width: 1480, height: 6, background: 'linear-gradient(90deg, transparent, #7ad7ff 30%, #fff 50%, #7ad7ff 70%, transparent)', opacity: flare, filter: 'blur(1px)', mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', left: -200, top: 930, width: 1480, height: 66, background: 'linear-gradient(90deg, transparent, rgba(122,215,255,0.35) 40%, rgba(255,255,255,0.5) 50%, rgba(122,215,255,0.35) 60%, transparent)', opacity: flare, filter: 'blur(14px)', mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', left: 500, top: 900, width: 180, height: 180, borderRadius: 90, background: 'radial-gradient(circle, rgba(255,255,255,0.9), rgba(122,215,255,0.2) 40%, transparent 70%)', opacity: flare, mixBlendMode: 'screen'}} />
      {cap}
    </AbsoluteFill>
  );
};
