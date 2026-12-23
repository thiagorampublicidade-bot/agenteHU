import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, continueRender, delayRender, staticFile } from 'remotion';
import CENAS from './dados/cenas.json';
import AUDIO from './gerado/audio.json';
import { FPS, Grao } from './lib/base';
import { CENA } from './atos';

// fontes oficiais carregadas antes do primeiro quadro
const h = delayRender('fontes');
Promise.all([new FontFace('Archivo', `url(${staticFile('fonts/Archivo-Variable.woff2')})`, { weight: '100 900', stretch: '62% 125%' }),
  new FontFace('Geist', `url(${staticFile('fonts/Geist-Variable.woff2')})`, { weight: '100 900' })].map((f) => f.load().then((x) => document.fonts.add(x))))
  .then(() => continueRender(h));

export const TEMPOS = (() => { let t = 0; return (CENAS as any[]).map((c) => { const ini = t; t += c.dur; return { ...c, ini, f0: Math.round(ini * FPS), nf: Math.round((ini + c.dur) * FPS) - Math.round(ini * FPS) }; }); })();
const TOTAL = TEMPOS.reduce((a, c) => a + c.nf, 0);

export const Filme: React.FC<{ so?: string[] }> = ({ so }) => <AbsoluteFill style={{ background: '#0A0A0B' }}>
  {TEMPOS.filter((c) => !so || so.includes(c.id)).map((c) => { const C = CENA[c.id]; if (!C) throw new Error('cena ' + c.id);
    return <Sequence key={c.id} from={c.f0} durationInFrames={c.nf} name={`${c.id} · ato ${c.ato}`}><C d={c.dur} /></Sequence>; })}
  <Grao op={.32} />
  {(AUDIO as any).v15 ? <Audio src={staticFile('audio/v15/echo-replay-v15-master-redes.wav')} />  /* V15: mix completo, já com o grito real */
    : (AUDIO as any).trilha && <Audio src={staticFile('audio/trilha-provisoria.wav')} />}
</AbsoluteFill>;

export const Root: React.FC = () => <>
  <Composition id="EchoReplay" component={Filme} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((a) => { const cs = TEMPOS.filter((c) => c.ato === a); const f0 = cs[0].f0; const nf = cs.reduce((s, c) => s + c.nf, 0);
    const Ato: React.FC = () => <Sequence from={-f0}><Filme /></Sequence>;
    return <Composition key={a} id={`Ato${a}`} component={Ato} durationInFrames={nf} fps={FPS} width={1920} height={1080} />; })}
</>;
