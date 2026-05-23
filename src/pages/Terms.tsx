import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function Terms() {
  const currentYear = new Date().getFullYear();

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Terms of Service" 
        description="Terms of Service for The NOX Projects dba NOX. Studio. Legally binding conditions of service, payment, hosting, and intellectual property."
        canonical="https://www.noxstdio.com/terms"
      />
      
      {/* Header section */}
      <section className="block-container border-b border-studio-line pt-24 pb-16 bg-pastel-blue/5">
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-[0.4em] opacity-80 mb-6 block font-bold">// Legal Agreements</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-none tracking-tight uppercase mb-6">
            Terms of <span className="text-studio-line-dark italic font-bold">Service</span>
          </h1>
          <p className="text-sm font-mono opacity-60 uppercase font-bold tracking-wider">
            Last Updated: May 23, 2026 | Governing Jurisdiction: Alberta, Canada
          </p>
        </div>
      </section>

      {/* Quick Navigation Links */}
      <div className="border-b border-studio-line bg-zinc-50 border-t">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-studio-line text-center text-xs font-mono font-bold uppercase py-4">
          <Link to="/terms" className="py-2 text-black hover:opacity-75 transition-opacity underline underline-offset-4">Terms of Service</Link>
          <Link to="/privacy" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Privacy Policy</Link>
          <Link to="/acceptable-use" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Acceptable Use</Link>
          <Link to="/cookie-notice" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Cookie Notice</Link>
        </div>
      </div>

      {/* Main Legal Copy & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-studio-line">
        
        {/* Core Content */}
        <div className="lg:col-span-8 block-container py-16 space-y-12">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">01. Relationship & Binding Nature</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              These Terms of Service (the "Terms") constitute a legally binding agreement between you—the client, corporate entity, or sole proprietor (the "Client")—and the registered legal entity <strong>The NOX Projects dba NOX. Studio</strong> (collectively referred to as "NOX. Studio", "the Parent Entity", "we", "us", or "our"). 
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              By engaging us to deliver services—specifically including but not limited to <strong>Branding, Website Development, Graphic Design, and Managed Hosting</strong>—you express full and final agreement with these terms of operation.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">02. Jurisdictional Authority & Venue</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              These Terms and your operational and commercial relationship with us shall be governed exclusively by, and executed in accordance with, the laws of the <strong>Province of Alberta and the federal laws of Canada</strong> applicable therein. 
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Any judicial, semi-judicial, or arbitral proceedings arising from or linked to our design actions, delivery agreements, or hosting failures shall be initiated, conducted, and resolved exclusively in the judicial district of <strong>Calgary, Alberta, Canada</strong>.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">03. Payment Terms & Late Invoicing Liabilities</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Under standard operating agreements, all corporate and retail invoices of NOX. Studio operate strictly on <strong>Net 15 terms</strong> from the date of issuance unless explicitly written otherwise in your project's custom scope agreement.
            </p>
            <p className="text-sm bg-pastel-rose/5 border border-studio-line p-6 rounded-sm text-sm opacity-80 leading-relaxed font-medium">
              <strong>Late Charge Provisions:</strong> Outstanding balances remaining unpaid after 15 calendar days are deemed past due. Standard interest penalties accrue at a rate of <strong>2.0% per month, compounded monthly</strong> (which constitutes an annual interest rate of <strong>24.0% per annum</strong>) calculated from the original due date of the invoice until paid in full. We reserve the absolute right to freeze ongoing design works, visual support, and hosting servers if balances cross past due boundaries.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">04. Intellectual Property & Transfer Threshold (IP Protection)</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              All designs, conceptual layouts, typography configurations, primary logos, application mockups, and client-facing frontend website code created by NOX. Studio remain the <strong>property of The NOX Projects</strong> until all outstanding invoices associated with the design are paid in full.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block mb-2 text-black">Client Ownership:</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  Upon receipt of final payment, the absolute title of designed graphic assets, custom website layouts, and custom logos transfers directly to the Client.
                </p>
              </div>
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block mb-2 text-black">Studio Retention:</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  NOX. Studio retains rights to underlying development frameworks, generic scripts, utility structures, and a perpetual right to exhibit the completed works in its design portfolios and marketing presentations.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">05. Managed Hosting & Server Constraints</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              NOX. Studio offers managed hosting configurations as an direct convenience to our clients. Our services utilize third-party server nodes and cloud infrastructure providers.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Since digital systems remain subject to interruptions, <strong>NOX. Studio does not guarantee 100% uninterrupted uptime</strong> or complete immunity from security incidents or cyber-attacks. Clients are responsible for maintaining secondary back-up copies of all relevant user, database, and system-level files.
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">06. Safe Limitation of Liability</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              In no event shall the sole proprietorship <strong>The NOX Projects</strong>, its founder, contractors, or team members be liable to the Client or third-parties for any indirect, incidental, consequential, special, or punitive damages.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              This includes, without exception, commercial loss of revenue, business interruption, site downtime, data loss, or server security incidents, whether arising under contract or tort.
            </p>
            <div className="p-6 bg-black text-white rounded-sm space-y-2">
              <span className="text-[9px] font-mono uppercase tracking-[0.3em] opacity-60 block font-bold">// Liability Cap Clause</span>
              <p className="text-xs leading-relaxed font-mono uppercase tracking-wide opacity-90">
                The total aggregate liability of The NOX Projects to the Client for any claims related to website engineering, branding, design, or managed hosting services is strictly capped at the exact total amount paid by the Client to NOX. Studio for services during the three (3) months immediately preceding the date the claim is filed.
              </p>
            </div>
          </div>

        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 block-container py-16 bg-pastel-amber/5 space-y-8">
          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Contact Office</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Legal documents, service notifications, and official communications must be directed in writing to:
            </p>
            <div className="space-y-1 font-mono text-[10px] uppercase font-bold opacity-60">
              <p>The NOX Projects dba NOX. Studio</p>
              <p>Calgary, Alberta, Canada</p>
              <p>info@noxstdio.com</p>
            </div>
          </div>

          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Scopes & Changes</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Custom adjustments to project deliverables or structural terms must be formalized in a signed, written statement by an authorized representative of The NOX Projects.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Callout */}
      <section className="block-container py-12 text-center border-t border-studio-line bg-zinc-50">
        <p className="text-xs font-mono opacity-60 uppercase font-bold">
          IF YOU HAVE ANY QUESTIONS REGARDING THESE TERMS, DIRECT COMMUNICATIONS TO <a href="mailto:info@noxstdio.com" className="underline hover:text-black">INFO@NOXSTDIO.COM</a>
        </p>
      </section>
    </PageTransition>
  );
}
