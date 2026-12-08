'use client';
import {useEffect,useRef,useState} from 'react';
import {turnstileSiteKey} from '@/lib/public-api';
import {integrationCopy} from '@/lib/integration-copy';
import {useLocale} from './LocaleProvider';
type WidgetApi={render:(element:HTMLElement,options:Record<string,unknown>)=>string;remove:(id:string)=>void};
declare global {interface Window {turnstile?:WidgetApi}}
let scriptPromise:Promise<WidgetApi>|undefined;
function loadWidget(){
 if(window.turnstile)return Promise.resolve(window.turnstile);
 if(scriptPromise)return scriptPromise;
 scriptPromise=new Promise<WidgetApi>((resolve,reject)=>{
  const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;script.defer=true;
  const timeout=setTimeout(()=>fail(),15000);
  function fail(){clearTimeout(timeout);script.remove();scriptPromise=undefined;reject(new Error('captcha'));}
  script.onerror=fail;script.onload=()=>{clearTimeout(timeout);if(window.turnstile)resolve(window.turnstile);else fail();};document.head.appendChild(script);
 });return scriptPromise;
}
export function Turnstile({action,resetKey,onToken}:{action:'contact'|'apply';resetKey:number;onToken:(token:string)=>void}){
 const root=useRef<HTMLDivElement>(null);const [failed,setFailed]=useState(false);const [retry,setRetry]=useState(0);const {lang}=useLocale();const c=integrationCopy(lang);
 useEffect(()=>{
  if(!turnstileSiteKey)return;
  let cancelled=false;let widget:string|undefined;let api:WidgetApi|undefined;onToken('');setFailed(false);
  loadWidget().then(value=>{if(cancelled||!root.current)return;api=value;widget=value.render(root.current,{sitekey:turnstileSiteKey,action,theme:'light',size:root.current.clientWidth<300?'compact':'normal','response-field':false,callback:(token:string)=>{if(!cancelled){onToken(token);setFailed(false);}},'expired-callback':()=>{if(!cancelled){onToken('');setFailed(true);}},'error-callback':()=>{if(!cancelled){onToken('');setFailed(true);}}});}).catch(()=>{if(!cancelled)setFailed(true);});
  return()=>{cancelled=true;if(widget!==undefined)api?.remove(widget);};
 },[action,resetKey,retry,onToken]);
 if(!turnstileSiteKey)return null;
 return <div className="public-captcha"><div ref={root}/>{failed&&<div role="alert"><p>{c.captchaError}</p><button type="button" className="m-text-link" onClick={()=>setRetry(v=>v+1)}>{c.retry}</button></div>}</div>;
}
