import { clientSites } from '../components/ClientFrame';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { ProjectNote, ProjectScreen } from '../components/ProjectScreen';
import { FEATURED_COUNT, PROJECTS } from '../constants';

function Website({ id, site, title }: { id: string; site?: string; title: string }) {
  if (clientSites[id]) return null;
  return (
    <a
      className="text-link open-site"
      aria-label={(site ? 'View website for ' : 'Interactive preview for ') + title}
      href={site ? 'https://' + site : '/portfolio/' + id + '/preview'}
    >
      {site ? 'View website' : 'Interactive preview'}
    </a>
  );
}
const filters = ['All', 'Branding', 'Web', 'Apps', 'Hosting', 'My projects'];
export default function Portfolio() {
  const [filter, choose] = useState('All');
  const projects = PROJECTS.filter(
    (p) =>
      filter === 'All' ||
      (filter === 'My projects' ? !!p.site : p.category.includes(filter === 'Apps' ? 'App' : filter)),
  );
  const limit = filter === 'All' ? FEATURED_COUNT : projects.length;
  const rest = projects.slice(limit);
  return (
    <>
      <SEO
        title="Design Portfolio | Alberta Branding, Web & Apps"
        description="Browse my design portfolio, from a Kelowna café to a Vancouver ice cream shop. Explore the client homepages and view the original NOX projects."
      />
      <div className="wrap portfolio">
        <div className="portfolio-heading">
          <h1 className="crop page-heading">Design portfolio</h1>
          <ProjectNote />
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button
              key={name}
              className="mono"
              aria-pressed={name === filter}
              onClick={() => choose(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p className="sr" role="status">
          {projects.length} projects
        </p>
        <section aria-label={filter === 'All' ? 'Featured case studies' : filter}>
          {projects.slice(0, limit).map((p, i) => (
            <article className={p.site ? 'case-preview own' : 'case-preview'} key={p.id}>
              <ProjectScreen project={p} eager={i === 0} />
              <div className="case-summary">
                <p className="mono">
                  <span>{p.displayId}</span> {p.client}
                </p>
                <h2>{p.title}</h2>
                <p>{p.work}</p>
                {p.functionality && (
                  <p className="functionality">
                    <span className="mono">What it does</span>
                    {p.functionality}
                  </p>
                )}
                <div className="case-links">
                  <Link
                    to={'/portfolio/' + p.id}
                    className="read-study"
                    aria-label={'Read case study for ' + p.title}
                  >
                    <span className="text-link">Read case study</span>
                  </Link>
                  <Website {...p} />
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
      {!!rest.length && (
        <section className="paper">
          <div className="wrap block more-work">
            <h2 className="section-head">More work</h2>
            {rest.map((p) => (
              <div key={p.id} className="row">
                <Link className="case-title" to={'/portfolio/' + p.id}>
                  <span className="mono">{p.displayId}</span>
                  <h3>{p.title}</h3>
                </Link>
                <p>{p.category}</p>
                {clientSites[p.id] ? (
                  <Link
                    className="pilot-thumbnail"
                    to={`/portfolio/${p.id}`}
                    aria-label={`Read case study for ${p.title}`}
                  >
                    <ProjectScreen project={p} />
                  </Link>
                ) : (
                  <Website {...p} />
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
