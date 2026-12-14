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
      <Intro label="// Cookie Usage" title="Cookie Notice">
        <p className="mono">Last updated December 14, 2026 · Calgary, Alberta</p>
      </Intro>
      <div className="paper">
        <nav className="wrap policies mono" aria-label="Legal documents">
          {policies.map(([name, to]) => (
            <NavLink to={to} key={to}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="wrap legal">
          <div>
            <div>
              <h2>01. Cookies on this site</h2>
              <p>
                The website does not set cookies for sign-in, checkout, advertising or analytics. You can
                request a quote without accepting cookies.
              </p>
            </div>
            <div>
              <h2>02. Browsing and forms</h2>
              <p>
                Portfolio filters and form entries live in the open page. We do not store them in local
                storage. Your browser may offer autofill or cache files such as fonts and images. You can
                manage those features in your browser settings.
              </p>
            </div>
            <div>
              <h2>03. Measurement and security</h2>
              <p>
                The studio site does not run analytics tags, advertising pixels or session recording. The
                server limits requests using IP addresses. See the privacy policy for more about security
                and enquiry handling.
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
              <h3>// Contact Information</h3>
              <p>
                For technical inquiries regarding cookie preferences, site access, or data settings,
                please correspond with:
              </p>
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
            CONTACT US REGARDING DATA PREFERENCES AT{' '}
            <a href="mailto:info@noxstdio.com">INFO@NOXSTDIO.COM</a>
          </p>
        </section>
      </div>
    </>
  );
}
