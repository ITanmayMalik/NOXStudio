import { analyticsEnabled } from '../seoConfig';
import { NavLink } from 'react-router-dom';
import { Intro } from '../components/Layout';
import SEO from '../components/SEO';
import { policies } from '../components/Footer';
export default function CookieNotice() {
  return (
    <>
      <SEO
        title="Cookie Notice"
        description="How the NOX Studio website uses browser storage, technical information and external links."
      />
      <Intro title="Cookie Notice">
        <p className="mono">Last updated December 14, 2026 · Calgary, Alberta</p>
      </Intro>
      <div className="paper">
        <nav className="wrap policies mono" aria-label="Legal documents">
          {policies.map(([name, to]) => (
            <NavLink viewTransition to={to} key={to}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="wrap legal"><p>{analyticsEnabled ? "Optional Google Analytics and/or Microsoft Clarity measurement is enabled. Providers may use cookies and process browsing, device and interaction data outside Canada. Contact info@noxstdio.com about your preferences." : "Analytics and session recording are disabled; no measurement cookies are set."}</p>
          <div>
            <div>
              <h2>01. Cookies on this site</h2>
              <p>
                {analyticsEnabled ? 'Optional measurement may use cookies. Contact us about your preferences.' : 'The website does not set analytics or advertising cookies. You can request a quote without accepting cookies.'}
              </p>
            </div>
            <div>
              <h2>02. Browsing and forms</h2>
              <p>
                Your portfolio filters and form entries stay in the open page. We do not store them in
                local storage. Your browser may offer autofill or cache files such as fonts and images.
                You can manage those features in your browser settings.
              </p>
            </div>
            <div>
              <h2>03. Measurement and security</h2>
              <p>
                {analyticsEnabled ? 'Optional measurement is enabled as described above. The' : 'The studio site does not run analytics tags, advertising pixels or session recording. The'}
                server limits requests using IP addresses. See the{' '}
                <NavLink viewTransition to="/privacy">privacy policy</NavLink> for more about security and enquiry
                handling.
              </p>
            </div>
            <div>
              <h2>04. Other sites</h2>
              <p>
                When you follow a link to another website, its own policies apply. If you view this site
                inside a preview, the surrounding site may have its own cookies or settings.
              </p>
            </div>
          </div>
          <div>
            <div>
              <h3>Contact Information</h3>
              <p>Write to us about cookies, site access or data settings.</p>
              <div>
                <p>The NOX Projects Technical Administration</p>
                <p>Calgary, Alberta, Canada</p>
                <p>info@noxstdio.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Callout */}
        <section className="wrap legal-end mono">
          <p>
            Email your data preferences to <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>
          </p>
        </section>
      </div>
    </>
  );
}
