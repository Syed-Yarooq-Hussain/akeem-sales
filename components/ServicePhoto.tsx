import {useLocale} from './LocaleProvider';

const imagery: Record<string, {name:string;alt:string}> = {
  'online-sales': {name:'online-sales',alt:'Professional handling online orders with a laptop and phone'},
  'offline-sales': {name:'offline-sales',alt:'Professionals discussing a sales presentation in an office'},
  'marketing-advertising': {name:'marketing',alt:'Creative professionals working with colour swatches and a laptop'},
  'sales-support-customer-services': {name:'support-photo-v3',alt:'Customer care specialist assisting a customer through a headset'},
  'business-development-consultancy': {name:'consulting',alt:'Business team working together on a commercial plan'},
};

export function EditorialPhoto({name,alt,className='',eager=false}:{name:string;alt:string;className?:string;eager?:boolean}){
  const {t}=useLocale();
  return <img className={className} src={`/images/${name}-real-v2.webp`} srcSet={`/images/${name}-mobile-real-v2.webp 640w, /images/${name}-real-v2.webp 1440w`} sizes={['m-service-photo','business-photo'].includes(className)?'(max-width: 640px) 88vw, 44vw':'88vw'} width={1440} height={960} alt={t(alt)} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':undefined} decoding="async"/>;
}

export function ServicePhoto({slug,className=''}:{slug:string;className?:string}){
  const photo=imagery[slug];
  if(!photo)return null;
  return <EditorialPhoto {...photo} className={className} eager={className==='m-detail-photo'}/>;
}
