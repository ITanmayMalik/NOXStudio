import { NavLink } from 'react-router-dom';
import { Intro } from '../components/Layout';
import SEO from '../components/SEO';
import { policies } from '../components/Footer';
export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of Service for The NOX Projects dba NOX Studio. Legally binding conditions of service, payment, hosting, and intellectual property."
      />
      <Intro label="// Legal Agreements" title="Terms of Service">
        <p className="mono">Last Updated: December 14, 2026 | Governing Jurisdiction: Alberta, Canada</p>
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
            <div>
              <h2>Requesting a quote</h2>
              <p>
                Submitting the form sends your request to NOX Studio. It does not place an order, start a
                contract or authorise a charge. The prices on the services page are averages. We confirm
                scope and fees with you separately.
              </p>
            </div>
            <div>
              <h2>01. Relationship & Binding Nature</h2>
              <p>
                These Terms of Service (the "Terms") constitute a legally binding agreement between
                you—the client, corporate entity, or sole proprietor (the "Client")—and the registered
                legal entity <strong>The NOX Projects dba NOX. Studio</strong> (collectively referred to
                as "NOX. Studio", "the Parent Entity", "we", "us", or "our").
              </p>
              <p>
                By engaging us to deliver services—specifically including but not limited to{' '}
                <strong>Branding, Website Development, Graphic Design, and Managed Hosting</strong>—you
                express full and final agreement with these terms of operation.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2>02. Jurisdictional Authority & Venue</h2>
              <p>
                These Terms and your operational and commercial relationship with us shall be governed
                exclusively by, and executed in accordance with, the laws of the{' '}
                <strong>Province of Alberta and the federal laws of Canada</strong> applicable therein.
              </p>
              <p>
                Any judicial, semi-judicial, or arbitral proceedings arising from or linked to our design
                actions, delivery agreements, or hosting failures shall be initiated, conducted, and
                resolved exclusively in the judicial district of{' '}
                <strong>Calgary, Alberta, Canada</strong>.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2>03. Payment Terms & Late Invoicing Liabilities</h2>
              <p>
                Under standard operating agreements, all corporate and retail invoices of NOX. Studio
                operate strictly on <strong>Net 15 terms</strong> from the date of issuance unless
                explicitly written otherwise in your project's custom scope agreement.
              </p>
              <p>
                <strong>Late Charge Provisions:</strong> Outstanding balances remaining unpaid after 15
                calendar days are deemed past due. Standard interest penalties accrue at a rate of{' '}
                <strong>2.0% per month, compounded monthly</strong> (a nominal annual interest rate of{' '}
                <strong>24.0% per annum</strong>) calculated from the original due date of the invoice
                until paid in full. We reserve the absolute right to freeze ongoing design works, visual
                support, and hosting servers if balances cross past due boundaries.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2>04. Intellectual Property & Transfer Threshold (IP Protection)</h2>
              <p>
                All designs, conceptual layouts, typography configurations, primary logos, application
                mockups, and client-facing frontend website code created by NOX. Studio remain the{' '}
                <strong>property of The NOX Projects</strong> until all outstanding invoices associated
                with the design are paid in full.
              </p>
              <div>
                <div>
                  <span>Client Ownership:</span>
                  <p>
                    Upon receipt of final payment, the absolute title of designed graphic assets, custom
                    website layouts, and custom logos transfers directly to the Client.
                  </p>
                </div>
                <div>
                  <span>Studio Retention:</span>
                  <p>
                    NOX. Studio retains rights to underlying development frameworks, generic scripts,
                    utility structures, and a perpetual right to exhibit the completed works in its
                    design portfolios and marketing presentations.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <h2>05. Managed Hosting & Server Constraints</h2>
              <p>
                NOX. Studio offers managed hosting configurations as a direct convenience to our clients.
                Our services utilize third-party server nodes and cloud infrastructure providers.
              </p>
              <p>
                Since digital systems remain subject to interruptions,{' '}
                <strong>NOX. Studio does not guarantee 100% uninterrupted uptime</strong> or complete
                immunity from security incidents or cyber-attacks. Clients are responsible for
                maintaining secondary back-up copies of all relevant user, database, and system-level
                files.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2>06. Safe Limitation of Liability</h2>
              <p>
                In no event shall the sole proprietorship <strong>The NOX Projects</strong>, its founder,
                contractors, or team members be liable to the Client or third-parties for any indirect,
                incidental, consequential, special, or punitive damages.
              </p>
              <p>
                This includes, without exception, commercial loss of revenue, business interruption, site
                downtime, data loss, or server security incidents, whether arising under contract or
                tort.
              </p>
              <div>
                <span>// Liability Cap Clause</span>
                <p>
                  The total aggregate liability of The NOX Projects to the Client for any claims related
                  to website engineering, branding, design, or managed hosting services is strictly
                  capped at the exact total amount paid by the Client to NOX. Studio for services during
                  the three (3) months immediately preceding the date the claim is filed.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div>
            <div>
              <h3>// Contact Office</h3>
              <p>
                Legal documents, service notifications, and official communications must be directed in
                writing to:
              </p>
              <div>
                <p>The NOX Projects dba NOX. Studio</p>
                <p>Calgary, Alberta, Canada</p>
                <p>info@noxstdio.com</p>
              </div>
            </div>

            <div>
              <h3>// Scopes & Changes</h3>
              <p>
                Custom adjustments to project deliverables or structural terms must be formalized in a
                signed, written statement by an authorized representative of The NOX Projects.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Callout */}
        <section className="wrap legal-end mono">
          <p>
            IF YOU HAVE ANY QUESTIONS REGARDING THESE TERMS, DIRECT COMMUNICATIONS TO{' '}
            <a href="mailto:info@noxstdio.com">INFO@NOXSTDIO.COM</a>
          </p>
        </section>
      </div>
    </>
  );
}
