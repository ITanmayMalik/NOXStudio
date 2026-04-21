import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-black text-white mt-32 selection:bg-white! selection:text-black!">
      {/* Top Section: CTA & Logo */}
      <div className="max-w-[1440px] mx-auto border-x border-white/10 grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-8 block-container border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between py-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Let's talk about your project.</h2>
            <Link to="/contact" className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest group text-white">
              Start a Conversation 
              <span className="w-10 h-[1px] bg-white transition-all group-hover:w-16"></span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-20">
             <img src="/noxstudiologo.png" alt="NOX Studio" className="h-20 w-auto invert opacity-50" />
          </div>
        </div>

        <div className="md:col-span-4 block-container border-white/10 flex flex-col justify-between py-16 space-y-12">
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-40 mb-6 font-bold">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin size={14} className="mt-0.5 opacity-60" />
                <p className="text-xs font-medium">Calgary & Edmonton, Alberta, CA</p>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={14} className="mt-0.5 opacity-60" />
                <p className="text-xs font-medium">info@noxstdio.com</p>
              </div>
              {/* <div className="flex items-start gap-4">
                <Phone size={14} className="mt-0.5 opacity-60" />
                <p className="text-xs font-medium">get a number.</p>
              </div> */}
            </div>
          </div>

          <div>
             <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 mb-6 font-bold">Connect</h4>
             <div className="flex gap-6">
                <a href="#" className="opacity-60 hover:opacity-100 transition-opacity"><Instagram size={18} /></a>
                <a href="#" className="opacity-60 hover:opacity-100 transition-opacity"><Linkedin size={18} /></a>
             </div>
          </div>
        </div>
      </div>

      {/* Sitemap / Links Section */}
      <div className="max-w-[1440px] mx-auto border-x border-t border-white/10 grid grid-cols-2 md:grid-cols-4">
        <div className="block-container border-r border-white/10 py-12">
          <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 mb-8 font-bold">Sitemap</h4>
          <ul className="space-y-3">
            <li><Link to="/" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Home</Link></li>
            <li><Link to="/about" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">About</Link></li>
            <li><Link to="/services" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Services</Link></li>
            <li><Link to="/portfolio" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Portfolio</Link></li>
            <li><Link to="/contact" className="text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Contact</Link></li>
          </ul>
        </div>

        <div className="block-container border-r border-white/10 py-12">
          <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 mb-8 font-bold">Services</h4>
          <ul className="space-y-3">
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Branding</li>
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Website Developing</li>
            <li className="text-xs font-bold uppercase tracking-widest opacity-80">Graphic Design / UGC</li>
          </ul>
        </div>

        <div className="col-span-2 block-container border-white/10 py-12 flex flex-col justify-between">
           <div>
              <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 mb-8 font-bold">Studio Statement</h4>
              <p className="text-sm max-w-sm leading-relaxed font-medium">
                Helping businesses in Calgary, Edmonton, and across Alberta build credit through clean, intentional design. We focus on results that matter for your bottom line.
              </p>
           </div>
           <div className="mt-12 flex justify-between items-end">
              <span className="text-[10px] font-mono opacity-40 tracking-widest">© {currentYear} NOX. STUDIO</span>
              <span className="text-[10px] font-mono opacity-40 uppercase tracking-tighter">Engineered in Alberta</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
