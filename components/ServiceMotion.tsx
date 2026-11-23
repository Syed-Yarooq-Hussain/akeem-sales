'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, MessageSquare, Target, Handshake, Headphones } from 'lucide-react';
import { useLocale } from './LocaleProvider';

const stages = ['Understand', 'Scope', 'Deliver', 'Review'];
const icons = [MessageSquare, Target, Handshake, Headphones];
const motionLabels: Record<string, string> = { en: 'Animation', de: 'Animation', fr: 'Animation', es: 'Animación', it: 'Animazione', tr: 'Animasyon', pl: 'Animacja', ro: 'Animație', sq: 'Animacion', el: 'Κίνηση', uk: 'Анімація', bg: 'Анимация' };

/** A service process, never a claim of measured performance. */
export function ServiceMotion() {
  const { t, lang } = useLocale();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive(value => (value + 1) % stages.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [paused]);
  return <div className="service-motion" data-paused={paused}>
    <div className="motion-top"><span>{t('FROM PLANNING TO DELIVERY')}</span><button type="button" onClick={() => setPaused(value => !value)} aria-label={motionLabels[lang] || motionLabels.en} aria-pressed={!paused}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button></div>
    <div className="motion-art" aria-hidden="true" data-stage={active}>
      <svg viewBox="0 0 520 180" fill="none">
        <path className="motion-track" d="M32 132H112Q144 132 144 100V80Q144 48 176 48H272Q304 48 304 80V100Q304 132 336 132H488"/>
        <path className="motion-trace" d="M32 132H112Q144 132 144 100V80Q144 48 176 48H272Q304 48 304 80V100Q304 132 336 132H488"/>
        {[[32,132],[176,48],[336,132],[488,132]].map(([x,y],index)=><g key={index} className={index===active?'motion-node active':'motion-node'}><circle cx={x} cy={y} r="16"/><circle cx={x} cy={y} r="5"/></g>)}
      </svg>
    </div>
    <div className="motion-stages">{stages.map((stage, index) => {
      const Icon = icons[index];
      return <button type="button" key={stage} className={active === index ? 'is-active' : ''} aria-pressed={active === index} onClick={() => { setActive(index); setPaused(true); }}><Icon size={22}/><span>{t(stage)}</span><i aria-hidden="true"/></button>;
    })}</div>
    <div className="motion-caption"><span>{t('STRATEGY IS THE START.')}</span><strong>{t('Execution makes the difference.')}</strong></div>
  </div>;
}
