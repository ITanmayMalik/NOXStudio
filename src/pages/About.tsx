import { ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import { StudioMark } from '../components/Layout';
import { family } from '../components/Footer';
import { ServiceIndex } from './Services';

export default function About() {
  return (
    <>
      <SEO
        title="About Our Alberta Design Studio"
        description="Meet NOX Studio, a small design studio based in Calgary and Edmonton. We build brands and websites for businesses in Alberta and around the world."
      />
      <section className="wrap hero">
        <div className="hero-text">
          <p className="mono">About / Calgary &amp; Edmonton</p>
          <h1 className="pattern">
            About our <br />
            Alberta <br />
            design studio<span aria-hidden="true">.</span>
          </h1>
          <p className="lead">
            Our Alberta design studio works from Calgary and Edmonton. We work directly with business
            owners and startups here and around the world.
          </p>
          <p className="lead">
            We start with what your customers need to know. Then we build the identity, website and
            everyday materials around that message.
          </p>
        </div>
        <div className="crop feature">
          <StudioMark />
        </div>
      </section>
      <section className="paper">
        <div className="wrap block">
          <h2>Our family</h2>
          {family.map(([name, url], i) => (
            <a className="row" href={url} key={name}>
              <span className="mono">0{i + 1}</span>
              <h3>{name}</h3>
              <p>{['Our parent company.', 'Our luxury streetwear label.', 'noxarchive.ca'][i]}</p>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <ServiceIndex />
    </>
  );
}
