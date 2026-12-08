'use client';
import {submitContact,PublicApiError} from '@/lib/public-api';
import {integrationCopy} from '@/lib/integration-copy';
import {Turnstile} from './Turnstile';
import {usePublicSubmission,PublicError} from './PublicFormState';
import {useLocale} from './LocaleProvider';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, MessageCircle, ArrowLeft } from 'lucide-react';
import { type Copy, type Language, url, whatsappUrl } from '@/lib/content';
import { Eyebrow, Title } from './Typography';
import { serviceCatalog, collaborationModels } from '@/lib/services';
export function Navigator({ d, lang, initialObjective = -1 }: {
    d: Copy;
    lang: Language;
    initialObjective?: number;
}) {
    const { t, href, contact, formCopy, serviceCatalog, collaborationModels, lang: currentLanguage } = useLocale();
    const [step, setStep] = useState(0);
    const [choices, setChoices] = useState([initialObjective, -1, -1]);
    const [error, setError] = useState('');
    const submission=usePublicSubmission();const c=integrationCopy(currentLanguage);
    const heading = useRef<HTMLHeadingElement>(null);
    const [details, setDetails] = useState({ name: '', company: '', email: '', phone: '', project: '', consent: false });
    const [model, setModel] = useState('');
    useEffect(() => { const search = new URLSearchParams(window.location.search); const service = serviceCatalog.findIndex(s => s.slug === search.get('service')); if (service >= 0)
        setChoices([service, -1, -1]); const selected = search.get('model'); if (collaborationModels.some(m => m.slug === selected))
        setModel(selected!); }, []);
    const lists = [d.objectives, d.markets, d.sizes];
    const questions = [d.objective, d.market, d.size, d.steps[3]];
    function go(next: number) { setStep(next); setError(''); setTimeout(() => heading.current?.focus(), 0); }
    function submit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault();if(submission.disabled)return;
      if(step<3){if(choices[step]<0){setError(d.validation);return;}go(step+1);return;}
      const message=[details.project.trim(), '', d.company+': '+details.company.trim(), t('Working model')+': '+(collaborationModels.find(m=>m.slug===model)?.title||t('Let\u2019s discuss the right fit')), ...choices.map((choice,index)=>d.steps[index]+': '+lists[index][choice])].join('\n');
      if(!details.name.trim()||!details.project.trim()||message.length>10000){submission.setError(new PublicApiError('validation'));return;}
      const subject=('BLACK MERIDIAN — '+(serviceCatalog[choices[0]]?.title||'Sales & Consulting enquiry')).slice(0,200);
      void submission.send(captchaToken=>submitContact({name:details.name,email:details.email,phone:details.phone,subject,message,captchaToken}));
    }
    return <section className="section navigator" id="growth"><div className="navigator-intro"><Eyebrow>{d.formLabel}</Eyebrow><Title text={d.formTitle}/><p>{d.formIntro}</p><div className="direct-contact"><MessageCircle size={24}/><div><small>{d.direct}</small><a href={whatsappUrl(d.message)} target="_blank" rel="noopener noreferrer">+49 172 2187353 <ArrowUpRight size={15}/></a></div></div></div><div className="navigator-panel"><ol className="progress" aria-label={d.formLabel}>{d.steps.map((s, i) => <li key={s} className={i <= step ? 'current' : ''} aria-current={step === i ? 'step' : undefined}><span>{i < step ? <Check size={13}/> : String(i + 1).padStart(2, '0')}</span><small>{s}</small></li>)}</ol>{submission.success ? <div className="prepared" role="status"><span className="prepared-icon"><Check /></span><h3>{c.contactSuccess}</h3></div> : <form onSubmit={submit} aria-busy={submission.pending}><h3 tabIndex={-1} ref={heading}>{questions[step]}</h3>{step < 3 ? <fieldset className="options"><legend className="sr-only">{questions[step]}</legend>{lists[step].map((s, i) => <label key={s} className={choices[step] === i ? 'chosen' : ''}><input type="radio" name={`step-${step}`} value={i} checked={choices[step] === i} onChange={() => { setChoices(prev => prev.map((v, n) => n === step ? i : v)); setError(''); }}/><span>{s}</span><span className="option-indicator">{choices[step] === i ? <Check size={13}/> : <ArrowUpRight size={14}/>}</span></label>)}</fieldset> : <div className="contact-fields"><label>{t("How would you like to work together?")}<select name="working-model" value={model} onChange={e => setModel(e.target.value)}><option value="">{t("Let\u2019s discuss the right fit")}</option>{collaborationModels.map(m => <option key={m.slug} value={m.slug}>{m.title}</option>)}</select></label><div className="field-pair"><label>{d.name}<input required minLength={2} maxLength={120} name="name" autoComplete="name" value={details.name} onChange={e => setDetails({ ...details, name: e.target.value })} pattern=".*\S.*"/></label><label>{d.company}<input required minLength={2} maxLength={100} name="company" autoComplete="organization" value={details.company} onChange={e => setDetails({ ...details, company: e.target.value })} pattern=".*\S.*"/></label></div><label>{d.email}<input required type="email" maxLength={254} name="email" autoComplete="email" value={details.email} onChange={e => setDetails({ ...details, email: e.target.value })}/></label><label>{c.phone}<input type="tel" name="phone" maxLength={40} autoComplete="tel" value={details.phone} onChange={e=>setDetails({...details,phone:e.target.value})}/></label><label>{d.project}<textarea required name="project" maxLength={9000} rows={3} value={details.project} onChange={e => setDetails({ ...details, project: e.target.value })}/></label><label className="consent"><input type="checkbox" required checked={details.consent} onChange={e => setDetails({ ...details, consent: e.target.checked })}/><span>{d.consent} <a href={url(lang, 'privacy-policy')} target="_blank" rel="noopener noreferrer">{d.privacy}<ArrowUpRight size={12}/></a></span></label></div>}{step===3&&<Turnstile action="contact" resetKey={submission.resetKey} onToken={submission.setToken}/>}<PublicError error={submission.error?.status===404?new PublicApiError("configuration"):submission.error} remaining={submission.remaining}/>{error && <p className="form-error" role="alert">{error}</p>}<div className="form-actions">{step > 0 ? <button type="button" className="back" disabled={submission.pending} onClick={() => go(step - 1)}><ArrowLeft size={14}/>{d.back}</button> : <span className="step-count">01 / 04</span>}<button type="submit" className="button" disabled={submission.disabled}>{submission.pending?c.sending:step === 3 ? c.send : d.next}{step === 3 ? <MessageCircle size={17}/> : <ArrowRight size={17}/>}</button></div>{step === 3 && <small className="form-note">{c.note}</small>}</form>}</div></section>;
}
