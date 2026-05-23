import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function Privacy() {
  const currentYear = new Date().getFullYear();

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Privacy Policy" 
        description="Privacy Policy for The NOX Projects dba NOX. Studio. Absolute PIPEDA and CRA compliance protocols covering administrative and server metadata."
        canonical="https://www.noxstdio.com/privacy"
      />
      
      {/* Header section */}
      <section className="block-container border-b border-studio-line pt-24 pb-16 bg-pastel-green/5">
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-[0.4em] opacity-80 mb-6 block font-bold">// Privacy & Compliance</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-none tracking-tight uppercase mb-6">
            Privacy <span className="text-studio-line-dark italic font-bold">Policy</span>
          </h1>
          <p className="text-sm font-mono opacity-60 uppercase font-bold tracking-wider">
            Last Updated: May 23, 2026 | PIPEDA Compliance Framework | Calgary, Alberta
          </p>
        </div>
      </section>

      {/* Quick Navigation Links */}
      <div className="border-b border-studio-line bg-zinc-50 border-t">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-studio-line text-center text-xs font-mono font-bold uppercase py-4">
          <Link to="/terms" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Terms of Service</Link>
          <Link to="/privacy" className="py-2 text-black hover:opacity-75 transition-opacity underline underline-offset-4">Privacy Policy</Link>
          <Link to="/acceptable-use" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Acceptable Use</Link>
          <Link to="/cookie-notice" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Cookie Notice</Link>
        </div>
      </div>

      {/* Main Privacy Rules & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-studio-line">
        
        {/* Substantive Content */}
        <div className="lg:col-span-8 block-container py-16 space-y-12">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">01. Overview & Compliance</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              This Privacy Policy describes how <strong>The NOX Projects dba NOX. Studio</strong> ("we", "us", "our") collects, uses, and safeguards information. Under PIPEDA, we are committed to protecting the privacy of our clients and web visitors.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Our privacy framework complies with the Canadian <strong>Personal Information Protection and Electronic Documents Act (PIPEDA)</strong> and all associated provincial policies under the Office of the Information and Privacy Commission of Alberta.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">02. Accountability & Designated Officer</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We have designated a <strong>Privacy Officer</strong> who is accountable for our information handling practices and general regulatory compliance. 
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Our Privacy Officer acts as the point of contact to address data collection questions, facilitate information update requests, and manage secure hosting administration procedures.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">03. Information We Collect</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We collect information in two categories to support general service delivery and maintain the security of our hosting systems:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block mb-2 text-black">A. Administrative Data:</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  To facilitate project scoping, contracting, and client billing, we collect administrative details: Customer Name, Business Email Address, Corporate Phone, and Billing Address.
                </p>
              </div>
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block mb-2 text-black">B. Technical Data:</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  Our web servers track basic interactions for system stability and service optimization. This includes standard server logs, visitor IP addresses, browser types, and error diagnostic dumps required for performance and security monitoring.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">04. Service Providers & Sub-processors</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              <strong>We do not sell, trade, or rent</strong> Client details or system metadata to third-party marketing brokers or advertising companies.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We share technical and administrative data only with essential third-party service providers (our "Sub-processors") required to execute website, design, and hosting services:
            </p>
            <ul className="space-y-3 font-mono text-xs opacity-80 pl-4 py-2 border-l border-studio-line">
              <li>• <strong>Payment Processing & Bookkeeping:</strong> Secure billing systems handling payment transactions and electronic invoicing.</li>
              <li>• <strong>Hosting & Server Infrastructure:</strong> Managed cloud hosting suppliers, networking providers, and content delivery nodes.</li>
              <li>• <strong>Project Communication:</strong> Services utilized to route direct files, client project briefs, and technical support requests.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">05. CRA Retention Policy</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We maintain business records, invoicing registers, and billing trails as necessary to comply with federal tax and audit policies.
            </p>
            <div className="p-6 bg-amber-50 border border-amber-200 rounded-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold block mb-2 text-black">Canada Revenue Agency (CRA) Audits:</span>
              <p className="text-xs leading-relaxed opacity-80">
                To comply with the CRA financial audit parameters, standard client contracts, invoice ledgers, payment logs, and relevant corporate correspondences are stored securely for a mandatory minimum period of <strong>seven (7) years</strong> following the tax year in which the client agreement has concluded. Technical server logs and performance data are cycled on standard short-term rotation patterns.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">06. Control & Rectification Rights</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Under PIPEDA, clients have the right to request access to the personal data we maintain and request modifications or corrections if their registration info changes. Access and update requests can be emailed directly to our designated Privacy Officer.
            </p>
          </div>

        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 block-container py-16 bg-pastel-green/5 space-y-8">
          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Privacy Contact</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              To request access, submit data queries, or contact our designated Privacy Officer, please correspond with:
            </p>
            <div className="space-y-1 font-mono text-[10px] uppercase font-bold opacity-60">
              <p>The NOX Projects dba NOX. Studio</p>
              <p>Attn: Privacy & Data Protection</p>
              <p>Calgary, Alberta, Canada</p>
              <p>info@noxstdio.com</p>
            </div>
          </div>

          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Data Security</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              We implement industry-standard physical, administrative, and technical controls—including secure socket layer (SSL/TLS) encryption—to safeguard client information, metadata, and transaction files.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Callout */}
      <section className="block-container py-12 text-center border-t border-studio-line bg-zinc-50">
        <p className="text-xs font-mono opacity-60 uppercase font-bold">
          DIRECT ALL DATA PROTECTION ENQUIRIES TO <a href="mailto:info@noxstdio.com" className="underline hover:text-black">INFO@NOXSTDIO.COM</a>
        </p>
      </section>
    </PageTransition>
  );
}
