import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { PROJECTS } from '../constants';
import { ProjectScreen } from '../components/ProjectScreen';
import { ServiceIndex } from './Services';

const owned = PROJECTS.filter((p) => p.site);

function Showcase() {
  const [index, setIndex] = useState(0);
  const project = owned[index];
  return (
    <figure aria-label="Featured work" className="showcase">
      <Link to={'/portfolio/' + project.id} aria-label={'View ' + project.title}>
        <ProjectScreen project={project} eager />
      </Link>
      <figcaption>
        <span className="mono" aria-live="polite" aria-atomic="true">
          0{index + 1} / {project.title}
          {project.id === 'nox-archive' ? ' demo' : ''}
        </span>
        <button className="mono" onClick={() => setIndex((index + 1) % owned.length)}>
          Next project
        </button>
      </figcaption>
    </figure>
  );
}
export default function Home() {
  return (
    <>
      <SEO
        title="Alberta Branding & Web Design"
        description="NOX Studio designs brand identities and builds fast websites for small businesses and startups. Based in Calgary and Edmonton, we work across Alberta and beyond."
      />
      <section className="wrap hero home-hero">
        <div className="hero-text">
          <h1 className="pattern">
            Alberta <br />
            branding &amp; <br />
            web design<span aria-hidden="true">.</span>
          </h1>
          <p className="lead">
            We work with small businesses and startups in Edmonton and Calgary, from a first logo to a
            website your team can edit.
          </p>
          <div className="actions">
            <Link to="/portfolio" className="text-link">
              See the work
            </Link>
            <span>Taking new projects</span>
          </div>
        </div>
        <Showcase />
      </section>
      <section className="paper">
        <div className="wrap block selected">
          <div>
            <h2>Client work</h2>
            <Link to="/portfolio" className="text-link">
              All case studies
            </Link>
          </div>
          <div>
            {['brand-identity', 'photography-portfolio', 'artisan-bakery'].map((id, i) => {
              const project = PROJECTS.find((p) => p.id === id)!;
              return (
                <Link className="row" to={'/portfolio/' + id} key={id}>
                  <span className="mono">0{i + 1}</span>
                  <h3>{project.title}</h3>
                  <p className="mono">{project.location}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <ServiceIndex />
      <section className="paper">
        <div className="wrap outline">
          <h2>From brief to launch</h2>
          <div>
            <ol className="sequence">
              <li>Tell us what your customers need.</li>
              <li>Agree on scope and price.</li>
              <li>Check the design in use.</li>
              <li>Launch and hand over the files.</li>
            </ol>
            <Link to="/services#process" className="text-link">
              See how we work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
