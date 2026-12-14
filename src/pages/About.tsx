import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { StudioMark } from '../components/Layout';
import { family } from '../components/Footer';
import { services } from './Services';

export default function About() {
  return (
    <>
      <SEO
        title="About Our Alberta Design Studio"
        description="NOX Studio is part of The NOX Projects. We work directly with business owners and startups from our Alberta design studio in Edmonton and Calgary."
      />
      <section className="wrap hero">
        <div className="hero-text">
          <h1 className="pattern">
            Our Alberta
            <br />
            design studio<span aria-hidden="true">.</span>
          </h1>
          <p className="lead">
            We work from Calgary and Edmonton, directly with business owners and startups in Alberta and
            around the world.
          </p>
          <p className="lead">
            We start with what customers need to know about your business. That shapes the words on the
            website and how your brand looks in print.
          </p>
        </div>
        <div className="crop feature">
          <StudioMark />
        </div>
      </section>
      <section className="paper">
        <div className="wrap block family">
          <h2>Companies and projects</h2>
          {family.map(([name, url], i) => (
            <a className="row" href={url} key={name}>
              <span className="mono">0{i + 1}</span>
              <h3>{name}</h3>
              <p>{['Our parent company', 'Our luxury streetwear label', 'Our workspace app'][i]}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap outline">
        <div>
          <h2>Studio services</h2>
          <Link to="/services" className="text-link">
            Rates and timelines
          </Link>
        </div>
        <div>
          {services.map((s) => (
            <Link key={s.id} className="service-short" to={'/services#' + s.id}>
              <strong>{s.name}</strong>
              <span className="mono">{s.time}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
