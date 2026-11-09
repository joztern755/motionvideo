import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, CHAT, SANS, SERIF, EMOJI, SAFE, b, useSpring} from '../shared';

// STYLE 1 — Flat Graphic: bold brand shapes, no gradients, Scale Pop springs, Beat-locked.
const Bubble: React.FC<{start: number; text: string; bg: string; fg: string; maxW?: number; rot?: number}> = ({start, text, bg, fg, maxW = 760, rot = 0}) => {
  const s = useSpring(start, {damping: 11, stiffness: 220});
  const scale = 1.2 - 0.2 * s;
  return (
    <div
      style={{
        alignSelf: 'flex-start',
        maxWidth: maxW,
        background: bg,
        color: fg,
        padding: '30px 40px',
        borderRadius: '44px 44px 44px 10px',
        fontFamily: `${SANS}, ${EMOJI}`,
        fontWeight: 700,
        fontSize: 50,
        lineHeight: 1.18,
        opacity: s > 0.01 ? 1 : 0,
        transform: `scale(${s > 0.01 ? scale : 0.6}) rotate(${rot}deg)`,
        transformOrigin: 'left bottom',
      }}
    >
      {text}
    </div>
  );
};

export const Flat: React.FC = () => {
  const frame = useCurrentFrame();
  const circle = useSpring(0, {damping: 20, stiffness: 90});
  const pill = useSpring(4, {damping: 18, stiffness: 120});
  const table = useSpring(8, {damping: 16, stiffness: 110});
  const react = useSpring(b(3), {damping: 8, stiffness: 260});
  const quoteWords = CHAT.quote.split(' ');
  return (
    <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
      {/* big gold sun */}
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: 900, background: C.gold, right: -420 + (1 - circle) * -500, top: -360, transform: `rotate(${frame * 0.2}deg)`}} />
      {/* red pill */}
      <div style={{position: 'absolute', width: 520, height: 150, borderRadius: 150, background: C.red, left: -200 - (1 - pill) * 600, top: 1420, transform: 'rotate(-12deg)'}} />
      {/* flat lunch table: ink band + plates */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -40 - (1 - table) * 500, height: 380, background: C.ink}}>
        {[90, 330, 570, 810].map((x, i) => (
          <div key={i} style={{position: 'absolute', left: x, top: 70 + (i % 2) * 40, width: 170, height: 170, borderRadius: 170, background: C.cream, transform: `scale(${Math.min(1, Math.max(0, table * 1.4 - i * 0.12))})`}}>
            <div style={{position: 'absolute', inset: 40, borderRadius: 100, background: i === 2 ? C.red : C.goldSoft}} />
          </div>
        ))}
      </div>

      {/* chat column */}
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, width: SAFE.right - SAFE.left, display: 'flex', flexDirection: 'column', gap: 26}}>
        <div style={{alignSelf: 'flex-start', background: C.ink, color: C.cream, fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 800, fontSize: 34, padding: '14px 28px', borderRadius: 40, letterSpacing: 1}}>{CHAT.group}</div>
        <Bubble start={6} text={CHAT.a} bg={C.paper} fg={C.ink} />
        <Bubble start={b(1)} text={CHAT.bLine} bg={C.ink} fg={C.cream} rot={-1.5} />
        <div style={{position: 'relative', alignSelf: 'flex-start'}}>
          <Bubble start={b(2)} text={CHAT.c} bg={C.ink} fg={C.cream} maxW={720} />
          <div style={{position: 'absolute', right: -34, bottom: -34, width: 96, height: 96, borderRadius: 96, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontFamily: EMOJI, transform: `scale(${react})`}}>🙌</div>
        </div>
      </div>

      {/* pull quote — words scale-pop on the beat */}
      <div style={{position: 'absolute', left: SAFE.left, top: 1020, width: 860, display: 'flex', flexWrap: 'wrap', columnGap: 22}}>
        {quoteWords.map((w, i) => (
          <QuoteWord key={i} w={w} start={b(4) + i * 3} />
        ))}
        <div style={{width: '100%', marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 4, textTransform: 'uppercase', color: C.gold, opacity: frame > b(4) + 18 ? 1 : 0}}>{CHAT.credit}</div>
      </div>
    </AbsoluteFill>
  );
};

const QuoteWord: React.FC<{w: string; start: number}> = ({w, start}) => {
  const s = useSpring(start, {damping: 10, stiffness: 240});
  return (
    <span style={{fontFamily: SERIF, fontSize: 104, lineHeight: 1.0, color: C.ink, display: 'inline-block', opacity: s > 0.01 ? 1 : 0, transform: `scale(${1.2 - 0.2 * s})`}}>
      {w}
    </span>
  );
};
