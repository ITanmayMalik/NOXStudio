import { animate } from 'motion/mini';
import { Headline, useReducedMotion } from '../components/Motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { ProjectFacts } from '../components/ProjectFacts';
import { readNavigationState, saveNavigationState, portfolioFilterKey, lastPortfolioFilterKey } from '../lib/portfolioNavigation';
import SEO from '../components/SEO';
import { ProjectNote, ProjectScreen } from '../components/ProjectScreen';
import { FEATURED_COUNT, PROJECTS } from '../constants';

function Website({ site, title }: { site?: string; title: string }) {
  return site ? (
    <a className="text-link open-site" aria-label={'View website for ' + title} href={'https://' + site}>
      View website
    </a>
  ) : null;
}
const filters = ['All', 'Branding', 'Web', 'Apps', 'Hosting', 'Our projects'];
export default function Portfolio() {
  const [filter, choose] = useState('All');
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    if (navigation !== 'POP' && !location.state?.restorePortfolio) return;
    const saved = readNavigationState(portfolioFilterKey(location.key))
      ?? (location.state?.restorePortfolio ? readNavigationState(lastPortfolioFilterKey) : null);
    if (saved && filters.includes(saved)) choose(saved);
  }, [location.key, location.state, navigation]);
  useLayoutEffect(() => {
    saveNavigationState(portfolioFilterKey(location.key), filter);
    saveNavigationState(lastPortfolioFilterKey, filter);
  }, [filter, location.key]);
  const list = useRef<HTMLElement>(null);
  const before = useRef(new Map<string, number>());
  const reduced = useReducedMotion();
  function filterProjects(name: string) {
    if (name === filter) return;
    if (!reduced) {
      for (const card of list.current!.querySelectorAll<HTMLElement>('article')) {
        before.current.set(card.id, card.getBoundingClientRect().top);
      }
    }
    choose(name);
  }
  useLayoutEffect(() => {
    const positions = before.current;
    if (!positions.size || reduced) {
      positions.clear();
      return;
    }
    const animations = [...list.current!.querySelectorAll<HTMLElement>('article')].flatMap((card) => {
      const bounds = card.getBoundingClientRect();
      if (bounds.top > window.innerHeight || bounds.bottom < 0) return [];
      const old = positions.get(card.id);
      // Limit travel when the first match was several screens away.
      const dy = old == null ? 24 : Math.max(-72, Math.min(72, old - bounds.top));
      const animation = animate(
        card,
        {
          transform: ['translateY(' + dy + 'px)', 'translateY(0)'],
          clipPath: ['inset(0 0 12%)', 'inset(0 0 0%)'],
        },
        { duration: 0.24, ease: 'easeOut' },
      );
      animation.then(() => {
        card.style.removeProperty('clip-path');
        card.style.removeProperty('transform');
      });
      return [animation];
    });
    positions.clear();
    return () => animations.forEach((animation) => animation.cancel());
  }, [filter, reduced]);
  const projects = PROJECTS.filter(
    (p) =>
      filter === 'All' ||
      (filter === 'Our projects' ? !!p.site : p.category.includes(filter === 'Apps' ? 'App' : filter)),
  );
  const limit = filter === 'All' ? FEATURED_COUNT : projects.length;
  const rest = projects.slice(limit);
  return (
    <>
      <SEO
        title="Portfolio"
        description="Explore NOX Studio websites, apps and branding, with client case studies and our own ventures."
      />
      <div className="wrap portfolio">
        <div className="portfolio-heading">
          <Headline>Design portfolio</Headline>
          <ProjectNote />
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button
              key={name}
              className="mono"
              aria-pressed={name === filter}
              onClick={() => filterProjects(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p className="sr" role="status">
          {projects.length} projects
        </p>
        <section ref={list} aria-label={filter === 'All' ? 'Featured case studies' : filter}>
          {projects.slice(0, limit).map((p, i) => (
            <article id={p.id} className={p.site ? 'case-preview own' : 'case-preview'} key={p.id}>
              <ProjectScreen project={p} eager={i === 0} />
              <div className="case-summary">
                <p className="mono case-number">Project {p.displayId}</p>
                <h2>{p.title}</h2>
                <ProjectFacts project={p} compact />
                <p>{p.work}</p>
                {p.functionality && (
                  <p className="functionality">
                    <span className="mono">What it does</span>
                    {p.functionality}
                  </p>
                )}
                <div className="case-links">
                  <Link
                    viewTransition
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
            <div className="project-grid">
              {rest.map((p) => (
                <article key={p.id}>
                  <Link viewTransition to={'/portfolio/' + p.id}>
                    <ProjectScreen project={p} />
                    <p className="mono">
                      Project {p.displayId}
                    </p>
                    <h3>{p.title}</h3>
                    <ProjectFacts project={p} compact />
                  </Link>
                  <Website {...p} />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
