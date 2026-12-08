'use client';
import {useEffect,useRef,useState} from 'react';
import {PublicApiError,turnstileSiteKey} from '@/lib/public-api';
import {integrationCopy} from '@/lib/integration-copy';
import {useLocale} from './LocaleProvider';
export function useCooldown(until:number){const [now,setNow]=useState(Date.now());useEffect(()=>{setNow(Date.now());if(!until)return;const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[until]);return Math.max(0,Math.ceil((until-now)/1000));}
export function usePublicSubmission(){
 const [pending,setPending]=useState(false);const busy=useRef(false);const [success,setSuccess]=useState(false);const [error,setError]=useState<PublicApiError|null>(null);const [token,setToken]=useState('');const [resetKey,setResetKey]=useState(0);const [retryAt,setRetryAt]=useState(0);const remaining=useCooldown(retryAt);
 async function send(work:(token:string)=>Promise<unknown>){
  if(busy.current||Date.now()<retryAt)return;
  if(turnstileSiteKey&&!token){setError(new PublicApiError('captcha'));return;}
  busy.current=true;setPending(true);setError(null);
  try{await work(token);setSuccess(true);}catch(e){const failure=e instanceof PublicApiError?e:new PublicApiError('submissionNetwork');setError(failure);if(failure.retryAt)setRetryAt(failure.retryAt);}finally{busy.current=false;setPending(false);setToken('');setResetKey(v=>v+1);}
 }
 return {pending,success,error,setError,token,setToken,resetKey,remaining,send,disabled:pending||remaining>0};
}
export function PublicError({error,remaining=0}:{error:PublicApiError|null;remaining?:number}){
 const {lang}=useLocale();const c=integrationCopy(lang);if(!error)return null;
 const key=error.code==='cvInvalid'?'size':error.code==='response'?'submissionNetwork':error.code;
 return <div className="public-error" role="alert"><p>{c[key as keyof typeof c]||c.server}{remaining>0&&` (${remaining} ${c.seconds})`}</p>{error.details.length>0&&<ul>{error.details.map((line,i)=><li key={i}>{line}</li>)}</ul>}</div>;
}
