import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {BG, Bokeh, Caption, Prism, sans, specText, Sweep} from './prism';

// Daniel 1: rack focus from the prism to his words; "real life." converges out of an RGB split into a spectrum fill.
export const C2Daniel: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const w = useWords(s);
  const inP = prog(f, 0, 9, ease.out);
  const outP = prog(f, s.dur - 8, s.dur, ease.expoIn);
  const rack = prog(f, 6, 26, ease.inOut);
  const shot2 = f >= 50;
  const lat = prog(f, 50, s.dur, ease.inOut);
  const real = w[4].start;
  const life = w[5].start;
  const conv = (at: number) => prog(f, at - 1, at + 8, ease.expoOut);
  const Word: React.FC<{t: string; at: number; top: number}> = ({t, at, top}) => {
    const p = conv(at);
    if (f < at - 1) return null;
    return (
      <div style={{position: 'absolute', left: 80, top}}>
        {['#ff3b5c', '#4cd964', '#2ec5ff'].map((c, i) => (
          <div key={c} style={{position: 'absolute', left: (i - 1) * (1 - p) * 50, top: (i - 1) * (1 - p) * -14, ...sans(230, 800, c), mixBlendMode: 'screen', opacity: 1 - p}}>
            {t}
          </div>
        ))}
        <div style={{...sans(230, 800), ...specText(100), opacity: p, transform: `scale(${lerp(1.06, 1, p)})`, transformOrigin: '0 50%'}}>{t}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden', opacity: inP, filter: `blur(${(1 - inP) * 20 + outP * 26}px)`, transform: `scale(${1 + outP * 0.06})`}}>
      <Bokeh n={14} seed={5} blur={26} opacity={0.4} drift={shot2 ? 2 : 1} />
      <Prism id="c2" cx={shot2 ? lerp(900, 640, lat) : 820} cy={shot2 ? 420 : lerp(560, 500, f / 50)} size={shot2 ? 260 : 170} ry={0.9 + f * 0.015} rx={0.2} beam={1} spectrum={0.7} fanLen={700} blur={shot2 ? 14 : rack * 9} beamFromX={-400} />
      <div style={{position: 'absolute', left: 80, top: 760, filter: `blur(${(1 - rack) * 6}px)`}}>
        <div style={{display: 'flex', gap: 22, flexWrap: 'wrap', width: 900}}>
          {['“Alpha', 'has', 'shown', 'me'].map((t, i) => (
            <Sweep key={i} p={prog(f, w[i].start - 1, w[i].start + 9, ease.out)}>
              <div style={sans(84, 600)}>{t}</div>
            </Sweep>
          ))}
        </div>
      </div>
      <Word t="real" at={real} top={880} />
      <Word t="life.”" at={life} top={1110} />
      <Caption text="Daniel — 01 / 05" />
    </AbsoluteFill>
  );
};
