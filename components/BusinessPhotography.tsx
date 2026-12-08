'use client';

import { EditorialPhoto } from './ServicePhoto';
import { useLocale } from './LocaleProvider';

export function BusinessHeroPhoto() {
  const { t } = useLocale();
  return <figure className="business-hero-photo">
    <EditorialPhoto name="growth" alt="Two business professionals discussing ideas beside an office window" className="business-photo" eager/>
    <figcaption><span>{t('SALES & CONSULTING')}</span><strong>{t('Independent thinking.')}<br/>{t('Hands-on delivery.')}</strong></figcaption>
  </figure>;
}

export function BusinessServicePhoto({slug}:{slug:string}) {
  const { t } = useLocale();
  const photo = slug === 'online-sales'
    ? {name:'online-sales',alt:'Professional handling online orders with a laptop and phone',caption:'Online Sales'}
    : slug === 'offline-sales'
    ? {name:'offline-sales',alt:'Professionals discussing a sales presentation in an office',caption:'Offline Sales'}
    : slug === 'marketing-advertising'
    ? {name:'marketing',alt:'Creative professionals working with colour swatches and a laptop',caption:'Creative production'}
    : slug === 'sales-support-customer-services'
    ? {name:'support-photo-v3',alt:'Customer care specialist assisting a customer through a headset',caption:'Customer care'}
    : slug === 'business-development-consultancy'
    ? {name:'consulting',alt:'Business team working together on a commercial plan',caption:'Growth strategy'}
    : null;
  if (!photo) return null;
  return <figure className="business-service-photo"><EditorialPhoto name={photo.name} alt={photo.alt} className="business-photo"/><figcaption>{t(photo.caption)}</figcaption></figure>;
}
