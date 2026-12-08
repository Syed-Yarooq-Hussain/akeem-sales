export type Job = {id:string; websiteId?:string; title:string; slug?:string; department?:string|null; location?:string|null; employmentType?:string|null; salaryRange?:string|null; description:string; requirements:string; status?:string; publishedAt?:string|null; expiresAt?:string|null};
export type JobsPage = {data:Job[]; total:number; page:number; limit:number};
export type Receipt = {id:string; message:string};
export const websiteSlug = process.env.NEXT_PUBLIC_WEBSITE_SLUG || 'blackmeridian-global';
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
const base = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, '');
const jobsBase = (process.env.NEXT_PUBLIC_JOBS_API_BASE_URL || base).replace(/\/+$/, '');
export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export class PublicApiError extends Error {
 constructor(public code:string, public status=0, public details:string[]=[], public retryAt=0){super(code);this.name='PublicApiError';}
}
export function apiConfigured(apiBase=base){
 try {const u=new URL(apiBase);return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(websiteSlug)&&!u.username&&!u.password&&!u.search&&!u.hash&&(u.protocol==='https:'||(process.env.NODE_ENV!=='production'&&u.protocol==='http:'));} catch{return false;}
}
export function retryAfter(value:string|null, now=Date.now()){
 if(!value)return now+30000;
 const seconds=Number(value);if(Number.isFinite(seconds)&&seconds>=0)return now+seconds*1000;
 const date=Date.parse(value);return Number.isFinite(date)?Math.max(now,date):now+30000;
}
let blockedUntil=0;
async function request<T>(path:string, init:RequestInit={}, expected=200):Promise<T>{
 const requestBase = (!init.method || init.method==='GET') && path.startsWith('/jobs') ? jobsBase : base;
 if(!apiConfigured(requestBase))throw new PublicApiError('configuration');
 if(Date.now()<blockedUntil)throw new PublicApiError('rate',429,[],blockedUntil);
 const controller=new AbortController();const abort=()=>controller.abort();init.signal?.addEventListener('abort',abort,{once:true});
 if(init.signal?.aborted)controller.abort();
 const timer=setTimeout(()=>controller.abort(),30000);
 try{
  const response=await fetch(`${requestBase}/public/websites/${encodeURIComponent(websiteSlug)}${path}`,{...init,credentials:'omit',cache:'no-store',signal:controller.signal});
  const body:unknown=await response.json().catch(()=>null);
  if(!response.ok){
   const message=body&&typeof body==='object'&&'message' in body?(body as {message:unknown}).message:null;
   const details=(Array.isArray(message)?message:typeof message==='string'?[message]:[]).filter((v):v is string=>typeof v==='string');
   const retryAt=response.status===429?retryAfter(response.headers.get('Retry-After')):0;
   if(retryAt)blockedUntil=retryAt;
   throw new PublicApiError(({400:'validation',404:'missing',413:'size',429:'rate'} as Record<number,string>)[response.status]||'server',response.status,details,retryAt);
  }
  if(response.status!==expected||!body)throw new PublicApiError('response');
  return body as T;
 }catch(error){
  if(error instanceof PublicApiError)throw error;
  if(init.signal?.aborted)throw error;
  throw new PublicApiError(init.method==='POST'?'submissionNetwork':'network');
 }finally{clearTimeout(timer);init.signal?.removeEventListener('abort',abort);}
}
export async function getJobs(page:number,signal?:AbortSignal){
 const data=await request<JobsPage>(`/jobs?page=${Math.max(1,Math.min(100000,page))}&limit=20`,{signal});
 if(!Array.isArray(data.data)||!Number.isInteger(data.total)||data.total<0||!Number.isInteger(data.page)||!Number.isInteger(data.limit)||data.limit<1||data.data.some(job=>!job||typeof job.title!=='string'||!uuidPattern.test(job.id)))throw new PublicApiError('response');
 return data;
}
export async function getJob(id:string,signal?:AbortSignal){
 if(!uuidPattern.test(id))throw new PublicApiError('missing',404);
 const job=await request<Job>(`/jobs/${encodeURIComponent(id)}`,{signal});
 if(job.id!==id||typeof job.title!=='string'||typeof job.description!=='string'||typeof job.requirements!=='string')throw new PublicApiError('response');
 return job;
}
async function receipt(path:string,init:RequestInit){const value=await request<Receipt>(path,init,201);if(typeof value.id!=='string'||typeof value.message!=='string')throw new PublicApiError('response');return value;}
export function submitContact(input:{name:string;email:string;phone?:string;subject:string;message:string;captchaToken?:string}){
 const {name,email,phone,subject,message,captchaToken}=input;
 return receipt('/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.trim(),email:email.trim(),subject:subject.trim(),message:message.trim(),...(phone?.trim()?{phone:phone.trim()}:{}),...(captchaToken?{captchaToken}:{})})});
}
export function validateCv(file:File|null){return !file||file.size===0||file.size>5*1024*1024||! /\.(pdf|doc|docx)$/i.test(file.name)?'cvInvalid':null;}
export function submitApplication(id:string,input:{applicantName:string;email:string;phone?:string;coverLetter?:string;cv:File;captchaToken?:string}){
 if(!uuidPattern.test(id))throw new PublicApiError('missing',404);
 if(validateCv(input.cv))throw new PublicApiError('cvInvalid');
 const body=new FormData();body.set('applicantName',input.applicantName.trim());body.set('email',input.email.trim());body.set('cv',input.cv);
 if(input.phone?.trim())body.set('phone',input.phone.trim());if(input.coverLetter?.trim())body.set('coverLetter',input.coverLetter.trim());if(input.captchaToken)body.set('captchaToken',input.captchaToken);
 return receipt(`/jobs/${encodeURIComponent(id)}/apply`,{method:'POST',body});
}
