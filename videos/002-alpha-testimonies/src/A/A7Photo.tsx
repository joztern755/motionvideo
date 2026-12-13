import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, handheld, lerp, prog} from '../lib/anim';
import {NAVY_BG, THREAD_COLORS} from './threads';

// Signature move: iris opens from the "4" onto the real group photo; threads trace its edge; handheld float.
export const A7Photo: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const iris = prog(f, 0, 14, ease.expoOut);
  const hh = handheld(f, 1.2, 4);
  const push = lerp(1, 1.05, prog(f, 0, s.dur, ease.inOut));
  const flip = prog(f, s.dur - 9, s.dur, ease.expoIn);
  const cardW = 640;
  const cardH = Math.round((cardW * 1080) / 608);
  const left = (1080 - cardW) / 2;
  const top = 300;
  const per = 2 * (cardW + cardH);
  const trace = prog(f, 4, 40, ease.inOut);
  const label = prog(f, 16, 30, ease.expoOut);
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden', clipPath: `circle(${iris * 1500}px at 655px 800px)`}}>
      <AbsoluteFill style={{perspective: 1800}}>
        <AbsoluteFill
          style={{
            transform: `translate(${hh.x}px, ${hh.y}px) rotate(${hh.r}deg) scale(${push}) rotateY(${flip * 90}deg)`,
            transformOrigin: '50% 48%',
          }}
        >
          <div style={{position: 'absolute', left, top, width: cardW, height: cardH, borderRadius: 30, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 80px rgba(247,200,115,0.25)'}}>
            <Img src={staticFile('alpha-group-photo.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.08) brightness(1.03)'}} />
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,11,26,0) 60%, rgba(8,11,26,0.55) 100%)'}} />
            {/* light sweep across the print */}
            <div
              style={{
                position: 'absolute',
                top: -200,
                left: lerp(-500, 900, prog(f, 10, 50, ease.inOut)),
                width: 220,
                height: cardH + 400,
                transform: 'rotate(18deg)',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
              }}
            />
          </div>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <defs>
              <linearGradient id="a7g" x1="0" x2="1" y1="0" y2="1">
                {THREAD_COLORS.map((c, i) => (
                  <stop key={i} offset={i / 6} stopColor={c} />
                ))}
              </linearGradient>
              <filter id="a7b">
                <feGaussianBlur stdDeviation={6} />
              </filter>
            </defs>
            {[0, 1].map((k) => (
              <rect
                key={k}
                x={left - 14}
                y={top - 14}
                width={cardW + 28}
                height={cardH + 28}
                rx={40}
                fill="none"
                stroke="url(#a7g)"
                strokeWidth={k === 0 ? 10 : 3}
                filter={k === 0 ? 'url(#a7b)' : undefined}
                strokeDasharray={`${per * trace} ${per}`}
                strokeDashoffset={-f * 6}
                opacity={k === 0 ? 0.7 : 1}
              />
            ))}
          </svg>
          <div
            style={{
              position: 'absolute',
              left: 0,
              width: 1080,
              top: top + cardH - 96,
              textAlign: 'center',
              transform: `translateY(${(1 - label) * 30}px)`,
              opacity: label,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '14px 30px',
                borderRadius: 40,
                background: 'rgba(8,11,26,0.72)',
                border: '1px solid rgba(255,255,255,0.25)',
                fontFamily: 'Inter Tight',
                fontWeight: 600,
                fontSize: 30,
                letterSpacing: '0.24em',
                color: '#fff',
              }}
            >
              TABLE 14 · ALPHA 2026
            </span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
