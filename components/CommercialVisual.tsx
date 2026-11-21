'use client';
import {useLocale} from './LocaleProvider';
export function GrowthVisual({kind='online-sales',className=''}:{kind?:string;className?:string}){
 const {t}=useLocale();const offline=kind==='offline-sales',expansion=kind==='business-development-consultancy';
 const steps=expansion?['Strategy','Partnerships','New markets']:offline?['Conversations','Opportunities','Sales']:['Reach','Engage','Convert'];
 return <div className={`growth-visual growth-${expansion?'expansion':offline?'pipeline':'conversion'} ${className}`}>
 <div className="growth-heading"><span>{t(expansion?'Business Development':offline?'Offline Sales':'Online Sales')}</span><span aria-hidden="true">↗</span></div>
 <strong className="growth-title">{t(expansion?'Build your next opportunity.':offline?'Turn conversations into customers.':'A clearer path to your next sale.')}</strong>
 <svg viewBox="0 0 640 300" aria-hidden="true">
 {expansion?<>
 <g fill="none" stroke="#B4A5A0"><circle cx="320" cy="150" r="125"/><ellipse cx="320" cy="150" rx="70" ry="125"/><path d="M195 150h250M214 85h212M214 215h212"/></g>
 <g fill="none" stroke="#B4A5A0" strokeWidth="3"><path d="M320 150Q220 20 108 72M320 150Q450 15 538 72M320 150Q450 280 548 240M320 150Q210 280 104 236"/></g>
 {[[108,72],[538,72],[548,240],[104,236]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="25" fill="#D4C8C1"/><circle cx={x} cy={y} r="7" fill="#632735"/></g>)}
 <circle cx="320" cy="150" r="46" fill="#171313"/><path d="M301 163l18-18 12 7 15-24m-14 0h14v14" fill="none" stroke="#632735" strokeWidth="4"/>
 </>:offline?<>
 <path d="M40 248H600" stroke="#D4C8C1"/>
 {[{x:45,y:172,width:156,height:76},{x:242,y:112,width:156,height:136},{x:439,y:48,width:156,height:200}].map((r,i)=><g key={i}><rect {...r} rx="8" fill={['#D4C8C1','#B4A5A0','#171313'][i]}/><circle cx={r.x+28} cy={r.y+28} r="12" fill="#fff"/><path d={`M${r.x+23} ${r.y+28}l4 4 7-8`} fill="none" stroke="#171313" strokeWidth="2"/><path d={`M${r.x+51} ${r.y+24}h72m-72 12h46`} stroke="white" opacity=".65" strokeWidth="4"/></g>)}
 <path d="M110 130Q300 45 530 20" stroke="#655956" strokeWidth="3" strokeDasharray="5 7" fill="none"/>
 </>:<>
 <g stroke="#D4C8C1"><path d="M30 65H610M30 130H610M30 195H610M30 260H610"/></g>
 <path d="M38 242C110 240 130 191 205 198S305 143 370 148S470 78 595 38V260H38Z" fill="#F0E9E2"/>
 <path d="M38 242C110 240 130 191 205 198S305 143 370 148S470 78 595 38" fill="none" stroke="#655956" strokeWidth="5"/>
 {[[83,232],[300,171],[563,48]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="13" fill="#F0E9E2" stroke="#655956" strokeWidth="3"/><circle cx={x} cy={y} r="4" fill="#655956"/></g>)}
 <rect x="52" y="32" width="170" height="80" rx="9" fill="#171313"/><path d="M71 88l20-18 18 7 25-22 20 8 37-19" fill="none" stroke="#632735" strokeWidth="3"/>
 </>}
 </svg><div className="growth-stages">{steps.map(s=><span key={s}>{t(s)}</span>)}</div><small>{t('Illustrative service journey')}</small></div>;
}
