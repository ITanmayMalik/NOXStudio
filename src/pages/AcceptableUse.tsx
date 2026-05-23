import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function AcceptableUse() {
  const currentYear = new Date().getFullYear();

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Acceptable Use Policy" 
        description="Acceptable Use Policy for system infrastructures hosted under The NOX Projects dba NOX. Studio. Absolute zero-tolerance parameters for abuse, spam, and malware."
        canonical="https://www.noxstdio.com/acceptable-use"
      />
      
      {/* Header section */}
      <section className="block-container border-b border-studio-line pt-24 pb-16 bg-pastel-rose/5">
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-[0.4em] opacity-80 mb-6 block font-bold">// System Standards</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-none tracking-tight uppercase mb-6">
            Acceptable Use <span className="text-studio-line-dark italic font-bold">Policy</span>
          </h1>
          <p className="text-sm font-mono opacity-60 uppercase font-bold tracking-wider">
            Last Updated: May 23, 2026 | Technical Operations | Calgary, Alberta
          </p>
        </div>
      </section>

      {/* Quick Navigation Links */}
      <div className="border-b border-studio-line bg-zinc-50 border-t">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-studio-line text-center text-xs font-mono font-bold uppercase py-4">
          <Link to="/terms" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Terms of Service</Link>
          <Link to="/privacy" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Privacy Policy</Link>
          <Link to="/acceptable-use" className="py-2 text-black hover:opacity-75 transition-opacity underline underline-offset-4">Acceptable Use</Link>
          <Link to="/cookie-notice" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Cookie Notice</Link>
        </div>
      </div>

      {/* Main AUP Rules & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-studio-line">
        
        {/* Core Content */}
        <div className="lg:col-span-8 block-container py-16 space-y-12">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">01. Purpose & Core Standards</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              This Acceptable Use Policy describes the standards for using hosting, domains, and server networks provided or managed by <strong>The NOX Projects dba NOX. Studio</strong> (collectively, "the Infrastructure").
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              These standards are designed to maintain the reliability, safety, and performance of our shared server environments for all users.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">02. Prohibited Uses</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Any user, client application, or system connected to our cloud resources must not engage in or facilitate:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block text-black">A. Malware Transmission</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  Uploading files, scripts, or programs containing viruses or malicious code designed to disrupt, modify, or compromise IT asset execution.
                </p>
              </div>
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block text-black">B. Intellectual Property Infringement</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  Storing, caching, or distributing digital assets, media source files, or graphics in violation of active copyright or trade laws.
                </p>
              </div>
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block text-black">C. Spam & Inbound Abuse</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  Transmitting unsolicited mass promotions (spam), phishing templates, or bulk electronic communications without verified double opt-in histories.
                </p>
              </div>
              <div className="p-5 border border-studio-line bg-zinc-50 rounded-sm space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold block text-black">D. Operational Resource Abuse</span>
                <p className="text-xs opacity-70 leading-relaxed">
                  System overloading caused by memory leaks, runaway loops, or database actions that consume excessive resources on shared nodes.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">03. Performance Resource Sharing</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We leverage cloud networks to serve static web content efficiently. Highly asset-heavy or process-intensive applications (such as high-definition streaming pages) must deploy caching tools correctly to prevent node degradation.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">04. Suspension & Account Controls</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              If an active resource deployment violates this policy or presents a security risk to adjacent customer sites on the network, we may intervene.
            </p>
            <div className="p-6 bg-black text-white rounded-sm space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 block font-bold">// Immediate Response Controls</span>
              <p className="text-xs leading-relaxed font-mono uppercase tracking-wide opacity-95">
                NOX. Studio reserves the right to temporarily suspend, isolate, or restrict access to any hosted database instance or deployment sub-folder found to be in violation of this AUP.
              </p>
              <p className="text-xs leading-relaxed font-mono uppercase tracking-wide opacity-95">
                While we make reasonable efforts to contact the client to initiate coordinated remedies, immediate isolating actions may occur if the security or performance of our systems is compromised.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">05. Vulnerability Scanning</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We periodically perform automated system diagnostic reviews and file integrity scans to detect vulnerabilities and improve server security.
            </p>
          </div>

        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 block-container py-16 bg-pastel-rose/5 space-y-8">
          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Abuse Reporting</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              If you identify spoofing templates, unsolicited mail, or server issues originating from our hosted domains, report details to:
            </p>
            <div className="space-y-1 font-mono text-[10px] uppercase font-bold opacity-60">
              <p>The NOX Projects Technical Support</p>
              <p>Email: info@noxstdio.com</p>
              <p>Calgary, Alberta, Canada</p>
            </div>
          </div>

          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Network Safety</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Standard firewall setups are active on our servers. Port sweeping, vulnerability scanning, or packet flood attacks from hosted containers will activate IP blocking.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Callout */}
      <section className="block-container py-12 text-center border-t border-studio-line bg-zinc-50">
        <p className="text-xs font-mono opacity-60 uppercase font-bold">
          DEDICATED SERVER ABUSE & PENETRATION REVIEWS DIRECTED VIA <a href="mailto:info@noxstdio.com" className="underline hover:text-black">INFO@NOXSTDIO.COM</a>
        </p>
      </section>
    </PageTransition>
  );
}
