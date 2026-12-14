import { questions } from '../faq';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import { Intro } from '../components/Layout';

export const services = [
  {
    id: 'branding',
    name: 'Branding',
    summary: 'A logo, colours and type your team can use consistently.',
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
    summary: 'A fast site that fits your brand and is easy to edit.',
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
    summary: 'Print, social posts and presentations that look like you.',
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
    summary: 'We keep your site running and answer when you need help.',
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
          Details &amp; rates <ArrowUpRight size={16} />
        </Link>
      </div>
      {services.map((s, i) => (
        <Link key={s.id} className="row" to={'/services#' + s.id}>
          <span className="mono">0{i + 1}</span>
          <h3>{s.name}</h3>
          <p>{s.summary}</p>
          <ArrowUpRight />
        </Link>
      ))}
    </section>
  );
}
export function Process() {
  return (
    <section className="paper">
      <div className="wrap block">
        <h2>Our process</h2>
        <div className="steps">
          {[
            ['Discovery', 'Tell us how the business works, who you serve and what gets in the way.'],
            ['Strategy', 'We agree on the message, the scope and what comes first.'],
            [
              'Design',
              'We try the design on the things your customers see and use, from a phone screen to a sign.',
            ],
            [
              'Handover',
              'We launch, check the details and show you how to use the files and tools you own.',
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
      <Intro label="Edmonton / Calgary" title="Design services">
        <p>
          Our design services cover branding, web development and graphics. We also manage hosting. These
          rates are averages. We’ll agree on the scope and price with you before work begins.
        </p>
      </Intro>
      <div className="paper">
        {services.map((s, i) => (
          <section key={s.id} className="wrap service" id={s.id} tabIndex={-1}>
            <div>
              <p className="mono">0{i + 1} / Services</p>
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
                Get a quote <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <Process />
      <section className="wrap block faq" id="questions">
        <h2>Common questions</h2>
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
