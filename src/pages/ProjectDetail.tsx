import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { PROJECTS } from '../constants';
import { Missing } from '../components/Layout';

export default function ProjectDetail() {
  const { id } = useParams();
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) return <Missing />;
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const base = '/work/' + project.id;
  return (
    <>
      <SEO title={project.title} description={project.problem + ' ' + project.system} />
      <section className="wrap case">
        <Link to="/portfolio" className="text-link">
          <ArrowLeft size={16} /> All work
        </Link>
        <h1 className="pattern">{project.title}</h1>
        <div className="mono facts">
          <span>
            {project.displayId} / {project.category}
          </span>
          <span>
            {project.location} / {project.year}
          </span>
        </div>
        <a className="crop" href={base + '-1600.webp'} aria-label="Open full size project image">
          <img
            src={base + '-800.webp'}
            srcSet={base + '-480.webp 480w, ' + base + '-800.webp 800w, ' + base + '-1600.webp 1600w'}
            sizes="(min-width:1600px) 1440px, 90vw"
            width="1600"
            height="900"
            alt={project.alt}
            fetchPriority="high"
          />
        </a>
      </section>
      <section className="paper">
        <div className="wrap block">
          <div className="steps story">
            {[
              ['Brief', project.problem],
              ['Approach', project.system],
              ['Result', project.result],
            ].map(([title, copy], i) => (
              <div key={title}>
                <span className="mono">0{i + 1}</span>
                <h2>{title}</h2>
                <p>{copy}</p>
              </div>
            ))}
          </div>
          <Link to={'/portfolio/' + next.id} className="next">
            <span className="mono">Next project</span>
            {next.title}
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
