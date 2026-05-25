import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-black text-white mt-16 selection:bg-white! selection:text-black!">
      {/* Top Section: CTA & Logo */}
      <div className="max-w-[1440px] mx-auto border-x border-white/10 grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-8 block-container border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between py-8 min-h-[320px]">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">Let's talk about your project.</h2>
            <Link to="/contact" className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest group text-white">
              Start a Conversation 
              <span className="w-10 h-[1px] bg-white transition-all group-hover:w-16"></span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-8 relative" style={{ width: '80px', height: '80px', overflow: 'hidden' }}>
             <img 
               src="/noxstudiologo.png" 
               alt="NOX Studio" 
               width={80} 
               height={80} 
               style={{ width: '80px', height: '80px', objectFit: 'contain' }}
               className="invert opacity-100" 
               loading="lazy"
               referrerPolicy="no-referrer"
             />
          </div>
        </div>

        <div className="md:col-span-4 block-container border-white/10 flex flex-col justify-between py-8 space-y-6">
          <div>
            <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-70 mb-3 font-bold">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin size={14} className="mt-0.5 opacity-80" />
                <p className="text-xs font-medium">Calgary & Edmonton, Alberta, CA</p>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={14} className="mt-0.5 opacity-80" />
                <p className="text-xs font-medium">info@noxstdio.com</p>
              </div>
            </div>
          </div>

          <div>
             <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-80 mb-4 font-bold">Connect</h3>
             <div className="flex flex-wrap items-center gap-6">
                <a href="https://www.instagram.com/noxstdio/" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Visit our Instagram"><Instagram size={18} /></a>
                <a href="http://linkedin.com/company/noxstdio/" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Visit our LinkedIn"><Linkedin size={18} /></a>
             </div>
          </div>
        </div>
      </div>

      {/* Sitemap / Links Section */}
      <div className="max-w-[1440px] mx-auto border-x border-t border-white/10 grid grid-cols-2 md:grid-cols-4">
        <div className="block-container border-r border-white/10 py-6">
          <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-80 mb-4 font-bold">Sitemap</h3>
          <ul className="space-y-3">
            <li><Link to="/" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Home</Link></li>
            <li><Link to="/about" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">About</Link></li>
            <li><Link to="/services" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Services</Link></li>
            <li><Link to="/portfolio" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Portfolio</Link></li>
            <li>
              <a 
                href="https://www.noxafterhours.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs font-bold uppercase tracking-widest text-[#FFFBEB] hover:text-white transition-colors duration-300 hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                After Hours <span className="text-[10px] opacity-70">↗</span>
              </a>
            </li>
            <li><Link to="/contact" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Contact</Link></li>
          </ul>
        </div>

        
        <div className="block-container border-r border-white/10 py-6">
          <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-80 mb-4 font-bold">Services</h3>
          <ul className="space-y-3">
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Branding</li>
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Website Developing</li>
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Graphic Design</li>
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Managed Hosting</li>
          </ul>
        </div>

        <div className="block-container border-r border-white/10 py-6">
          <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-80 mb-4 font-bold">Legal</h3>
          <ul className="space-y-3">
            <li><Link to="/terms" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Terms of Service</Link></li>
            <li><Link to="/privacy" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Privacy Policy</Link></li>
            <li><Link to="/acceptable-use" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Acceptable Use</Link></li>
            <li><Link to="/cookie-notice" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Cookie Notice</Link></li>
          </ul>
        </div>

        <div className="block-container border-white/10 py-6 flex flex-col justify-between">
           <div>
              <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-80 mb-4 font-bold">Studio Statement</h3>
              <p className="text-xs leading-relaxed font-medium">
                Helping businesses build consistency through clean, purposeful design. Operating locally out of Alberta, delivering uncompromising work competing globally.
              </p>
           </div>
           <div className="mt-6 flex flex-col gap-2">
              <span className="text-[10px] font-mono opacity-70 uppercase tracking-widest">NOX. Studio by The NOX Projects © {currentYear}</span>
              <span className="text-[10px] font-mono opacity-70 uppercase tracking-tighter">Engineered in Alberta</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
