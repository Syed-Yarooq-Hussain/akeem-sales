'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {useLocale} from './LocaleProvider';
import {BusinessServicePhoto} from './BusinessPhotography';
import {EditorialPhoto} from './ServicePhoto';
const serviceImages=['online-sales','offline-sales','marketing','support-photo-v3','consulting'];
function Scene({name,className='',eager=false}:{name:'city'|'workspace';className?:string;eager?:boolean}){return <picture className={className}><source media="(max-width:640px)" srcSet={`/images/${name}-640.webp`}/><img src={`/images/${name}-1920.webp`} srcSet={`/images/${name}-640.webp 640w, /images/${name}-1440.webp 1440w, /images/${name}-1920.webp 1920w`} sizes="(max-width:800px) 100vw, 60vw" width={1920} height={name==='city'?1280:2560} alt="" loading={eager?'eager':'lazy'} fetchPriority={eager?'high':undefined}/></picture>;}

export function FlagshipMotion({page}:{page:string}) {
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    let observer: IntersectionObserver | undefined;
    if (!media.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.animate([{clipPath:'inset(12% 0 0 0)',transform:'translateY(24px)',opacity:.4},{clipPath:'inset(0)',transform:'translateY(0)',opacity:1}],{duration:850,easing:'cubic-bezier(.2,.7,.2,1)'});
          observer?.unobserve(entry.target);
        }
      }), {threshold:.12});
      elements.forEach(el => observer!.observe(el));
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      document.querySelector('.m-header')?.classList.toggle('is-scrolled',window.scrollY > 30);
      const hero = document.querySelector<HTMLElement>('.f-hero');
      if(hero && !media.matches && window.innerWidth > 768 && window.scrollY < hero.offsetHeight)
        hero.style.setProperty('--travel',`${Math.min(window.scrollY*.16,100)}px`);
    };
    const scroll = () => {if(!frame)frame=requestAnimationFrame(update);};
    update();window.addEventListener('scroll',scroll,{passive:true});
    return () => {observer?.disconnect();window.removeEventListener('scroll',scroll);cancelAnimationFrame(frame);};
  }, [page]);
  return null;
}

export function FlagshipHero(){
  const {t,href}=useLocale();
  return <section className="f-hero">
    <div className="f-hero-content"><p className="f-eyebrow"><span translate="no">BLACK MERIDIAN GLOBAL</span><br/>{t('SALES & CONSULTING')}</p>
      <h1><span>{t('Beyond strategy.')}</span><span><em>{t('Into execution.')}</em></span></h1>
      <div className="f-hero-bottom"><p>{t('Sales. Marketing. Business development.')}<br/>{t('We plan the work. Then we put it into operation.')}</p><div className="m-actions"><Link className="m-button" href={href('contact')}>{t('Request a Consultation')}</Link><a className="m-text-link" href="#services">{t('Explore Our Services')}</a></div></div>
    </div>
    <div className="f-hero-photograph"><Scene name="city" eager className="f-hero-image"/><div className="f-image-caption"><span>BLACK MERIDIAN</span><strong>{t('Independent thinking.')}<br/>{t('Hands-on delivery.')}</strong></div></div>
    <div className="f-hero-foot"><span>{t('STRATEGY IS THE START.')} <strong>{t('Execution makes the difference.')}</strong></span><a href="#services" className="f-scroll">{t('Explore Our Services')}<span aria-hidden="true">↓</span></a></div>
  </section>;
}

export function FlagshipServices({full=false}:{full?:boolean}){
  const {t,href,contact,serviceCatalog}=useLocale();
  const [active,setActive]=useState(0);
  const s=serviceCatalog[active]; const Heading=full?'h1':'h2';
  return <section className="m-section f-services" id="services">
    <div className="f-section-head" data-reveal><p className="f-eyebrow">01 / {t('OUR CAPABILITIES')}</p><Heading>{t('Five disciplines.')}<br/><em>{t('One connected operation.')}</em></Heading><p>{t('From focused assignments to complete operations. Every engagement starts with a clear scope.')}</p></div>
    <div className="f-service-stage"><div className="f-service-index" aria-label={t('Our Services')}>
      {serviceCatalog.map((service,i)=><div className={`f-service-option ${active===i?'is-active':''}`} key={service.slug}><button aria-expanded={active===i} aria-controls={`service-panel-${i}`} onClick={()=>setActive(i)}><img className="f-service-thumb" src={`/images/${serviceImages[i]}-mobile-real-v2.webp`} width={96} height={76} alt="" loading="lazy"/><span className="f-service-name"><small>0{i+1}</small>{service.title}</span><span aria-hidden="true">{active===i?'−':'+'}</span></button><div id={`service-panel-${i}`} hidden={active!==i}><p>{service.summary}</p><Link href={href(`services/${service.slug}`)} className="m-text-link">{t('Explore this service')}</Link></div></div>)}
    </div><div className="f-service-context" key={s.slug}><BusinessServicePhoto slug={s.slug}/><div className="f-service-delivery"><p className="f-eyebrow">{t('WHAT WE PUT INTO PRACTICE')}</p><h3>{s.short}</h3><ul>{s.items.slice(0,3).map(([title])=><li key={title}>{title}</li>)}</ul><Link href={contact(s.slug)} className="m-text-link">{t('Discuss Your Requirements')}</Link></div></div></div>
    {full&&<div className="f-all-services">{serviceCatalog.map((service,i)=><article key={service.slug} data-reveal><span>0{i+1}</span><h2><Link href={href(`services/${service.slug}`)}>{service.title}</Link></h2><p>{service.intro}</p><ul>{service.items.map(([title])=><li key={title}>{title}</li>)}</ul><Link className="m-text-link" href={href(`services/${service.slug}`)}>{t('Explore this service')}</Link></article>)}</div>}
  </section>;
}

const challenges=[
  ['Too few enquiries.','Build a path to your next customer.','Research prospects, develop digital outreach and support the acquisition of new customers.',0],
  ['Not enough sales capacity.','Put additional sales activity into motion.','Deliver telephone prospecting, sales conversations, customer visits and field-based activity.',1],
  ['Marketing without continuity.','Connect the message, campaign and follow-up.','A connected marketing programme with creative production, campaign delivery and ongoing management.',2],
  ['Customer service under pressure.','Give every enquiry a clear next step.','Manage customer communication across the channels your business uses.',3],
  ['Leads without follow-through.','Keep opportunities moving.','Maintain customer records, organise leads and keep follow-up activity visible in your CRM.',3],
  ['A new market. No clear route.','Turn expansion into an actionable brief.','Research new markets and coordinate the commercial steps involved in entering them.',4],
] as const;

export function ChallengeSection(){
  const {t,href,serviceCatalog}=useLocale();const [active,setActive]=useState(0);const c=challenges[active];
  return <section className="m-section f-challenges"><div className="f-section-head" data-reveal><p className="f-eyebrow">02 / {t('THE WORK THAT MATTERS')}</p><h2>{t('Where is your business')}<br/><em>{t('losing momentum?')}</em></h2></div><div className="f-challenge-layout"><div className="f-challenge-buttons">{challenges.map(([title],i)=><button key={title} aria-pressed={active===i} aria-controls="challenge-answer" onClick={()=>setActive(i)}><span>0{i+1}</span>{t(title)}<span aria-hidden="true">{active===i?'−':'+'}</span></button>)}</div><div id="challenge-answer" className="f-challenge-answer" aria-live="polite"><div key={active}><div className="f-challenge-photo"><BusinessServicePhoto slug={serviceCatalog[c[3]].slug}/></div><p className="f-eyebrow">{t('FROM CHALLENGE TO DELIVERY')}</p><h3>{t(c[1])}</h3><div className="f-connection" aria-hidden="true"><i/><span/><i/></div><p>{t(c[2])}</p><Link className="m-text-link" href={href(`services/${serviceCatalog[c[3]].slug}`)}>{serviceCatalog[c[3]].title}</Link></div></div></div></section>;
}

export function ConnectedOperation(){
  const {t}=useLocale();const [active,setActive]=useState(0);
  const stages=[['Marketing','Plan and deliver campaigns with a defined audience, offer and follow-up process.'],['Online Sales','Handle sales conversations and follow-ups through social platforms and WhatsApp.'],['Customer Service','Support order administration, post-purchase communication and customer follow-up.']];
  return <section className="m-section f-perspective" id="perspective"><div className="f-perspective-copy" data-reveal><p className="f-eyebrow">{t('WHY BLACK MERIDIAN')}</p><h2>{t('The plan matters.')}<br/><em>{t('So does what happens next.')}</em></h2><p>{t('Sales conversations. Campaign delivery. Customer enquiries. Team coordination. BLACK MERIDIAN connects strategic thinking with the day-to-day operations your business needs.')}</p><div className="f-network-controls">{stages.map(([label],i)=><button aria-pressed={active===i} aria-controls="network-description" key={label} onClick={()=>setActive(i)}>{t(label)}</button>)}</div><p id="network-description" className="f-network-description" aria-live="polite">{t(stages[active][1])}</p></div>
    <div className={`f-network network-${active}`}><Scene name="workspace" className="f-workspace-photo"/><svg viewBox="0 0 600 600" fill="none" aria-hidden="true"><defs><radialGradient id="network-shade"><stop stopColor="#343633" stopOpacity=".3"/><stop offset="1" stopColor="#171918" stopOpacity="0"/></radialGradient></defs><circle cx="300" cy="300" r="280" fill="url(#network-shade)"/><g className="f-network-grid" stroke="currentColor" strokeWidth=".7"><circle cx="300" cy="300" r="220"/>{[60,130,185].map(r=><ellipse key={r} cx="300" cy="300" rx={r} ry="220"/>)}{[160,230,300,370,440].map(y=><ellipse key={y} cx="300" cy={y} rx={Math.sqrt(220**2-(300-y)**2)} ry="30"/>)}<circle cx="300" cy="300" r="260" strokeDasharray="2 9"/></g><g className="f-network-orbit" stroke="#f4f3ee"><ellipse cx="300" cy="300" rx="276" ry="108" transform="rotate(-32 300 300)"/><ellipse cx="300" cy="300" rx="276" ry="108" transform="rotate(38 300 300)"/></g><g className="f-network-paths" stroke="#f4f3ee" strokeWidth="2"><path className={active===0?'active':''} d="M156 260Q300 55 453 278"/><path className={active===1?'active':''} d="M453 278Q450 440 264 470"/><path className={active===2?'active':''} d="M264 470Q120 400 156 260"/></g>{[[156,260],[453,278],[264,470]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={active===i?13:6} fill="#f4f3ee"/><circle cx={x} cy={y} r="21" stroke="#f4f3ee" opacity=".5"/></g>)}<path d="M278 300h44M300 278v44" stroke="#f4f3ee"/></svg><span className="f-network-caption">{t('Connected capabilities. Shared direction.')}</span></div>
  </section>;
}

export function CollaborationExperience({full=false}:{full?:boolean}){
  const {t,collaborationModels,contact}=useLocale();const [active,setActive]=useState(0);const model=collaborationModels[active];
  return <section className="m-section f-collaboration" id="collaboration"><div className="f-section-head" data-reveal><p className="f-eyebrow">03 / {t('HOW WE WORK TOGETHER')}</p><h2>{t('Your priorities.')}<br/><em>{t('Our level of involvement.')}</em></h2><p>{t('Choose the level of support that fits your business. We’ll shape the scope together.')}</p></div><div className="f-model-tabs" aria-label={t('How We Work')}>{collaborationModels.map((m,i)=><button key={m.slug} onClick={()=>setActive(i)} aria-pressed={active===i} aria-controls="model-content"><span>0{i+1}</span><strong>{i===2?t('Complete Outsourcing'):m.title}</strong><small>{m.label}</small></button>)}</div><div className="f-model-content" id="model-content"><div className="f-model-photograph" key={`photo-${active}`}><EditorialPhoto name={['marketing','consulting','support-photo-v3'][active]} alt="" className="f-model-image"/><span>0{active+1} / {active===2?t('Complete Outsourcing'):model.title}</span></div><div key={active} className="f-model-description"><p className="f-eyebrow">{model.label}</p><h3>{model.description}</h3><p>{model.examples}</p><p>{model.scope}</p><Link className="m-button" href={contact('',model.slug)}>{t('Discuss Your Requirements')}</Link></div></div>{full&&<div className="f-model-summary">{collaborationModels.map((m,i)=><article key={m.slug}><h3>{i===2?t('Complete Outsourcing'):m.title}</h3><p>{m.description}</p><p>{m.scope}</p></article>)}</div>}</section>;
}

export function AudienceSection(){
  const {t,href}=useLocale();
  const audiences=[['Growing businesses','Build sales capacity without losing focus on your core business.','Online Sales'],['Established companies','Bring continuity to campaigns, customer care and everyday sales administration.','Sales Support & Customer Services'],['Businesses entering new markets','Research opportunities, approach partners and coordinate the next commercial steps.','Business Development & Consultancy']];
  return <section className="m-section f-audience"><div data-reveal><p className="f-eyebrow">{t('WHO WE CAN SUPPORT')}</p><h2>{t('Different starting points.')}<br/><em>{t('Practical ways forward.')}</em></h2></div><div>{audiences.map(([title,body,service],i)=><article key={title} data-reveal><EditorialPhoto name={['growth','offline-sales','consulting'][i]} alt="" className="f-audience-photo"/><span>0{i+1}</span><h3>{t(title)}</h3><p>{t(body)}</p><small>{t(service)}</small></article>)}</div><Link className="m-text-link" href={href('contact')}>{t('Let’s Scope Your Project')}</Link></section>;
}

export function AboutApproach(){
  const {t}=useLocale();return <section className="m-section f-about-approach"><p className="f-eyebrow">{t('HOW RESPONSIBILITY BECOMES DELIVERY')}</p><h2>{t('A working relationship.')}<br/><em>{t('With a clear operating rhythm.')}</em></h2><div>{[['Understand','We discuss your business, your customers and the support you need.'],['Scope','We agree the services, responsibilities, timelines and working model.'],['Deliver','We put the agreed sales, marketing or support activities into operation.'],['Review','We review activity and progress, and adjust the approach together.']].map(([title,body],i)=><article key={title} data-reveal><span>0{i+1}</span><h3>{t(title)}</h3><p>{t(body)}</p></article>)}</div></section>;
}

export function ServiceScenario({index}:{index:number}){
  const {t,serviceCatalog}=useLocale();const s=serviceCatalog[index];const c=challenges[[0,1,2,3,5][index]];
  return <section className={`m-section f-scenario scenario-${index}`}><div><p className="f-eyebrow">{t('AN EXAMPLE OF THE WORK')}</p><h2>{t(c[0])}</h2><p>{t('An illustrative engagement, scoped to your business.')}</p><div className="f-scenario-photo"><BusinessServicePhoto slug={s.slug}/></div></div><div><h3>{t(c[1])}</h3><ol>{s.items.slice(0,3).map(([title,body])=><li key={title}><strong>{title}</strong><p>{body}</p></li>)}</ol><p className="f-scenario-result">{s.deliver}</p></div></section>;
}
