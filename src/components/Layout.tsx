import { Headline } from './Motion';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

export function Intro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="wrap intro">
      <div>
        <Headline>{title}</Headline>
      </div>
      {children}
    </section>
  );
}
export function Missing() {
  return (
    <>
      <SEO title="Page Not Found" description="The requested page could not be found." missing />
      <Intro title="404. Page not found">
        <Link viewTransition className="btn" to="/">
          Back to home
        </Link>
      </Intro>
    </>
  );
}
