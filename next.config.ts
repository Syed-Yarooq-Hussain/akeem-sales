import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
const config: NextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true } };
export default function configuration(phase:string){
 const api=process.env.NEXT_PUBLIC_API_BASE_URL;
 if(phase===PHASE_PRODUCTION_BUILD&&api){
  const url=new URL(api);
  if(url.protocol!=='https:'||['localhost','127.0.0.1','[::1]'].includes(url.hostname)||url.username||url.password||url.search||url.hash)throw new Error('Production NEXT_PUBLIC_API_BASE_URL must be the deployed backend HTTPS URL.');
 }
 return config;
}
