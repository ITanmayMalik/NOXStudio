import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1440px] mx-auto"
    >
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col border-x border-studio-line">
        <div className="flex-grow grid grid-cols-1 md:grid-cols-12">
          {/* Main Headline Pane */}
          <div className="md:col-span-8 block-container border-b md:border-r flex flex-col justify-center py-20">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-60">North American Based -- Studio 01</span>
            </motion.div>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-[80px] font-bold leading-[0.9] tracking-tighter mb-12 max-w-2xl uppercase"
            >
              Structured <br/> design for <br/> <span className="text-studio-line-dark italic">your</span> <br/> business.
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-md text-sm leading-relaxed opacity-100 font-medium mb-12"
            >
              We build well structured design systems that give your business a solid foundation to grow. North American based, we create uncompromising work for the local brands that keep your business moving.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              <Link to="/portfolio" className="group flex items-center gap-4 px-8 py-4 bg-studio-text text-studio-bg font-bold uppercase tracking-widest text-xs transition-all hover:bg-studio-line-dark">
                View Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Secondary Meta/Status Pane */}
          <div className="md:col-span-4 flex flex-col">
            <div className="flex-1 block-container border-b space-y-8 flex flex-col justify-center">
              <div className="border-t border-studio-line pt-4">
                <p className="text-[10px] uppercase tracking-widest opacity-50 mb-4 font-bold">Studio Focus</p>
                <div className="space-y-1 font-mono text-[10px] uppercase opacity-90 font-bold">
                  <p>01 Branding</p>
                  <p>02 Website Developing</p>
                  <p>03 Graphic Design / UGC</p>
                </div>
              </div>
              
              <div className="border-t border-studio-line pt-4">
                <p className="text-[10px] uppercase tracking-widest opacity-50 mb-4 font-bold">Current Status</p>
                <div className="space-y-1 font-mono text-[10px] uppercase">
                  <p className="opacity-90 font-bold">NORTH AMERICA — {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })} MST</p>
                  <p className="text-green-700 font-bold">[ TAKING NEW PROJECTS ]</p>
                </div>
              </div>
            </div>

            <div className="aspect-square w-full bg-black border-b md:border-b-0 border-studio-line flex items-center justify-center p-12 relative overflow-hidden selection:bg-white selection:text-black">
              <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-white/40 relative z-10 text-center">Service Module / Visual Placeholder</span>
              <div className="absolute inset-0 studio-grid opacity-10" />
            </div>
          </div>
        </div>

        {/* Marquee or subtle secondary line */}
        <div className="h-20 border-b border-studio-line flex items-center overflow-hidden whitespace-nowrap bg-studio-bg text-studio-text selection:bg-black selection:text-white">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex gap-20 px-10 w-fit"
          >
            {[...Array(4)].map((_, i) => (
              <span key={i} className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-60 font-bold">
                Better Logos / Faster Websites / Real Social Content / North American Businesses
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Breakdown Preview */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-x border-b border-studio-line bg-studio-bg">
        <div className="block-container border-b md:border-b-0 md:border-r">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 mb-12 font-bold">Latest Project</h2>
          <div className="aspect-[16/10] bg-black relative overflow-hidden group selection:bg-white selection:text-black">
            {PROJECTS[0].image && PROJECTS[0].image !== "/placeholder_black.png" ? (
              <img 
                src={PROJECTS[0].image} 
                alt={PROJECTS[0].title}
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">Project Display Placeholder</span>
              </div>
            )}
            <div className="absolute inset-0 border border-studio-text/20 pointer-events-none" />
            <div className="absolute inset-0 studio-grid opacity-10" />
          </div>
          <div className="mt-8 flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold mb-2 uppercase">01. Brand Revamp</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-80 font-bold">Visual Identity & Custom Graphics</p>
            </div>
            <Link to="/portfolio/brand-identity" className="p-3 border border-studio-line hover:border-studio-text transition-colors">
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>

        <div className="block-container flex flex-col justify-center">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60 mb-12 font-bold">Our Approach</h2>
          <p className="text-2xl md:text-3xl leading-tight font-bold mb-8">
            We don't do "one-size-fits-all" design. We build visual systems that actually help you stand out. Whether it's a new brand or a better website, we keep things simple and effective.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 py-3 border-t border-studio-line">
              <span className="font-mono text-[10px] opacity-60 font-bold">001</span>
              <span className="text-xs uppercase tracking-widest font-bold">Simple over complex</span>
            </div>
            <div className="flex items-center gap-4 py-3 border-t border-studio-line text-studio-line-dark">
              <span className="font-mono text-[10px] opacity-60 font-bold">002</span>
              <span className="text-xs uppercase tracking-widest font-bold">Fast over flashy</span>
            </div>
            <div className="flex items-center gap-4 py-3 border-t border-studio-line border-b">
              <span className="font-mono text-[10px] opacity-60 font-bold">003</span>
              <span className="text-xs uppercase tracking-widest font-bold">Real results over filler</span>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
