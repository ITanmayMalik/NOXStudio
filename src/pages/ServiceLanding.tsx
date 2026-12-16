import { Link, useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import { Missing, Intro } from '../components/Layout';
import { servicePages } from '../servicePages';
import { services } from '../serviceCatalog';
export default function ServiceLanding() {
 const path=useLocation().pathname;
 const page=servicePages.find(p=>path.endsWith(p.slug))!;
 if (!page) return <Missing/>;
 const service=services.find(s=>s.id===page.serviceId)!;
 const faqs=[[page.question,page.answer],['Which areas do you serve?','We serve Edmonton and Alberta, including St. Albert, Sherwood Park, Spruce Grove, Leduc, Beaumont and Calgary. Remote projects elsewhere in Canada and worldwide are welcome.'],['How do we get started?','Use the contact form or email info@noxstdio.com. NOX Studio replies within 72 hours to discuss your brief and next steps.']];
 return <><SEO title={page.title} description={page.copy} graph={[{'@type':'Service',name:page.h1,provider:{'@id':'https://www.noxstdio.com/#studio'},areaServed:['Edmonton','Alberta','Canada','Worldwide'],url:'https://www.noxstdio.com'+path},{'@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]}/><Intro title={page.h1}><p>NOX Studio · Edmonton, Alberta</p></Intro><section className="wrap block"><p className="lead">{page.copy}</p><h2>What the work includes</h2><ul>{service.items.map(i=><li key={i}>{i}</li>)}</ul><h2>Scope and rates</h2><p>{page.answer}</p><p>Every project starts with discovery, a brief and an agreed scope. You work directly with the person designing and building the result. Files are handed over after launch.</p><p><Link to={'/portfolio/'+page.project}>Explore a related case study</Link></p><h2>Questions and answers</h2>{faqs.map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}<nav aria-label="Related services">{servicePages.filter(p=>p!==page).map(p=><p key={p.slug}><Link to={'/services/'+p.slug}>{p.title}</Link></p>)}</nav><Link className="btn" to="/contact">Discuss your project</Link></section></>;
}
