import { Headline } from '../components/Motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Showcase } from '../components/Showcase';
import { family } from '../components/Footer';
import { services } from '../serviceCatalog';

export default function About() {
  return (
    <>
      <SEO
        title="About"
        description="NOX Studio is founded by Tanmay Malik (Tan) as part of The NOX Projects. Direct branding, web, app, and software work from Edmonton and Calgary, Alberta."
      />
      <section className="wrap hero about-hero">
        <div className="hero-text">
          <Headline>About the studio.</Headline>
          <p className="lead">
            Founded by Tanmay Malik, NOX Studio works directly from Edmonton and Calgary with business owners and
            startups across Alberta and around the world.
          </p>
          <p className="lead">
            We design brand kits and build websites and apps for the web, iOS and Android. If a tool you
            use at work is missing a feature, we can build it for you.
          </p>
        </div>
        <Showcase />
      </section>
      <section className="paper">
        <div className="wrap block family">
          <Headline level={2}>Companies and projects</Headline>
          {family.map(([name, url], i) => (
            <a className="row" href={url} key={name}>
              <span className="mono">0{i + 1}</span>
              <h3>{name}</h3>
              <p>
                {
                  [
                    'The parent company of NOX Studio. We built its website to bring the studio, NOX Afterhours and NOX Archive together.',
                    'A luxury streetwear label.',
                    'We built this workspace so teams can keep project files, tasks and conversations together on a phone or desktop.',
                  ][i]
                }
              </p>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap outline">
        <div>
          <Headline level={2}>Studio services</Headline>
          <Link viewTransition to="/services" className="text-link">
            Rates and timelines
          </Link>
        </div>
        <div>
          {services.map((s) => (
            <Link viewTransition key={s.id} className="service-short" to={'/services#' + s.id}>
              <strong>{s.name}</strong>
              <span className="mono">{s.time}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
