import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {bigStyle, Chrome, fitSize, GREY, INK, mono, Paper, RED, useF} from './kit';

type Card = {lines: {t: string; at: number}[]; color?: string; enter: 'rise' | 'zoom' | 'left' | 'drop' | 'stretch' | 'stamp' | 'stack'};

// Leonard: one word at a time, each fitted edge to edge, each with its own entrance; FAITH lands in red.
export const B3Leonard: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const cards: Card[] = [
    {lines: [{t: 'ALPHA', at: st(0)}], enter: 'rise'},
    {lines: [{t: 'REALLY', at: st(1)}], enter: 'zoom'},
    {lines: [{t: 'TAUGHT', at: st(2)}, {t: 'ME', at: st(3)}], enter: 'left'},
    {lines: [{t: 'HOW', at: st(4)}, {t: 'TO', at: st(5)}], enter: 'drop'},
    {lines: [{t: 'COMMUNICATE', at: st(6)}], enter: 'stretch'},
    {lines: [{t: 'FAITH', at: st(7)}], enter: 'stamp', color: RED},
    {lines: [{t: 'MUCH', at: st(8)}, {t: 'BETTER.”', at: st(9)}], enter: 'stack'},
  ];
  let ci = 0;
  cards.forEach((c, i) => {
    if (f >= c.lines[0].at - 1) ci = i;
  });
  const card = cards[ci];
  const k = f - (card.lines[0].at - 1);
  const p = prog(k, 0, 7, ease.expoOut);
  const MAXW = 870;
  // whip out (last 6 frames) handled by the parent; slight constant drift for life
  const drift = Math.sin(f / 20) * 4;

  const renderLine = (l: {t: string; at: number}, li: number, n: number) => {
    const size = n === 1 ? fitSize(l.t, MAXW, 420) : Math.min(fitSize(cards[ci].lines[0].t, MAXW, 330), fitSize(cards[ci].lines[1].t, MAXW, 330));
    const lp = prog(f, l.at - 1, l.at + 6, ease.expoOut);
    let tr = '';
    let op = f >= l.at - 1 ? 1 : 0;
    let filter = 'none';
    switch (card.enter) {
      case 'rise':
        tr = `translateY(${(1 - lp) * 60}%)`;
        break;
      case 'zoom':
        tr = `scale(${lerp(1.5, 1, lp)})`;
        filter = `blur(${(1 - lp) * 14}px)`;
        op *= lp;
        break;
      case 'left':
        tr = `translateX(${(1 - lp) * -900}px)`;
        break;
      case 'drop':
        tr = `translateY(${(1 - lp) * -700}px)`;
        break;
      case 'stretch':
        tr = `scaleX(${lerp(0.2, 1, lp)}) scaleY(${lerp(1.6, 1, lp)})`;
        break;
      case 'stamp':
        tr = `scale(${lerp(0.55, 1, prog(f, l.at - 1, l.at + 4, ease.backOut))})`;
        break;
      case 'stack':
        tr = `translateY(${(1 - lp) * (li === 0 ? -120 : 120)}%)`;
        break;
    }
    return (
      <div key={li} style={{overflow: card.enter === 'rise' || card.enter === 'stack' ? 'hidden' : 'visible', height: size * 0.9}}>
        <div style={{...bigStyle(size, card.color ?? INK), transform: tr, transformOrigin: card.enter === 'stretch' ? '0% 50%' : '50% 50%', opacity: op, filter}}>{l.t}</div>
      </div>
    );
  };

  const flash = card.enter === 'stamp' ? Math.max(0, 1 - k / 5) : 0;
  const capWords = ['ALPHA', 'REALLY', 'TAUGHT', 'ME', 'HOW', 'TO', 'COMMUNICATE', 'FAITH', 'MUCH', 'BETTER.”'];

  return (
    <Paper>
      <Chrome gf={s.from + f} idx="LEONARD — 02 / 05" />
      <AbsoluteFill style={{background: RED, opacity: flash * 0.18}} />
      <AbsoluteFill style={{transform: `translateY(${drift}px) scale(${1 + k * 0.0015})`}}>
        <div style={{position: 'absolute', left: 80, top: 500, width: MAXW, height: 700, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          {card.lines.map((l, li) => renderLine(l, li, card.lines.length))}
        </div>
      </AbsoluteFill>
      {/* word counter + running caption */}
      <div style={{position: 'absolute', left: 80, top: 440, ...mono(24, GREY), opacity: p > 0 ? 1 : 0}}>
        {String(Math.min(10, w.filter((x) => f >= x.start).length)).padStart(2, '0')} / 10
      </div>
      <div style={{position: 'absolute', left: 80, top: 1290, width: 870, ...mono(30, GREY), whiteSpace: 'normal', lineHeight: 1.45}}>
        {capWords.map((cw, i) => (
          <span key={i} style={{color: f >= w[i].start ? (i === 7 ? RED : INK) : 'rgba(12,12,12,0.22)'}}>
            {i === 0 ? '“' : ''}
            {cw}{' '}
          </span>
        ))}
      </div>
    </Paper>
  );
};
