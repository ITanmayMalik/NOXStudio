import { servicePages } from '../servicePages';
import { Link, useLocation } from 'react-router-dom';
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
  const related: Record<string, [string, string, string]> = {
    '/privacy': ['How does this site use cookies?', 'Cookie notice', '/cookie-notice'],
    '/cookie-notice': ['What happens to an enquiry?', 'Privacy policy', '/privacy'],
    '/terms': ['What content can be hosted?', 'Acceptable use', '/acceptable-use'],
    '/acceptable-use': ['Who manages hosting?', 'Hosting terms', '/terms'],
  };
  const policy = related[pathname];
  const showInvite = pathname !== '/contact' && !pathname.startsWith('/portfolio/');
  return (
    <footer>
      <div className="wrap">
        {showInvite && (
          <div className="foot-intro">
            {policy ? (
              <>
                <h2>{policy[0]}</h2>
                <Link viewTransition className="btn" to={policy[2]}>
                  {policy[1]}
                </Link>
              </>
            ) : (
              <>
                <h2>Tell us about your project.</h2>
                <Link viewTransition className="btn" to="/contact">
                  Get a quote
                </Link>
              </>
            )}
          </div>
        )}
        <div className="foot-nav">
          <div className="foot-brand">
            <Link viewTransition className="logo" to="/">
              <img src="/nox-white.svg" alt="NOX Studio home" loading="lazy" width="152" height="59" />
            </Link>
            <p>Calgary &amp; Edmonton, Alberta, Canada</p>
            <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>
          </div>
          {[
            ['Studio', pages],
            ['Edmonton services', servicePages.map((p, i)=>[['Web design', 'Branding & graphic design', 'App development'][i],'/services/'+p.slug])],
            ['Legal', policies],
            ['Other sites', family],
          ].map(([label, items]: [string, string[][]]) => (
            <nav key={label} aria-label={'Footer ' + label}>
              <p className="mono">{label}</p>
              {items.map(([title, url]) =>
                url.startsWith('/') ? (
                  <Link viewTransition to={url} key={url}>
                    {title}
                  </Link>
                ) : (
                  <a key={url} href={url}>
                    {title}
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
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
