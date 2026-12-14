import { NavLink } from 'react-router-dom';
import { Intro } from '../components/Layout';
import SEO from '../components/SEO';
import { policies } from '../components/Footer';
export default function CookieNotice() {
  return (
    <>
      <SEO
        title="Cookie Notice"
        description="Cookie Notice for The NOX Projects dba NOX Studio. Detailed parameters of tracking types, cookie lifespan, and analytical metrics."
      />
      <Intro label="// Cookie Usage" title="Cookie Notice">
        <p className="mono">Last Updated: May 23, 2026 | Administration | Calgary, Alberta</p>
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
          {/* Core Content */}
          <div>
            {/* Section 1 */}
            <div>
              <h2>01. What are Cookies?</h2>
              <p>
                Cookies are small alphanumeric files transferred to your device storage when you visit
                our website.
              </p>
              <p>
                They allow us to remember your preferences, secure your sessions, and analyze simple
                performance metrics across page transitions.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2>02. Functional & Essential Cookies</h2>
              <p>
                We use essential functional cookies to enable critical site mechanics, support customer
                billing sessions, and secure navigation paths.
              </p>
              <p>These cookies are used for:</p>
              <ul>
                <li>• Managing checkout sessions and processing payment transactions securely.</li>
                <li>• Maintaining active secure log-ins inside client accounts.</li>
                <li>• Safeguarding communication forms via Cross-Site Request Forgery (CSRF) tokens.</li>
                <li>• Balancing web traffic loads across our CDN servers.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2>03. Analytical Tracking & Traffic Metrics</h2>
              <p>
                To analyze traffic, track page loading performance, and improve search visibility, we
                collect basic, non-personally identifiable technical metrics.
              </p>
              <div>
                <span>Analytical Data:</span>
                <p>
                  We collect browser versions, standard screen dimensions, approximate geo-regions
                  (confined to city/country parameters), and referrer URLs.
                </p>
                <p>
                  No personal data is collected by these tools, and we do not sell or share cookie
                  metrics with external advertisers.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <h2>04. Lifespan of Stored Cookies</h2>
              <p>We employ temporary and permanent cookies depending on their specific tasks:</p>
              <ul>
                <li>
                  • <strong>Session Cookies:</strong> Temporary files that are immediately deleted when
                  you close your web browser.
                </li>
                <li>
                  • <strong>Persistent Cookies:</strong> Semi-permanent records (such as chosen
                  preferences or region filters) that remain active for up to 12 months unless manually
                  cleared.
                </li>
              </ul>
            </div>

            {/* Section 5 */}
            <div>
              <h2>05. Managing Your Preferences</h2>
              <p>
                You can adjust, decline, block, or clear cookies directly within your internet browser
                configurations (such as Safari, Edge, Google Chrome, or Firefox).
              </p>
              <p>
                Please note that disabling essential functional cookies may affect page load times or
                prevent successful payment processing on this site.
              </p>
            </div>
          </div>

          {/* Sidebar Info */}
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

            <div>
              <h3>// Regulatory Frameworks</h3>
              <p>
                Our web services are audited and updated for compliance under PIPEDA, GDPR, and CASL
                privacy standards.
              </p>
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
