import { useEffect } from 'react';
import { seoConfig as c, isSet } from '../seoConfig';
export default function Integrations() {
 useEffect(() => {
  if (isSet(c.GA4_ID)) {
   const w = window as typeof window & { dataLayer?: unknown[] };
   w.dataLayer = w.dataLayer || [];
   const gtag = function(..._args: unknown[]) { w.dataLayer!.push(arguments); };
   gtag('js', new Date()); gtag('config', c.GA4_ID);
   const s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(c.GA4_ID); document.head.append(s);
  }
  if (isSet(c.CLARITY_ID)) { const s=document.createElement('script'); s.async=true; s.src='https://www.clarity.ms/tag/'+encodeURIComponent(c.CLARITY_ID); document.head.append(s); }
 }, []);
 return isSet(c.BING_VERIFICATION_CODE) ? <meta name="msvalidate.01" content={c.BING_VERIFICATION_CODE}/> : null;
}
