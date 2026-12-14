import { animate } from 'motion/mini';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { useReducedMotion } from './Motion';
import { ProjectScreen } from './ProjectScreen';

const projects = ['the-nox-projects', 'nox-archive'].map((id) =>
  PROJECTS.find((project) => project.id === id)!,
);

export function Showcase({ autoplay = false }: { autoplay?: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const figure = useRef<HTMLElement>(null);
  const last = useRef(index);
  const project = projects[index];
  const playing = autoplay && !reduced && !paused && !hovered && !focused && inView && visible;

  useEffect(() => {
    if (!autoplay || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(figure.current!);
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [autoplay]);

  function move(by: number) {
    setIndex((current) => (current + by + projects.length) % projects.length);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => move(1), 6000);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  useLayoutEffect(() => {
    const changed = last.current !== index;
    last.current = index;
    if (reduced || !changed) return;
    const slide = figure.current!.querySelector('picture.current')!;
    const wipe = animate(
      slide,
      { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'] },
      { duration: 0.24, ease: 'easeOut' },
    );
    return () => wipe.cancel();
  }, [index, reduced]);

  return (
    <figure
      aria-label="Featured work"
      className="showcase"
      ref={figure}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <Link
        viewTransition
        className="showcase-frame crop"
        to={'/portfolio/' + project.id}
        aria-label={'View ' + project.title}
      >
        {projects.map((entry, i) => (
          <ProjectScreen key={entry.id} project={entry} eager={i === 0} slide={i === index} />
        ))}
      </Link>
      <figcaption>
        <span className="mono" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          0{index + 1} / {project.title}
          {project.id === 'nox-archive' ? ' demo' : ''}
        </span>
        {autoplay && (
          <button
            type="button"
            className="playback"
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setPaused(!paused)}
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d={paused ? 'M3 1L15 8 3 15Z' : 'M3 1H6V15H3ZM10 1H13V15H10Z'} />
            </svg>
          </button>
        )}
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}>
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" aria-label="Next project" onClick={() => move(1)}>
          <span aria-hidden="true">→</span>
        </button>
      </figcaption>
    </figure>
  );
}
