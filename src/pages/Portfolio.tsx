import { useState } from 'react';
import SEO from '../components/SEO';
import { Intro, WorkCard } from '../components/Layout';
import { PROJECTS } from '../constants';

export default function Portfolio() {
  const [filter, choose] = useState('All');
  const projects = PROJECTS.filter(
    (p) => filter === 'All' || p.category.includes(filter === 'Application' ? 'App' : filter),
  );
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        media="(max-width:480px)"
        href={'/work/' + PROJECTS[0].id + '-600.avif'}
        fetchPriority="high"
      />
      <SEO
        title="Design Portfolio | Alberta Branding, Web & Apps"
        description="Explore the studio’s work in brand identity, websites, custom apps and managed hosting, from Alberta cafés to clothing labels."
      />
      <Intro label="Selected projects" title="Design portfolio">
        <p>
          Explore our design portfolio by service, or open a project to see the brief and what we built.
        </p>
      </Intro>
      <section aria-label="Projects" className="paper">
        <div className="wrap block gallery">
          <div className="filters" role="group" aria-label="Filter projects">
            {['All', 'Branding', 'Web', 'Application', 'Hosting'].map((name) => (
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
          <h2 className="sr" aria-live="polite">
            {projects.length} projects
          </h2>
          <div className={filter === 'All' ? 'collection all-work' : 'collection'}>
            {projects.map((item, i) => (
              <WorkCard key={item.id} item={item} eager={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
