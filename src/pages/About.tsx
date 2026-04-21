import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-[1440px] mx-auto min-h-screen border-x border-studio-line"
    >
      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-studio-line">
        <div className="md:col-span-8 block-container md:border-r">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 font-bold">The Studio</h1>
          <h2 className="text-4xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-20 max-w-3xl lowercase">
            WE HELP ALBERTA BUSINESSES STAND OUT THROUGH CLEAN, HONEST DESIGN.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg leading-relaxed text-studio-text">
            <p className="font-medium">
              NOX. Studio is a small design shop based in Alberta. We don't believe in over-complicating things. Our goal is to take the stress out of branding and web design so you can focus on running your business.
            </p>
            <p className="font-medium">
              We use a structured approach to every project. By sticking to simple grids and clear layouts, we create work that looks great and actually serves a purpose for you and your customers.
            </p>
          </div>
        </div>
        
        <div className="md:col-span-4 bg-studio-text text-studio-bg block-container selection:bg-studio-bg selection:text-studio-text">
          <h3 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 text-studio-line font-bold">What we value</h3>
          <ul className="space-y-12">
            <li>
              <span className="block font-mono text-[10px] mb-2 opacity-60 font-bold">01 / HONESTY</span>
              <p className="text-xl font-bold">We keep it real. No design jargon, just clear solutions that work.</p>
            </li>
            <li>
              <span className="block font-mono text-[10px] mb-2 opacity-60 font-bold">02 / FOCUS</span>
              <p className="text-xl font-bold">We focus on what matters to your brand and cut out the rest.</p>
            </li>
            <li>
              <span className="block font-mono text-[10px] mb-2 opacity-60 font-bold">03 / LOCAL PRIDE</span>
              <p className="text-xl font-bold">Proud to support the hard-working businesses across Calgary and Edmonton.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-studio-line items-start">
        <div className="block-container border-b md:border-b-0 md:border-r py-24">
          <span className="text-5xl font-medium mb-4 block tracking-tighter">80%</span>
          <p className="text-xs font-mono uppercase tracking-widest opacity-40">Revenue Growth for Clients</p>
        </div>
        <div className="block-container border-b md:border-b-0 md:border-r py-24">
          <span className="text-5xl font-medium mb-4 block tracking-tighter">12+</span>
          <p className="text-xs font-mono uppercase tracking-widest opacity-40">Alberta Communities Impacted</p>
        </div>
        <div className="block-container py-24">
          <span className="text-5xl font-medium mb-4 block tracking-tighter">1.0px</span>
          <p className="text-xs font-mono uppercase tracking-widest opacity-40">Maximum Grid Deviation</p>
        </div>
      </section>

      <section className="block-container py-32 flex flex-col md:flex-row gap-20 items-center justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium mb-6">Our Perspective</h2>
          <p className="text-lg opacity-70">
            Alberta is built on engineering, trades, and hard work. Your visual identity should reflect that same level of competence. We don't just make things look good; we make them look like they belong in a high-preformance environment.
          </p>
        </div>
        <div className="w-full md:w-1/3 aspect-square border border-studio-line p-1 flex items-center justify-center">
           <div className="w-full h-full border border-studio-line relative overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/alberta-landscape/800/800" 
                alt="Alberta Context"
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 studio-grid opacity-10" />
           </div>
        </div>
      </section>
    </motion.div>
  );
}
