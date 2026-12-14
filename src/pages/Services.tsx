import { questions } from '../faq';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Intro } from '../components/Layout';

export const services = [
  {
    id: 'branding',
    name: 'Branding',
    summary: 'We design the logo and show your team how to use the colours and type.',
    items: [
      'Primary and secondary logos',
      'Typography and colour palette',
      'Art direction and brand guidelines',
      'Social media kit',
    ],
    time: '1–2 weeks',
    rate: '$5,000 per project',
  },
  {
    id: 'website-developing',
    name: 'Websites',
    summary: 'We build fast sites your team can update.',
    items: [
      'Page structure and interface design',
      'Responsive development',
      'Content management',
      'Search and performance optimisation',
    ],
    time: '1–2 weeks',
    rate: '$6,500 per build',
  },
  {
    id: 'graphic-design',
    name: 'Graphic design',
    summary: 'We design print pieces, presentations and social posts in your brand style.',
    items: [
      'Social posts and feed layouts',
      'Product graphics, print and brand assets',
      'Creative direction and posting strategy',
      'Monthly content calendar',
    ],
    time: 'Ongoing support',
    rate: '$2,000 per month',
  },
  {
    id: 'managed-hosting',
    name: 'Managed hosting',
    summary: 'We run the site and handle support directly.',
    items: [
      'Website hosting',
      'Security monitoring',
      'Weekly backups and speed checks',
      'Direct support',
    ],
    time: 'Ongoing',
    rate: '$99 per month',
  },
];
export function ServiceIndex() {
  return (
    <section className="wrap block">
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
        <h2>How we work</h2>
        <div className="steps">
          {[
            ['The brief', 'Tell us who your customers are and what they need to do.'],
            ['Scope', 'We agree on the message and decide which work comes first.'],
            ['Design', 'We check how the design works in use, whether it’s on a phone or a shop sign.'],
            [
              'Handover',
              'After launch, we check the work and show you how to use your files and tools.',
            ],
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
        title="Design Services in Edmonton & Calgary"
        description="Explore branding, website development, graphic design and managed hosting from NOX Studio. See what’s included, typical timelines and average rates."
      />
      <Intro title="Design services">
        <p>
          We design for small businesses and startups in Edmonton and Calgary. The rates below are
          averages. We agree on the work and the price before we start.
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
              <p className="mono">Average rate</p>
              <strong>{s.rate}</strong>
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
