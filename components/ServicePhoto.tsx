import {GrowthVisual} from './CommercialVisual';
import {useLocale} from './LocaleProvider';

const imagery: Record<string, {name:string;alt:string}> = {
  'online-sales': {name:'online-sales',alt:'Small business owners packing online orders beside a laptop'},
  'offline-sales': {name:'offline-sales',alt:'Two professionals discussing product packaging in a workshop'},
  'marketing-advertising': {name:'marketing',alt:'Creative professionals working with colour swatches and a laptop'},
  'sales-support-customer-services': {name:'support',alt:'Customer care specialist assisting a customer through a headset'},
  'business-development-consultancy': {name:'growth',alt:'Two business professionals discussing ideas beside an office window'},
};

export function EditorialPhoto({name,alt,className='',eager=false}:{name:string;alt:string;className?:string;eager?:boolean}){
  const {t}=useLocale();
  return <img className={className} src={`/images/${name}-real-v2.webp`} srcSet={`/images/${name}-mobile-real-v2.webp 640w, /images/${name}-real-v2.webp 1440w`} sizes={className==='m-service-photo'?'(max-width: 640px) 88vw, 42vw':'88vw'} width={1440} height={960} alt={t(alt)} loading={eager?'eager':'lazy'} decoding="async"/>;
}

export function ServicePhoto({slug,className=''}:{slug:string;className?:string}){
  if(['online-sales','offline-sales','business-development-consultancy'].includes(slug))return <GrowthVisual kind={slug} className={className}/>;
  const photo=imagery[slug];
  if(!photo)return null;
  return <EditorialPhoto {...photo} className={className} eager={className==='m-detail-photo'}/>;
}
