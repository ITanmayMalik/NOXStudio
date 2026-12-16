import { seoConfig, isSet } from '../seoConfig';
export default function ClientReviews() {
 if (!isSet(seoConfig.REAL_REVIEWS)) return null;
 let reviews: {author:string; quote:string; url:string}[];
 try { reviews=JSON.parse(seoConfig.REAL_REVIEWS); } catch { return null; }
 if (!Array.isArray(reviews) || !reviews.length || !reviews.every(r => r.author && r.quote && /^https:\/\//.test(r.url))) return null;
 return <section className="wrap block"><h2>Client reviews</h2>{reviews.map((r,i)=><figure key={i}><blockquote>{r.quote}</blockquote><figcaption><a href={r.url}>{r.author}</a></figcaption></figure>)}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':reviews.map(r=>({'@type':'Review',author:{'@type':'Person',name:r.author},reviewBody:r.quote,url:r.url,itemReviewed:{'@type':'Organization',name:'NOX Studio','@id':'https://www.noxstdio.com/#studio'}}))}).replaceAll('<','\\u003c')}}/></section>;
}
