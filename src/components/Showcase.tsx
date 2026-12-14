import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ProjectScreen } from './ProjectScreen';

const projects = ['the-nox-projects', 'nox-archive'].map(
  (id) => PROJECTS.find((project) => project.id === id)!,
);

export function Showcase() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  function move(by: number) {
    setIndex((current) => (current + by + projects.length) % projects.length);
  }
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
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}>
          ←
        </button>
        <button type="button" aria-label="Next project" onClick={() => move(1)}>
          →
        </button>
      </figcaption>
    </figure>
  );
}
