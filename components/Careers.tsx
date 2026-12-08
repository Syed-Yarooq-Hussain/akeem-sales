'use client';
import Link from 'next/link';
import {Suspense,useEffect,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {getJobs,getJob,submitApplication,validateCv,PublicApiError,type Job,type JobsPage} from '@/lib/public-api';
import {integrationCopy} from '@/lib/integration-copy';
import {useLocale} from './LocaleProvider';
import {Turnstile} from './Turnstile';
import {PublicError,useCooldown,usePublicSubmission} from './PublicFormState';

function JobMeta({job}:{job:Job}){return <ul className="job-meta">{[job.department,job.location,job.employmentType,job.salaryRange].filter(Boolean).map((value,i)=><li key={i}>{value}</li>)}</ul>;}
function Application({job}:{job:Job}){
 const {lang,formCopy,href}=useLocale();const c=integrationCopy(lang);const state=usePublicSubmission();
 if(state.success)return <div className="public-success" role="status" tabIndex={-1}><h2>{c.applicationSuccess}</h2></div>;
 return <section className="job-application"><h2>{c.apply}</h2><form className="contact-fields" onSubmit={event=>{
  event.preventDefault();const form=new FormData(event.currentTarget);const file=form.get('cv');const cv=file instanceof File?file:null;
  if(validateCv(cv)){state.setError(new PublicApiError('cvInvalid'));return;}
  const name=String(form.get('applicantName')||'').trim();if(!name){state.setError(new PublicApiError('validation'));return;}
  void state.send(captchaToken=>submitApplication(job.id,{applicantName:name,email:String(form.get('email')),phone:String(form.get('phone')||''),coverLetter:String(form.get('coverLetter')||''),cv:cv!,captchaToken}));
 }} aria-busy={state.pending}>
 <fieldset disabled={state.pending||state.error?.status===404}><legend className="sr-only">{c.apply}</legend>
 <label>{formCopy.name}<input name="applicantName" required maxLength={120} autoComplete="name" pattern=".*\S.*"/></label>
 <label>{formCopy.email}<input name="email" required type="email" maxLength={254} autoComplete="email"/></label>
 <label>{c.phone}<input name="phone" type="tel" maxLength={40} autoComplete="tel"/></label>
 <label>{c.cover}<textarea name="coverLetter" maxLength={10000} rows={6}/></label>
 <label>{c.cv}<input name="cv" type="file" required accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-describedby="cv-guidance"/></label><p id="cv-guidance">{c.cvHint}</p>
 <label className="consent"><input type="checkbox" required/><span>{formCopy.consent} <Link href={href('privacy-policy')}>{formCopy.privacy}</Link></span></label>
 <Turnstile action="apply" resetKey={state.resetKey} onToken={state.setToken}/>
 <PublicError error={state.error} remaining={state.remaining}/>
 <button className="m-button" type="submit" disabled={state.disabled}>{state.pending?c.sending:c.send}</button><p className="public-note">{c.note}</p>
 </fieldset></form></section>;
}
function CareersContent({detail}:{detail:boolean}){
 const query=useSearchParams();const {lang,href}=useLocale();const c=integrationCopy(lang);const raw=Number(query.get('page')||1);const page=Number.isSafeInteger(raw)&&raw>0&&raw<=100000?raw:1;const jobId=query.get('jobId')||'';
 const [data,setData]=useState<JobsPage|null>(null);const [job,setJob]=useState<Job|null>(null);const [loading,setLoading]=useState(true);const [error,setError]=useState<PublicApiError|null>(null);const [retry,setRetry]=useState(0);const remaining=useCooldown(error?.retryAt||0);
 useEffect(()=>{const controller=new AbortController();setLoading(true);setError(null);setJob(null);setData(null);
  (detail?getJob(jobId,controller.signal).then(setJob):getJobs(page,controller.signal).then(setData)).catch(e=>{if(!controller.signal.aborted)setError(e instanceof PublicApiError?e:new PublicApiError('network'));}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});
  return()=>controller.abort();
 },[detail,jobId,page,retry]);
 const unavailable=detail&&error?.status===404;
 return <section className="m-section careers"><p className="m-label">BLACK MERIDIAN</p><h1>{job?.title||c.careers}</h1>{!detail&&<p className="careers-intro">{c.intro}</p>}{detail&&<Link className="m-text-link" href={href('careers')}>{c.back}</Link>}
 {loading&&<p role="status" className="public-state">{c.loading}</p>}
 {unavailable?<p className="public-state" role="status">{c.missing}</p>:error&&<div className="public-state"><PublicError error={error} remaining={remaining}/><button type="button" className="m-button" disabled={remaining>0} onClick={()=>setRetry(v=>v+1)}>{c.retry}</button></div>}
 {!loading&&!error&&data&&<><div className="jobs-list">{data.data.length===0?<p className="public-state" role="status">{c.empty}</p>:data.data.map(item=><article className="job-listing" key={item.id}><div><h2><Link href={`${href('careers/job')}?jobId=${encodeURIComponent(item.id)}`}>{item.title}</Link></h2><JobMeta job={item}/></div><Link className="m-text-link" href={`${href('careers/job')}?jobId=${encodeURIComponent(item.id)}`}>{c.apply}</Link></article>)}</div>
 {data.total>0&&<nav className="jobs-pagination" aria-label={c.page}>{page>1&&<Link className="m-button" href={`${href('careers')}?page=${page-1}`}>{c.previous}</Link>}<span>{c.page} {page} / {Math.max(page,Math.ceil(data.total/data.limit))}</span>{page*data.limit<data.total&&<Link className="m-button" href={`${href('careers')}?page=${page+1}`}>{c.next}</Link>}</nav>}</>}
 {!loading&&!error&&job&&<><JobMeta job={job}/><div className="job-detail-layout"><div><section><h2>{c.description}</h2><p className="job-text">{job.description}</p></section><section><h2>{c.requirements}</h2><p className="job-text">{job.requirements}</p></section></div><Application key={job.id} job={job}/></div></>}
 </section>;
}
export function Careers({detail=false}:{detail?:boolean}){const {lang}=useLocale();return <Suspense fallback={<section className="m-section"><h1>{integrationCopy(lang).careers}</h1><p role="status">{integrationCopy(lang).loading}</p></section>}><CareersContent detail={detail}/></Suspense>;}
