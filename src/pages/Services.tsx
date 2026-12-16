import { servicePages } from '../servicePages';
import { Headline } from '../components/Motion';
import { questions } from '../faq';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Intro } from '../components/Layout';
import { services } from '../serviceCatalog';

export function ServiceIndex() {
  return (
    <section className="wrap block service-index">
      <div className="section-head">
        <Headline level={2}>Services</Headline>
        <Link viewTransition to="/services" className="text-link">
          Details &amp; rates
        </Link>
      </div>
      {services.map((s, i) => (
        <Link viewTransition key={s.id} className="row" to={servicePages.find(p=>p.serviceId===s.id || (s.id==='graphic-design' && p.serviceId==='branding') || (s.id==='software-development' && p.serviceId==='mobile-apps')) ? '/services/'+servicePages.find(p=>p.serviceId===s.id || (s.id==='graphic-design' && p.serviceId==='branding') || (s.id==='software-development' && p.serviceId==='mobile-apps'))!.slug : '/services#'+s.id}>
          <span className="mono">0{i + 1}</span>
          <h3>{s.name}</h3>
          <p>{s.summary}</p>
        </Link>
      ))}
    </section>
  );
}
export function Process() {
  return (
    <section className="paper">
      <div className="wrap block process" id="process" tabIndex={-1}>
        <Headline level={2}>How we work</Headline>
        <div className="steps">
          {[
            ['The brief', 'Tell us who will use the work and what they need to do.'],
            [
              'Scope',
              'We’ll confirm what’s included, the price and the timeline with you before we start.',
            ],
            [
              'Design',
              'We test the design where people will see it, on a phone or a shop sign, for example.',
            ],
            ['Handover', 'After launch, we check the work and show you how to use your files and tools.'],
          ].map(([title, copy], i) => (
            <div key={title}>
              <span className="mono">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Services() {
  return (
    <>
      <SEO
        title="Services & Rates"
        description="Branding, websites, iOS and Android apps, custom software, graphic design, and managed hosting. View negotiable rates and timelines."
      />
      <Intro title="Services">
        <p>
          Budget shouldn’t stand in the way of great design. Our prices are fully negotiable. We can adjust
          what’s included to fit your budget without compromising on quality.
        </p>
      </Intro>
      <div className="paper">
        {services.map((s, i) => (
          <section key={s.id} className="wrap service" id={s.id} tabIndex={-1}>
            <div>
              <span className="mono">0{i + 1}</span>
              <Headline level={2}>{s.name}</Headline>
              <p>{s.summary}</p>
            </div>
            <ul>
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div>
              <p className="mono">{s.rate ? 'Average rate' : 'Pricing'}</p>
              <strong>{s.rate ?? 'Custom quote'}</strong>
              <p>{s.time}</p>
              <Link
                viewTransition
                className="text-link"
                to={'/contact?service=' + s.id}
                aria-label={'Get a quote for ' + s.name}
              >
                Get a quote
              </Link>
            </div>
          </section>
        ))}
      </div>

      <Process />
      <section className="wrap block faq" id="questions" tabIndex={-1}>
        <Headline level={2}>Questions about quotes and services</Headline>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              '@id': 'https://www.noxstdio.com/services#questions',
              url: 'https://www.noxstdio.com/services#questions',
              isPartOf: { '@id': 'https://www.noxstdio.com/services#webpage' },
              mainEntity: questions.map(([name, text]) => ({
                '@type': 'Question',
                name,
                acceptedAnswer: { '@type': 'Answer', text },
              })),
            }).replaceAll('<', '\\u003c'),
          }}
        />
      </section>
    </>
  );
}
