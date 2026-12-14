import { questions } from '../faq';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Intro } from '../components/Layout';
import { services } from '../serviceCatalog';

export function ServiceIndex() {
  return (
    <section className="wrap block service-index">
      <div className="section-head">
        <h2>Services</h2>
        <Link to="/services" className="text-link">
          Details &amp; rates
        </Link>
      </div>
      {services.map((s, i) => (
        <Link key={s.id} className="row" to={'/services#' + s.id}>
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
        <h2>How I work</h2>
        <div className="steps">
          {[
            ['The brief', 'Tell me who will use the work and what they need to do.'],
            [
              'Scope',
              'I’ll confirm what’s included, the price and the timeline with you before I start.',
            ],
            [
              'Design',
              'I test the design where people will see it, on a phone or a shop sign, for example.',
            ],
            ['Handover', 'After launch, I check the work and show you how to use your files and tools.'],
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
        title="Design & Software Development in Edmonton & Calgary"
        description="I design brand kits and graphics, build websites and custom web apps, and offer managed hosting. See average rates and ask for a quote that fits your budget."
      />
      <Intro title="Services">
        <p>
          Budget shouldn’t stand in the way of great design. My prices are fully negotiable. I can adjust
          what’s included to fit your budget without compromising on quality.
        </p>
      </Intro>
      <div className="paper">
        {services.map((s, i) => (
          <section key={s.id} className="wrap service" id={s.id} tabIndex={-1}>
            <div>
              <span className="mono">0{i + 1}</span>
              <h2>{s.name}</h2>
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
      <section className="wrap block faq" id="questions">
        <h2>Questions about quotes and services</h2>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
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
