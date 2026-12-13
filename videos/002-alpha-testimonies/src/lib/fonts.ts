import {continueRender, delayRender, staticFile} from 'remotion';

// Fonts are bundled locally (Chromium can't reach Google Fonts through the proxy).
const FACES: [string, string, FontFaceDescriptors][] = [
  ['Fraunces', 'fonts/Fraunces-normal.woff2', {weight: '300 900', style: 'normal'}],
  ['Fraunces', 'fonts/Fraunces-italic.woff2', {weight: '300 900', style: 'italic'}],
  ['Inter Tight', 'fonts/InterTight-normal.woff2', {weight: '300 900'}],
  ['Archivo', 'fonts/Archivo-normal.woff2', {weight: '100 900', stretch: '62% 125%'}],
  ['IBM Plex Mono', 'fonts/IBMPlexMono-normal.woff2', {weight: '400'}],
  ['Manrope', 'fonts/Manrope-normal.woff2', {weight: '300 800'}],
  ['DM Mono', 'fonts/DMMono-normal.woff2', {weight: '400'}],
  ['Bricolage Grotesque', 'fonts/BricolageGrotesque-normal.woff2', {weight: '200 800', stretch: '75% 100%'}],
  ['Newsreader', 'fonts/Newsreader-normal.woff2', {weight: '300 800', style: 'normal'}],
  ['Newsreader', 'fonts/Newsreader-italic.woff2', {weight: '300 800', style: 'italic'}],
];

let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('fonts');
  Promise.all(
    FACES.map(([fam, file, desc]) => {
      const ff = new FontFace(fam, `url(${staticFile(file)}) format('woff2')`, desc);
      return ff.load().then((f) => {
        (document.fonts as any).add(f);
      });
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error('font load failed', e);
      continueRender(handle);
    });
};
