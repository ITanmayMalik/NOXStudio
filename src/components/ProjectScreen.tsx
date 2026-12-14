import { useState } from 'react';
import type { Project } from '../constants';

export function ProjectNote() {
  return (
    <p className="project-note">
      I host every site in this portfolio. I changed the client names and recreated the visuals and
      websites to protect their privacy.
    </p>
  );
}

export function ProjectScreen({
  project,
  eager = false,
  detail = false,
  slide,
}: {
  project: Project;
  eager?: boolean;
  detail?: boolean;
  slide?: boolean;
}) {
  const base = '/work/' + project.id;
  const [fallback, setFallback] = useState<string>();
  return (
    <picture
      className={slide === undefined ? 'crop' : slide ? 'current' : undefined}
      aria-hidden={slide === false ? true : undefined}
    >
      {!fallback && (
        <>
          <source media="(max-width: 480px)" type="image/avif" srcSet={base + '-600.avif'} />
          <source media="(max-width: 960px)" type="image/avif" srcSet={base + '-800.avif'} />
        </>
      )}
      <img
        src={fallback ?? base + '-800.webp'}
        onError={(event) => {
          if (fallback) return;
          const alternate = event.currentTarget.currentSrc.endsWith('-800.webp')
            ? '-480.webp'
            : '-800.webp';
          setFallback(base + alternate);
        }}
        srcSet={
          fallback
            ? undefined
            : base + '-480.webp 480w, ' + base + '-800.webp 800w, ' + base + '-1600.webp 1600w'
        }
        sizes={
          detail
            ? '(max-width: 760px) 86vw, (min-width: 1600px) 1080px, 67vw'
            : '(max-width: 760px) 86vw, (min-width: 1600px) 880px, 55vw'
        }
        alt={project.alt}
        width="1600"
        height="900"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
      />
    </picture>
  );
}
