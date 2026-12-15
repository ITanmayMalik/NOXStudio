import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

export const pages = [
  ['Home', '/'],
  ['Portfolio', '/portfolio'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

export default function Navigation() {
  const isContact = useLocation().pathname === '/contact';
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const compact = () => header.current?.classList.toggle('compact', window.scrollY > 48);
    compact();
    window.addEventListener('scroll', compact, { passive: true });
    return () => window.removeEventListener('scroll', compact);
  }, []);
  return (
    <header
      ref={header}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap bar">
        <Link
          viewTransition
          className="logo"
          to="/"
          aria-label="NOX Studio home"
          onClick={() => setOpen(false)}
        >
          <picture>
            <source media="(max-width: 520px)" srcSet="/symbol.svg" />
            <img src="/nox-black.svg" width="152" height="59" alt="NOX Studio" />
          </picture>
        </Link>
        <button
          className="toggle mono"
          type="button"
          ref={toggle}
          aria-label={open ? 'Close menu' : 'Menu'}
          aria-controls="primary"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={'mono main-nav' + (open ? ' open' : '')} id="primary" aria-label="Main">
          {pages
            .filter(([, path]) => path !== '/contact')
            .map(([name, to]) => (
              <NavLink viewTransition key={to} to={to} onClick={() => setOpen(false)}>
                {name}
              </NavLink>
            ))}
        </nav>
        {!isContact && (
          <Link viewTransition to="/contact" className="btn quote" onClick={() => setOpen(false)}>
            Get a quote
          </Link>
        )}
      </div>
    </header>
  );
}
