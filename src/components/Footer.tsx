import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { pages } from './Navigation';

export const policies = [
  ['Terms of Service', '/terms'],
  ['Privacy Policy', '/privacy'],
  ['Acceptable Use', '/acceptable-use'],
  ['Cookie Notice', '/cookie-notice'],
];
export const family = [
  ['The NOX Projects', 'https://thenoxprojects.com'],
  ['NOX Afterhours', 'https://www.noxafterhours.com'],
  ['NOX Archive', 'https://noxarchive.ca'],
];
export default function Footer() {
  const { pathname } = useLocation();
  const showInvite = pathname !== '/contact' && !pathname.startsWith('/portfolio/');
  return (
    <footer>
      <div className="wrap">
        {showInvite && (
          <div className="foot-intro">
            <h2>
              Tell us what you’re building<span>.</span>
            </h2>
            <Link className="btn" to="/contact">
              Start your project <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
        <div className="foot-nav">
          <div>
            <Link className="logo" to="/">
              <img src="/nox-white.svg" alt="NOX Studio home" loading="lazy" width="152" height="59" />
            </Link>
            <p>Calgary &amp; Edmonton, Alberta, Canada</p>
            <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>
          </div>
          {[
            ['Studio', pages],
            ['Legal', policies],
            ['Network', family],
          ].map(([label, items]: [string, string[][]]) => (
            <nav key={label} aria-label={'Footer ' + label}>
              <p className="mono">{label}</p>
              {items.map(([title, url]) =>
                url.startsWith('/') ? (
                  <Link to={url} key={url}>
                    {title}
                  </Link>
                ) : (
                  <a key={url} href={url}>
                    {title} <ArrowUpRight size={14} />
                  </a>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="base mono">
          <span>© {new Date().getFullYear()} The NOX Projects</span>
          <a href="https://www.instagram.com/noxstdio/">Instagram</a>
          <a href="https://linkedin.com/company/noxstdio/">LinkedIn</a>
          <a href="#top" id="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
