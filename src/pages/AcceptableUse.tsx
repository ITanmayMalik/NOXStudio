import { NavLink } from 'react-router-dom';
import { Intro } from '../components/Layout';
import SEO from '../components/SEO';
import { policies } from '../components/Footer';
export default function AcceptableUse() {
  return (
    <>
      <SEO
        title="Acceptable Use Policy"
        description="Rules for NOX Studio hosting. Abuse, spam and malware are prohibited. Learn how to report a problem."
      />
      <Intro title="Acceptable Use Policy">
        <p className="mono">Last updated December 14, 2026 · Technical operations · Calgary, Alberta</p>
      </Intro>
      <div className="paper">
        <nav className="wrap policies mono" aria-label="Legal documents">
          {policies.map(([name, to]) => (
            <NavLink viewTransition to={to} key={to}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="wrap legal">
          {/* Core Content */}
          <div>
            {/* Section 1 */}
            <div>
              <h2>01. Who these rules cover</h2>
              <p>
                This Acceptable Use Policy describes the standards for using hosting, domains, and server
                networks provided or managed by <strong>The NOX Projects dba NOX. Studio</strong>{' '}
                (collectively, "the Infrastructure").
              </p>
              <p>
                These standards are designed to maintain the reliability, safety, and performance of our
                shared server environments for all users.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2>02. Prohibited Uses</h2>
              <p>
                Any user, client application, or system connected to our cloud resources must not engage
                in or facilitate:
              </p>
              <div>
                <div>
                  <span>A. Malware Transmission</span>
                  <p>
                    Uploading files, scripts, or programs containing viruses or malicious code designed
                    to disrupt, modify, or compromise IT asset execution.
                  </p>
                </div>
                <div>
                  <span>B. Intellectual Property Infringement</span>
                  <p>
                    Storing, caching, or distributing digital assets, media source files, or graphics in
                    violation of active copyright or trade laws.
                  </p>
                </div>
                <div>
                  <span>C. Spam & Inbound Abuse</span>
                  <p>
                    Transmitting unsolicited mass promotions (spam), phishing templates, or bulk
                    electronic communications without verified double opt-in histories.
                  </p>
                </div>
                <div>
                  <span>D. Operational Resource Abuse</span>
                  <p>
                    System overloading caused by memory leaks, runaway loops, or database actions that
                    consume excessive resources on shared nodes.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <h2>03. Sharing server resources</h2>
              <p>
                We use cloud networks to serve static web content efficiently. Large or process-intensive
                applications (such as high-definition streaming pages) must use caching correctly to
                avoid slowing down shared servers.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2>04. Suspension & Account Controls</h2>
              <p>
                We may intervene if a deployment violates this policy or puts other sites on the network
                at risk.
              </p>
              <div>
                <span>Immediate action</span>
                <p>
                  NOX. Studio reserves the right to temporarily suspend, isolate, or restrict access to
                  any hosted database instance or deployment sub-folder found to be in violation of this
                  AUP.
                </p>
                <p>
                  We make reasonable efforts to contact the client to resolve the issue together. If
                  system security or performance is compromised, we may isolate the affected resources
                  immediately.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <h2>05. Vulnerability Scanning</h2>
              <p>
                Arrange any security testing with us in advance so it stays within the agreed scope of
                your hosting service.
              </p>
            </div>
          </div>

          {/* Sidebar Info */}
          <div>
            <div>
              <h3>Abuse Reporting</h3>
              <p>
                If you identify spoofing templates, unsolicited mail, or server issues originating from
                our hosted domains, report details to:
              </p>
              <div>
                <p>The NOX Projects Technical Support</p>
                <p>Email: info@noxstdio.com</p>
                <p>Calgary, Alberta, Canada</p>
              </div>
            </div>

            <div>
              <h3>Network Safety</h3>
              <p>
                Contact us if you notice unexpected traffic or problems with a hosted site. Do not send
                passwords or customer records by email.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Callout */}
        <section className="wrap legal-end mono">
          <p>
            For server abuse reports or penetration reviews, email{' '}
            <a href="mailto:info@noxstdio.com">info@noxstdio.com</a>
          </p>
        </section>
      </div>
    </>
  );
}
