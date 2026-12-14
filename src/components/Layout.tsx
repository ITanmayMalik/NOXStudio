import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

export function Intro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="wrap intro">
      <div>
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
export function Missing() {
  return (
    <>
      <SEO title="Page not found" description="The requested page could not be found." missing />
      <Intro title="404. Page not found">
        <Link className="btn" to="/">
          Back to home
        </Link>
      </Intro>
    </>
  );
}
