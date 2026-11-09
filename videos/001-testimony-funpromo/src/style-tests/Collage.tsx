import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, CHAT, SANS, SERIF, EMOJI, SAFE, b, Grain, useSpring} from '../shared';

// STYLE 3 — Editorial Collage: real Kingdomcity photos as taped prints, torn-paper bubbles,
// stop-motion (on 3s) slams, red marker circle that draws itself.
const STEP = 3; // stop-motion: animate on 3s
const useStepFrame = () => Math.floor(useCurrentFrame() / STEP) * STEP;

const torn = 'polygon(0% 6%, 4% 0%, 12% 4%, 20% 0%, 31% 5%, 42% 1%, 55% 4%, 66% 0%, 78% 5%, 88% 1%, 96% 4%, 100% 0%, 99% 92%, 95% 100%, 84% 96%, 72% 100%, 60% 95%, 48% 100%, 36% 96%, 24% 100%, 13% 95%, 4% 100%, 0% 94%)';

const Tape: React.FC<{style: React.CSSProperties}> = ({style}) => (
  <div style={{position: 'absolute', width: 170, height: 52, background: 'rgba(228,199,126,.75)', boxShadow: '0 2px 4px rgba(0,0,0,.08)', ...style}} />
);

const Print: React.FC<{src: string; x: number; y: number; w: number; rot: number; start: number}> = ({src, x, y, w, rot, start}) => {
  const f = useStepFrame();
  const t = f - start;
  const on = t >= 0;
  const scale = !on ? 0 : t < 3 ? 1.25 : t < 6 ? 0.96 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: 18, paddingBottom: 60, background: '#fff', boxShadow: '0 18px 40px rgba(34,32,27,.25)', transform: `rotate(${rot + (t < 6 ? 3 : 0)}deg) scale(${scale})`}}>
      <Img src={staticFile(src)} style={{width: '100%', display: 'block', filter: 'sepia(.25) contrast(1.05)'}} />
      <Tape style={{top: -24, left: w / 2 - 85, transform: 'rotate(-4deg)'}} />
    </div>
  );
};

const Strip: React.FC<{start: number; text: string; rot: number; bg?: string; fg?: string; maxW?: number; children?: React.ReactNode}> = ({start, text, rot, bg = '#fff', fg = C.ink, maxW = 780, children}) => {
  const f = useStepFrame();
  const t = f - start;
  if (t < 0) return <div style={{height: 0}} />;
  const scale = t < 3 ? 1.3 : t < 6 ? 0.97 : 1;
  return (
    <div style={{position: 'relative', alignSelf: 'flex-start', maxWidth: maxW, transform: `rotate(${rot}deg) scale(${scale})`, transformOrigin: 'left center', filter: 'drop-shadow(0 8px 10px rgba(34,32,27,.18))'}}>
      <div style={{background: bg, color: fg, clipPath: torn, padding: '34px 44px', fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 700, fontSize: 48, lineHeight: 1.18}}>{text}</div>
      {children}
    </div>
  );
};

export const Collage: React.FC = () => {
  const frame = useCurrentFrame();
  const f = useStepFrame();
  const circle = Math.min(1, Math.max(0, (f - b(3)) / 15));
  const words = CHAT.quote.split(' ');
  return (
    <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
      <Print src="Alpha-Group-4.jpg" x={470} y={150} w={520} rot={6} start={0} />
      <Print src="Alpha-Group-1.jpg" x={-60} y={1330} w={460} rot={-8} start={b(4) - 6} />
      {/* gold paper scrap */}
      <div style={{position: 'absolute', left: 640, top: 1450, width: 420, height: 300, background: C.gold, clipPath: torn, transform: `rotate(9deg) translateY(${f < 10 ? 400 : 0}px)`}} />

      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 220, width: SAFE.right - SAFE.left, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{alignSelf: 'flex-start', background: C.ink, color: C.cream, fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 800, fontSize: 32, padding: '12px 26px', transform: 'rotate(-3deg)', letterSpacing: 1}}>{CHAT.group}</div>
        <Strip start={3} text={CHAT.a} rot={-2} />
        <Strip start={b(1)} text={CHAT.bLine} rot={1.5} bg={C.ink} fg={C.cream} />
        <Strip start={b(2)} text={CHAT.c} rot={-1} maxW={720}>
          {/* red marker circle draws around the line */}
          <svg width="780" height="260" viewBox="0 0 780 260" style={{position: 'absolute', left: -30, top: -40, overflow: 'visible'}}>
            <path d="M40 140 C 30 40, 700 10, 740 110 C 770 200, 120 250, 60 170 C 40 140, 90 90, 160 80" fill="none" stroke={C.red} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circle} />
          </svg>
        </Strip>
      </div>

      {/* quote: cut-out word labels */}
      <div style={{position: 'absolute', left: SAFE.left, top: 1030, width: 880, display: 'flex', flexWrap: 'wrap', gap: 12}}>
        {words.map((w, i) => {
          const show = f >= b(4) + i * 3;
          return (
            <span key={i} style={{fontFamily: SERIF, fontSize: 92, lineHeight: 1, padding: '6px 16px', background: i % 3 === 1 ? C.ink : C.cream, color: i % 3 === 1 ? C.cream : C.ink, transform: `rotate(${((i * 37) % 7) - 3}deg)`, opacity: show ? 1 : 0, boxShadow: '0 6px 10px rgba(34,32,27,.15)'}}>{w}</span>
          );
        })}
        <div style={{width: '100%', marginTop: 14, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', color: C.ink, opacity: f > b(4) + 21 ? 1 : 0}}>{CHAT.credit}</div>
      </div>
      <Grain opacity={0.18} seed={Math.floor(frame / STEP) % 4} />
    </AbsoluteFill>
  );
};
