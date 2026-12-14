import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import SEO from '../components/SEO';
import { PROJECTS } from '../constants';
import { Missing } from '../components/Layout';
import { ProjectNote, ProjectScreen } from '../components/ProjectScreen';

export default function ProjectDetail() {
  const { id } = useParams();
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) return <Missing />;
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const base = '/work/' + project.id;
  return (
    <>
      <SEO title={project.title + ' Case Study'} description={project.problem + ' ' + project.work} />
      <article>
        <div className="wrap case">
          <div className="case-nav">
            <Link to="/portfolio" className="text-link">
              <ArrowLeft size={16} /> All work
            </Link>
            <span className="mono">Case study / {project.displayId}</span>
          </div>
          <h1 className="pattern">{project.title}</h1>
          <div className="mono facts">
            <span>{project.client}</span>
            <span>{project.category}</span>
            {project.site ? (
              <a className="text-link" href={'https://' + project.site}>
                {project.site}
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span>
                {project.location} / {project.year}
              </span>
            )}
          </div>
          <div className="screens">
            <a href={base + '-1600.webp'} aria-label="Open full-size desktop screen">
              <ProjectScreen project={project} eager detail />
              <span className="mono">
                Desktop <Maximize2 size={16} />
              </span>
            </a>
            <a href={base + '-phone.webp'} aria-label="Open full-size phone screen">
              <img
                src={base + '-phone.webp'}
                width="780"
                height="1688"
                alt={project.alt + ' on a phone'}
                loading="lazy"
              />
              <span className="mono">
                Phone <Maximize2 size={16} />
              </span>
            </a>
          </div>
          <ProjectNote />
        </div>
        <section className="paper">
          <div className="wrap block">
            <div className="steps story">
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
                <h2>{project.result ? 'Result' : 'Live project'}</h2>
                {project.result ? (
                  <p>{project.result}</p>
                ) : (
                  <a className="text-link" href={'https://' + project.site}>
                    Visit {project.site}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
            <Link className="btn quote" to="/contact">
              Request a quote <ArrowUpRight size={18} />
            </Link>
            <Link to={'/portfolio/' + next.id} className="next">
              <span className="mono">Next project</span>
              {next.title}
              <ArrowRight />
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
