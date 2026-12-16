import { analyticsEnabled } from '../seoConfig';
import { NavLink } from 'react-router-dom';
import { Intro } from '../components/Layout';
import SEO from '../components/SEO';
import { policies } from '../components/Footer';
export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="What the NOX Studio quote form collects, how we use your information and how to reach us about privacy."
      />
      <Intro title="Privacy Policy">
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
              <h2>01. Who handles your information</h2>
              <p>
                The NOX Projects operates NOX Studio in Alberta. This policy covers visits to this site
                and requests for quotes. Alberta’s Personal Information Protection Act and Canada’s
                PIPEDA may apply, depending on the activity and where personal information travels.
              </p>
            </div>
            <div>
              <h2>02. When you ask for a quote</h2>
              <p>
                We ask for your name, email address, project type and project details. By submitting
                them, you ask us to use them to assess your project, prepare an estimate and respond.
                Please leave out sensitive information. The form does not enrol you in marketing.
              </p>
            </div>
            <div>
              <h2>03. Site security</h2>
              <p>
                The server uses your IP address to limit requests and checks for automated submissions.
                Request counters expire after 15 minutes. Hosting providers may also
                process IP addresses and request logs to operate and protect the site.
              </p>
            </div>
            <div>
              <h2>04. Email and hosting</h2>
              <p>
                Our web and email providers process information to deliver the site and your enquiry.
                Depending on the provider, this may happen outside Canada, where local laws may allow
                government access. Contact our privacy team for details about the countries, providers
                and our practices. We do not sell your information.
              </p>
            </div>
            <div>
              <h2>05. Keeping your information</h2>
              <p>
                The website does not maintain a database of enquiries. Messages go to our studio mailbox.
                We keep correspondence as needed to respond, manage a resulting project or meet legal
                obligations. Financial records may have separate retention requirements.
              </p>
            </div>
            <div>
              <h2>06. Your choices</h2>
              <p>
                Email us to ask about our practices, request access or correction, withdraw consent for
                future uses or raise a concern. We may need to confirm your identity. Legal requirements
                may limit what we can delete or change.
              </p>
            </div>
          </div>
          <div>
            <div>
              <h3>Privacy Contact</h3>
              <p>
                For questions about your information or to request access, write to our privacy contact.
              </p>
              <div>
                <p>The NOX Projects dba NOX. Studio</p>
                <p>Attn: Privacy & Data Protection</p>
                <p>Calgary, Alberta, Canada</p>
                <p>info@noxstdio.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Callout */}
        <section className="wrap legal-end mono">
          <p>
            Email privacy questions to <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>
          </p>
        </section>
      </div>
    </>
  );
}
