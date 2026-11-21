'use client';
import {useLocale} from './LocaleProvider';

export function GrowthVisual({kind='online-sales',className='',compact=false}:{kind?:string;className?:string;compact?:boolean}){
  const {t}=useLocale();
  const offline=kind==='offline-sales';
  const title=offline?'Offline Sales':kind==='business-development-consultancy'?'Business Development':'Online Sales';
  return <div className={`growth-visual ${compact?'growth-compact':''} ${className}`}>
    <div className="growth-heading"><span>{t(compact?'A CLEAR WAY FORWARD':title)}</span><span className="growth-symbol" aria-hidden="true">↗</span></div>
    <strong className="growth-title">{t(compact?'One partner to move your business forward.':'From planning to delivery.')}</strong>
    <svg viewBox="0 0 600 230" role="img" aria-label={t('From planning to delivery.')}>
      <g stroke="currentColor" opacity=".13"><path d="M25 45H575M25 100H575M25 155H575M25 210H575"/></g>
      {[45,65,58,90,110,104,138,160,185,210].map((h,i)=><rect key={i} x={36+i*54} y={220-h*.8} width="27" height={h*.8} rx="4" fill="currentColor" opacity={.12+i*.035}/>)}
      <path d={offline?'M40 187L94 178L148 178L202 145L256 145L310 120L364 120L418 80L472 80L544 36':'M40 191C85 191 88 171 140 177S210 140 260 145S330 104 370 111S465 55 544 31'} fill="none" stroke="#e9bc83" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="544" cy={offline?36:31} r="9" fill="#e9bc83"/><circle cx="544" cy={offline?36:31} r="18" fill="#e9bc83" opacity=".15"/>
    </svg>
    <div className="growth-stages">{['Understand','Deliver','Review'].map(s=><span key={s}>{t(s)}</span>)}</div>
    <small>{t('STRATEGY IS THE START.')} {t('Execution makes the difference.')}</small>
  </div>;
}
