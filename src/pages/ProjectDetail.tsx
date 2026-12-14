import { ClientFrame, clientSites } from '../components/ClientFrame';
import Exhibit from './Exhibit';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { PROJECTS } from '../constants';
import { Missing } from '../components/Layout';
import { ProjectScreen } from '../components/ProjectScreen';

export default function ProjectDetail() {
  const { id } = useParams();
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) return <Missing />;
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const basePreview = '/portfolio/' + project.id + '/preview';
  const base = '/work/' + project.id;
  const embedded = Boolean(clientSites[project.id]);
  const story = (
    <div className="story">
      <div>
        <span className="mono">01</span>
        <h2>Problem</h2>
        <p>{project.problem}</p>
      </div>
      <div>
        <span className="mono">02</span>
        <h2>What I did</h2>
        <p>{project.work}</p>
      </div>
      <div>
        <span className="mono">03</span>
        <h2>{project.functionality ? 'What it does' : 'Live project'}</h2>
        {project.functionality ? (
          <p>{project.functionality}</p>
        ) : (
          <a className="text-link" href={'https://' + project.site}>
            Visit {project.site}
          </a>
        )}
      </div>
    </div>
  );
  return (
    <>
      <SEO title={project.title + ' Case Study'} description={project.problem + ' ' + project.work} />
      <article>
        <div className="wrap case">
          <div className="case-nav">
            <Link to="/portfolio" className="text-link">
              All work
            </Link>
            <span className="mono">Case study / {project.displayId}</span>
          </div>
          <h1 className="crop page-heading">{project.title}</h1>
          <div className="mono facts">
            <span>{project.client}</span>
            <span>{project.category}</span>
            {project.site ? (
              <span>{project.site}</span>
            ) : (
              <span>
                {project.location} / {project.year}
              </span>
            )}
          </div>
          {embedded ? (
            <ClientFrame key={project.id} id={project.id} />
          ) : (
            <>
              {!project.site && (
                <>
                  <div className="case-source">
                    <p className="project-note">
                      I changed the client’s name and recreated the visuals and website for this
                      portfolio.
                    </p>
                    <a className="text-link" href={basePreview}>
                      Interactive preview
                    </a>
                  </div>
                  <Exhibit key={project.id} id={project.id} />
                </>
              )}
              {!project.site && story}
              {!project.site && (
                <h2 className="mono preview-label">
                  {project.id === 'brand-identity' ? 'Storefront preview' : 'Recreated homepage'}
                </h2>
              )}
              <div className="screens">
                <a href={base + '-1600.webp'} aria-label="Desktop / Full size">
                  <ProjectScreen project={project} eager detail />
                  <span className="mono">Desktop / Full size</span>
                </a>
                <a href={base + '-phone.webp'} aria-label="Phone / Full size">
                  <img
                    src={base + '-phone.webp'}
                    width="780"
                    height="1688"
                    alt={project.alt + ' on a phone'}
                    loading="lazy"
                  />
                  <span className="mono">Phone / Full size</span>
                </a>
              </div>
              {project.site ? (
                <p className="project-note">
                  {project.id === 'nox-archive'
                    ? 'I built NOX Archive. These screens show the demo workspace.'
                    : 'I built this homepage for The NOX Projects.'}
                </p>
              ) : null}
            </>
          )}
        </div>
        <section className="paper">
          <div className="wrap block">
            {(embedded || project.site) && story}
            <Link className="btn quote" to="/contact">
              Request a quote
            </Link>
            <Link to={'/portfolio/' + next.id} className="next">
              <span className="mono">Next project</span>
              {next.title}
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
