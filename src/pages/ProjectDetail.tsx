import { Headline } from '../components/Motion';
import { ClientFrame, clientSites } from '../components/ClientFrame';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { PROJECTS, type ProjectId } from '../constants';

const CASE_STUDY_TITLES: Record<ProjectId, string> = {
  'cafe-upgrade': 'Café Identity & Site',
  'nox-archive': 'NOX Archive',
  'vancouver-ice-cream': 'Ice Cream Preorders',
  'photography-portfolio': 'Photography Portfolio',
  'the-nox-projects': 'The NOX Projects',
  'la-clothing-brand': 'LA Clothing Label',
  'catering-service-edmonton': 'Catering Enquiries',
  'artisan-bakery': 'Bakery Ordering App',
  'clothingsite-toronto': 'Clothing Store & App',
  'brand-identity': 'Apparel Identity',
  'plumbing-service': 'Plumbing Website',
  'event-hosting': 'Event Bookings',
  'startup-marketing': 'Startup Website',
};
import { projectStories } from '../projectStories';
import { Missing } from '../components/Layout';
import { ProjectScreen } from '../components/ProjectScreen';

export default function ProjectDetail() {
  const { id } = useParams();
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) return <Missing />;
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const base = '/work/' + project.id;
  const embedded = Boolean(clientSites[project.id]);
  const details = projectStories[project.id];
  const story = (
    <div className="story">
      <div>
        <span className="mono">01</span>
        <h2>Problem</h2>
        <p>{details.problem}</p>
      </div>
      <div>
        <span className="mono">02</span>
        <h2>What I did</h2>
        <p>{details.work}</p>
      </div>
      <div>
        <span className="mono">03</span>
        <h2>What it does</h2>
        <div className="story-copy">
          <p>{details.functionality}</p>
          {project.site && (
            <a className="text-link" href={'https://' + project.site}>
              Visit {project.site}
            </a>
          )}
        </div>
      </div>
    </div>
  );
  return (
    <>
      <SEO title={CASE_STUDY_TITLES[project.id]} description={project.work} project={project} />
      <article>
        <div className="wrap case">
          <div className="case-nav">
            <Link viewTransition to="/portfolio" className="text-link">
              All work
            </Link>
            <span className="mono">Case study / {project.displayId}</span>
          </div>
          <Headline>{project.title}</Headline>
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
            {story}
            <Link viewTransition className="btn quote" to="/contact">
              Request a quote
            </Link>
            <Link viewTransition to={'/portfolio/' + next.id} className="next">
              <span className="mono">Next project</span>
              {next.title}
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
