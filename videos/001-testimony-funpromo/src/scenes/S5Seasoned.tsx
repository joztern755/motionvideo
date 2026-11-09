import React from 'react';
import {C, SAFE, b} from '../shared';
import {PaperBG, Sphere, ClayBubble, Print, CutWords, Credit, PaperWipe, Camera, Scrap} from '../kit';

// S5 · 19.5–23.9s · Bonus (Speaker 1): even for seasoned Christians
export const S5_DUR = b(34) - b(28);
export const S5Seasoned: React.FC = () => (
  <PaperBG>
    <Camera dur={S5_DUR} push={0.05}>
      <Scrap x={-80} y={240} w={760} h={560} rot={-6} color={C.gold} start={0} />
      <Print src="Alpha-Group-lounge.jpg" x={150} y={300} w={700} rot={4} start={0} crop={430} />
      <Sphere x={860} y={1560} r={140} tone="gold" delay={6} />
      <div style={{position: 'absolute', left: SAFE.left, top: 900, width: SAFE.right - SAFE.left, display: 'flex', flexDirection: 'column'}}>
        <ClayBubble start={b(1)} text="even as a seasoned Christian 🙌" dark maxW={860} />
      </div>
      <div style={{position: 'absolute', left: SAFE.left, top: 1130, width: 880}}>
        <CutWords text="it shows a different facet of God." start={b(2) + 6} />
        <Credit start={b(4)} text="— someone in our Alpha group" />
      </div>
    </Camera>
    <PaperWipe at={S5_DUR - 9} color={C.red} />
  </PaperBG>
);
