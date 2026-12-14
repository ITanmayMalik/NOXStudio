import { NavLink } from 'react-router-dom';
import { Intro } from '../components/Layout';
import SEO from '../components/SEO';
import { policies } from '../components/Footer';
export default function AcceptableUse() {
  return (
    <>
      <SEO
        title="Acceptable Use Policy"
        description="Acceptable Use Policy for system infrastructures hosted under The NOX Projects dba NOX Studio. Absolute zero-tolerance parameters for abuse, spam, and malware."
      />
      <Intro label="// System Standards" title="Acceptable Use Policy">
        <p className="mono">Last Updated: May 23, 2026 | Technical Operations | Calgary, Alberta</p>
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
              <h2>01. Purpose & Core Standards</h2>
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
              <h2>03. Performance Resource Sharing</h2>
              <p>
                We leverage cloud networks to serve static web content efficiently. Highly asset-heavy or
                process-intensive applications (such as high-definition streaming pages) must deploy
                caching tools correctly to prevent node degradation.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2>04. Suspension & Account Controls</h2>
              <p>
                If an active resource deployment violates this policy or presents a security risk to
                adjacent customer sites on the network, we may intervene.
              </p>
              <div>
                <span>// Immediate Response Controls</span>
                <p>
                  NOX. Studio reserves the right to temporarily suspend, isolate, or restrict access to
                  any hosted database instance or deployment sub-folder found to be in violation of this
                  AUP.
                </p>
                <p>
                  While we make reasonable efforts to contact the client to initiate coordinated
                  remedies, immediate isolating actions may occur if the security or performance of our
                  systems is compromised.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <h2>05. Vulnerability Scanning</h2>
              <p>
                We periodically perform automated system diagnostic reviews and file integrity scans to
                detect vulnerabilities and improve server security.
              </p>
            </div>
          </div>

          {/* Sidebar Info */}
          <div>
            <div>
              <h3>// Abuse Reporting</h3>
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
              <h3>// Network Safety</h3>
              <p>
                Standard firewall setups are active on our servers. Port sweeping, vulnerability
                scanning, or packet flood attacks from hosted containers will activate IP blocking.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Callout */}
        <section className="wrap legal-end mono">
          <p>
            DEDICATED SERVER ABUSE & PENETRATION REVIEWS DIRECTED VIA{' '}
            <a href="mailto:info@noxstdio.com">INFO@NOXSTDIO.COM</a>
          </p>
        </section>
      </div>
    </>
  );
}
