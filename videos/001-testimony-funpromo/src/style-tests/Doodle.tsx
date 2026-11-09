import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, CHAT, SANS, SERIF, EMOJI, SAFE, b, ease, Grain, MaskLine} from '../shared';

// STYLE 4 — Ink Doodle (Line Draw): cream hand-drawn lines draw themselves on ink,
// outlined bubbles mask-reveal, red underline draws under the quote.
const Draw: React.FC<{d: string; start: number; dur?: number; color?: string; w?: number}> = ({d, start, dur = 20, color = C.cream, w = 7}) => {
  const frame = useCurrentFrame();
  const p = ease(frame, start, dur);
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
};

const Bubble: React.FC<{start: number; text: string; maxW?: number; filled?: boolean}> = ({start, text, maxW = 760, filled}) => {
  const frame = useCurrentFrame();
  const clip = ease(frame, start, 16, 100, 0);
  return (
    <div
      style={{
        alignSelf: 'flex-start', maxWidth: maxW, padding: '30px 42px', borderRadius: '46px 46px 46px 8px',
        border: `5px solid ${C.cream}`, background: filled ? C.cream : 'transparent', color: filled ? C.ink : C.cream,
        fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 600, fontSize: 48, lineHeight: 1.2,
        clipPath: `inset(${clip}% 0 0 0)`,
      }}
    >
      {text}
    </div>
  );
};

export const Doodle: React.FC = () => {
  const frame = useCurrentFrame();
  const react = ease(frame, b(3), 10);
  return (
    <AbsoluteFill style={{background: C.ink, overflow: 'hidden'}}>
      {/* doodles */}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        {/* coffee cup + steam, top right */}
        <g transform={`translate(760 120) rotate(${Math.sin(frame / 20) * 2})`}>
          <Draw d="M10 90 L30 230 Q35 250 60 250 L150 250 Q175 250 180 230 L200 90 Z" start={0} />
          <Draw d="M200 120 Q260 120 255 170 Q250 210 190 205" start={6} />
          <Draw d="M70 70 Q50 40 75 15 Q95 -10 75 -35" start={10} color={C.goldSoft} w={6} />
          <Draw d="M130 70 Q110 40 135 15 Q155 -10 135 -35" start={14} color={C.goldSoft} w={6} />
        </g>
        {/* question mark, left */}
        <g transform="translate(60 1440) rotate(-12)">
          <Draw d="M20 60 Q20 0 80 0 Q140 0 140 55 Q140 95 95 115 Q80 125 80 160" start={b(1)} dur={22} color={C.gold} w={9} />
          <Draw d="M80 205 L80 207" start={b(1) + 20} dur={4} color={C.gold} w={18} />
        </g>
        {/* heart */}
        <g transform="translate(820 1420) rotate(10)">
          <Draw d="M90 160 C 10 100, 0 40, 45 20 C 75 8, 90 35, 90 50 C 90 35, 105 8, 135 20 C 180 40, 170 100, 90 160 Z" start={b(2) + 6} dur={22} color={C.red} w={8} />
        </g>
        {/* sparkles */}
        {[[120, 1640], [930, 1580], [520, 1720]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <Draw d="M0 -30 L0 30 M-30 0 L30 0" start={b(4) + i * 5} dur={10} color={C.goldSoft} w={6} />
          </g>
        ))}
      </svg>

      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, width: SAFE.right - SAFE.left - 40, display: 'flex', flexDirection: 'column', gap: 26}}>
        <MaskLine start={0} dur={14}>
          <div style={{fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 800, fontSize: 32, color: C.goldSoft, letterSpacing: 2}}>{CHAT.group}</div>
        </MaskLine>
        <Bubble start={6} text={CHAT.a} />
        <Bubble start={b(1)} text={CHAT.bLine} filled />
        <div style={{position: 'relative', alignSelf: 'flex-start'}}>
          <Bubble start={b(2)} text={CHAT.c} maxW={700} />
          <div style={{position: 'absolute', right: -30, bottom: -36, width: 92, height: 92, borderRadius: 92, border: `5px solid ${C.gold}`, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontFamily: EMOJI, transform: `scale(${react})`}}>🙌</div>
        </div>
      </div>

      <div style={{position: 'absolute', left: SAFE.left, top: 1060, width: 860}}>
        {['Alpha really answers', 'those questions.'].map((l, i) => (
          <MaskLine key={i} start={b(4) + i * 6} dur={18}>
            <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 104, lineHeight: 1.0, color: C.cream}}>{l}</div>
          </MaskLine>
        ))}
        <svg width="700" height="40" style={{display: 'block', marginTop: 4}}>
          <Draw d="M5 25 Q 180 5, 360 20 T 690 15" start={b(4) + 16} dur={14} color={C.red} w={8} />
        </svg>
        <MaskLine start={b(4) + 24}>
          <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', color: C.goldSoft}}>{CHAT.credit}</div>
        </MaskLine>
      </div>
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};
