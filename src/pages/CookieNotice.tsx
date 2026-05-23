import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function CookieNotice() {
  const currentYear = new Date().getFullYear();

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Cookie Notice" 
        description="Cookie Notice for The NOX Projects dba NOX. Studio. Detailed parameters of tracking types, cookie lifespan, and analytical metrics."
        canonical="https://www.noxstdio.com/cookie-notice"
      />
      
      {/* Header section */}
      <section className="block-container border-b border-studio-line pt-24 pb-16 bg-pastel-amber/5">
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-[0.4em] opacity-80 mb-6 block font-bold">// Cookie Usage</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-none tracking-tight uppercase mb-6">
            Cookie <span className="text-studio-line-dark italic font-bold">Notice</span>
          </h1>
          <p className="text-sm font-mono opacity-60 uppercase font-bold tracking-wider">
            Last Updated: May 23, 2026 | Administration | Calgary, Alberta
          </p>
        </div>
      </section>

      {/* Quick Navigation Links */}
      <div className="border-b border-studio-line bg-zinc-50 border-t">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-studio-line text-center text-xs font-mono font-bold uppercase py-4">
          <Link to="/terms" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Terms of Service</Link>
          <Link to="/privacy" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Privacy Policy</Link>
          <Link to="/acceptable-use" className="py-2 opacity-60 hover:opacity-100 transition-opacity">Acceptable Use</Link>
          <Link to="/cookie-notice" className="py-2 text-black hover:opacity-75 transition-opacity underline underline-offset-4">Cookie Notice</Link>
        </div>
      </div>

      {/* Main Cookie Notice Content & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-studio-line">
        
        {/* Core Content */}
        <div className="lg:col-span-8 block-container py-16 space-y-12">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">01. What are Cookies?</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Cookies are small alphanumeric files transferred to your device storage when you visit our website.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              They allow us to remember your preferences, secure your sessions, and analyze simple performance metrics across page transitions.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">02. Functional & Essential Cookies</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We use essential functional cookies to enable critical site mechanics, support customer billing sessions, and secure navigation paths.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              These cookies are used for:
            </p>
            <ul className="space-y-3 font-mono text-xs opacity-80 pl-4 py-2 border-l border-studio-line">
              <li>• Managing checkout sessions and processing payment transactions securely.</li>
              <li>• Maintaining active secure log-ins inside client accounts.</li>
              <li>• Safeguarding communication forms via Cross-Site Request Forgery (CSRF) tokens.</li>
              <li>• Balancing web traffic loads across our CDN servers.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">03. Analytical Tracking & Traffic Metrics</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              To analyze traffic, track page loading performance, and improve search visibility, we collect basic, non-personally identifiable technical metrics.
            </p>
            <div className="p-6 bg-zinc-50 border border-studio-line rounded-sm space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold block text-black">Analytical Data:</span>
              <p className="text-xs opacity-75 leading-relaxed">
                We collect browser versions, standard screen dimensions, approximate geo-regions (confined to city/country parameters), and referrer URLs.
              </p>
              <p className="text-xs opacity-75 leading-relaxed font-bold">
                No personal data is collected by these tools, and we do not sell or share cookie metrics with external advertisers.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">04. Lifespan of Stored Cookies</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              We employ temporary and permanent cookies depending on their specific tasks:
            </p>
            <ul className="space-y-2 text-sm opacity-80 leading-relaxed font-medium pl-4">
              <li>• <strong>Session Cookies:</strong> Temporary files that are immediately deleted when you close your web browser.</li>
              <li>• <strong>Persistent Cookies:</strong> Semi-permanent records (such as chosen preferences or region filters) that remain active for up to 12 months unless manually cleared.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] font-bold text-studio-line-dark">05. Managing Your Preferences</h2>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              You can adjust, decline, block, or clear cookies directly within your internet browser configurations (such as Safari, Edge, Google Chrome, or Firefox). 
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Please note that disabling essential functional cookies may affect page load times or prevent successful payment processing on this site.
            </p>
          </div>

        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 block-container py-16 bg-pastel-amber/5 space-y-8">
          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Contact Information</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              For technical inquiries regarding cookie preferences, site access, or data settings, please correspond with:
            </p>
            <div className="space-y-1 font-mono text-[10px] uppercase font-bold opacity-60">
              <p>The NOX Projects Technical Administration</p>
              <p>Calgary, Alberta, Canada</p>
              <p>info@noxstdio.com</p>
            </div>
          </div>

          <div className="border border-studio-line p-6 bg-white rounded-sm space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest font-bold">// Regulatory Frameworks</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Our web services are audited and updated for compliance under PIPEDA, GDPR, and CASL privacy standards.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Callout */}
      <section className="block-container py-12 text-center border-t border-studio-line bg-zinc-50">
        <p className="text-xs font-mono opacity-60 uppercase font-bold">
          CONTACT US REGARDING DATA PREFERENCES AT <a href="mailto:info@noxstdio.com" className="underline hover:text-black">INFO@NOXSTDIO.COM</a>
        </p>
      </section>
    </PageTransition>
  );
}
