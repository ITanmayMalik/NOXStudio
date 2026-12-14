import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEO from './SEO';
import { PROJECTS } from '../constants';

export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="wrap intro">
      <div>
        <p className="mono">{label}</p>
        <h1 className="pattern">
          <span className="crop">{title}</span>
        </h1>
      </div>
      {children}
    </section>
  );
}
export function StudioMark() {
  return (
    <div className="proof">
      <img src="/nox-white.svg" fetchPriority="high" alt="NOX Studio" width="412" height="160" />
      <span aria-hidden="true" />
    </div>
  );
}
export function WorkCard({ item, eager = false }: { item: (typeof PROJECTS)[number]; eager?: boolean }) {
  return (
    <Link className="work-card" to={'/portfolio/' + item.id}>
      <picture className="thumb">
        <source media="(max-width: 480px)" type="image/avif" srcSet={'/work/' + item.id + '-600.avif'} />
        <source type="image/avif" srcSet={'/work/' + item.id + '-800.avif'} />
        <img
          src={'/work/' + item.id + '-800.webp'}
          width="800"
          height="450"
          srcSet={'/work/' + item.id + '-480.webp 480w, /work/' + item.id + '-800.webp 800w'}
          sizes="(max-width:760px) 89vw, (min-width:1600px) 700px, 44vw"
          fetchPriority={eager ? 'high' : 'low'}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
        />
      </picture>
      <div className="meta mono">
        {item.category} <span>{item.year}</span>
      </div>
      <h3>
        {item.title} <ArrowUpRight />
      </h3>
    </Link>
  );
}
export function Missing() {
  return (
    <>
      <SEO title="Page not found" description="This page is out of frame." missing />
      <Intro label="404 / Page not found" title="Out of frame.">
        <Link className="btn" to="/">
          Back to home <ArrowUpRight />
        </Link>
      </Intro>
    </>
  );
}
