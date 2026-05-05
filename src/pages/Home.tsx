import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';

const SLIDES = [
  "/MonthlyUpdateMay.png",
  "/MonthlyUpdateMayBlog.png"
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Branding & Web Design Studio | NOX Studio"
        description="NOX Studio (NOX.) is a global branding and web design studio headquartered in Calgary, Alberta. High-performance visual systems and websites for businesses worldwide."
        canonical="https://www.noxstdio.com/"
      />
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col bg-pastel-blue/5">
        <div className="flex-grow grid grid-cols-1 md:grid-cols-12">
          {/* Main Headline Pane */}
          <div className="md:col-span-8 block-container border-b md:border-r border-studio-line flex flex-col justify-center py-24 md:py-32 bg-white/40 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-60">Alberta / Canada -- Studio 01</span>
            </motion.div>
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.3
                  }
                }
              }}
              className="text-5xl md:text-[80px] font-display font-bold leading-[0.9] tracking-tighter mb-12 max-w-2xl uppercase"
            >
              {["Structured", "design", "for", "your", "business."].map((word, i) => (
                <motion.span 
                  key={i} 
                  className="inline-block mr-[0.2em]"
                  variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                  }}
                >
                  {word === "your" ? <span className="text-studio-line-dark italic font-bold">{word}</span> : word}
                  {i === 1 || i === 2 || i === 3 ? <br/> : null}
                </motion.span>
              ))}
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-md text-sm leading-relaxed opacity-100 font-medium mb-12"
            >
              We build visual systems and websites that just work. Based in Alberta, designed to match how you do business. No fluff. Just results.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              <Link to="/portfolio" className="btn-primary group">
                View Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Secondary Meta/Status Pane */}
          <div className="md:col-span-4 flex flex-col">
            <div className="flex-1 block-container border-b border-studio-line space-y-8 flex flex-col justify-center bg-pastel-blue/10">
              <div className="border-t border-studio-line pt-4">
                <p className="text-[10px] uppercase tracking-widest opacity-50 mb-4 font-bold">Studio Focus</p>
                <ul className="space-y-1 font-mono text-[10px] uppercase opacity-90 font-bold">
                  <li>01 Branding</li>
                  <li>02 Website Developing</li>
                  <li>03 Graphic Design / UGC</li>
                  <li>04 Managed Hosting</li>
                </ul>
              </div>
              
              <div className="border-t border-studio-line pt-4">
                <p className="text-[10px] uppercase tracking-widest opacity-50 mb-4 font-bold">Inquiries</p>
                <div className="space-y-1 font-mono text-[10px] uppercase">
                  <p className="opacity-90 font-bold">Response time &lt;72 hours</p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-green-700 font-bold">[ TAKING NEW PROJECTS ]</p>
                    <Link to="/contact" className="btn-primary py-2 px-4 italic text-[9px]">
                      Inquire
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="aspect-square w-full border-b md:border-b-0 border-studio-line flex items-center justify-center relative overflow-hidden bg-studio-bg group">
              <AnimatePresence mode="wait">
                  <motion.img 
                  key={currentSlide}
                  src={SLIDES[currentSlide]} 
                  alt="Studio Visual"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  width={600}
                  height={600}
                  fetchPriority={currentSlide === 0 ? "high" : "auto"}
                  className="w-full h-full object-contain p-4"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/noxstudiologo.png";
                  }}
                />
              </AnimatePresence>
              
              {/* Manual Controls */}
              <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-4 z-20">
                <button 
                  onClick={prevSlide}
                  className="p-2 bg-white/80 backdrop-blur-sm border border-studio-line hover:bg-black hover:text-white transition-all duration-300"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-1.5">
                  {SLIDES.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 transition-all duration-300 ${currentSlide === i ? 'w-4 bg-black' : 'w-1 bg-black/20'}`}
                    />
                  ))}
                </div>
                <button 
                  onClick={nextSlide}
                  className="p-2 bg-white/80 backdrop-blur-sm border border-studio-line hover:bg-black hover:text-white transition-all duration-300"
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-b border-studio-line">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 md:divide-x divide-studio-line">
          {[
            { 
              id: "01", 
              title: "Branding", 
              desc: "Deep-dive visual identity systems built for scale and consistency.",
              color: "bg-pastel-blue"
            },
            { 
              id: "02", 
              title: "Development", 
              desc: "Fast, clean websites that help your business grow without the technical headache.",
              color: "bg-pastel-green"
            },
            { 
              id: "03", 
              title: "Content / UGC", 
              desc: "Strategic social assets and design that drives actual conversions.",
              color: "bg-pastel-purple"
            },
            { 
              id: "04", 
              title: "Managed Hosting", 
              desc: "Fast, reliable hosting with zero downtime and technical support.",
              color: "bg-pastel-amber"
            }
          ].map((service, i) => (
            <Link 
              key={i} 
              to="/services" 
              className={`block-container group transition-all duration-500 hover:bg-black/75 hover:text-white overflow-hidden relative ${service.color}/20 ${i === 3 ? 'md:border-r-0' : ''}`}
            >
              <div className={`absolute inset-0 ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              <span className="block font-mono text-[10px] mb-12 opacity-40 font-bold group-hover:opacity-20">{service.id}</span>
              <h3 className="text-3xl font-display font-bold mb-6 uppercase tracking-tight">{service.title}</h3>
              <p className="text-sm opacity-70 group-hover:opacity-90 leading-relaxed font-medium mb-12 max-w-xs">{service.desc}</p>
              <div className="flex items-center gap-2 text-[9px] font-mono tracking-widest uppercase font-bold group-hover:translate-x-2 transition-transform">
                Details <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="block-container border-b border-studio-line bg-pastel-amber/5 py-24 md:py-32">
        <div className="max-w-4xl mb-24">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-60 mb-8 font-bold">Our Process</h2>
          <p className="text-4xl md:text-5xl font-display font-bold leading-[1.1] tracking-tight uppercase">
            A structured approach to <span className="text-studio-line-dark italic font-bold">creative</span> problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            { n: "01", t: "Discovery", d: "Deep audit of needs and project goals." },
            { n: "02", t: "Strategy", d: "Building the roadmap and wireframes." },
            { n: "03", t: "Design", d: "High-fidelity execution of visual systems." },
            { n: "04", t: "Result", d: "Optimization and final deployment." }
          ].map((step, i) => (
            <div key={i} className="space-y-4">
              <span className="inline-block px-3 py-1 bg-pastel-amber-muted rounded-full text-[9px] font-mono font-bold">{step.n}</span>
              <h4 className="text-xl font-display font-bold uppercase">{step.t}</h4>
              <p className="text-sm opacity-60 leading-relaxed font-medium">{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who This Is For */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-studio-line">
        <div className="block-container bg-studio-text text-studio-bg selection:bg-white! selection:text-black!">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-60 mb-16 font-bold">Partnerships</h2>
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-display font-bold mb-4 uppercase tracking-tighter">Small to Mid-Size Businesses</h3>
              <p className="text-sm opacity-70 leading-relaxed font-medium max-w-md">Looking to professionalize their digital presence and build a foundation for long-term growth in the Alberta market.</p>
            </div>
            <div>
              <h3 className="text-3xl font-display font-bold mb-4 uppercase tracking-tighter">High-Growth Startups</h3>
              <p className="text-sm opacity-70 leading-relaxed font-medium max-w-md">Needing speed and clarity and wanting to launch products that actually represent their brand on a higher level.</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center p-12 bg-pastel-green/5">
          <div className="max-w-sm text-center">
            <h3 className="text-2xl font-display font-bold mb-8">"We work with businesses of all sizes to build clear, honest visual systems that help them connect with their audience."</h3>
            <div className="w-12 h-[1px] bg-studio-line mx-auto mb-8"></div>
            <p className="text-[10px] font-mono uppercase tracking-widest opacity-60 font-bold">Studio Ethics 01</p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="block-container border-b border-studio-line bg-pastel-purple/5 flex flex-col items-center text-center py-24 md:py-32">
        <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-60 mb-20 font-bold">Selected Feedback</h2>
        <div className="max-w-3xl">
          <p className="text-3xl md:text-4xl font-display font-bold leading-tight mb-12">
            "NOX Studio delivered exactly what we needed. They didn't just build a site, they built a system that matches our workflow perfectly."
          </p>
          <div className="space-y-2">
            <p className="text-sm font-bold uppercase tracking-widest">Lukas Weber</p>
            <p className="text-[10px] font-mono uppercase opacity-50 font-bold">Founder -- Tech Startup</p>
          </div>
        </div>
      </section>

      {/* Mid-page CTA */}
      <section className="py-32 px-6 md:px-12 flex flex-col items-center text-center border-b border-studio-line bg-white relative overflow-hidden">
        <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-12 relative z-10">Ready to scale?</h2>
        <Link to="/contact" className="btn-secondary px-12 italic">
          Get a Quote Proposal
        </Link>
      </section>

      {/* Final CTA Strip */}
      <section className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-studio-line border-b border-studio-line">
        <div className="md:col-span-8 block-container bg-pastel-green/10">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tighter font-bold">Your business deserves better design.</h2>
          <p className="text-sm opacity-70 leading-relaxed font-medium max-w-md mb-12">
            Stop settling for template builds and generic branding. Our 
            <Link to="/services" className="underline hover:opacity-50 transition-opacity mx-1">design services</Link> 
            are built for impact. Browse our 
            <Link to="/portfolio" className="underline hover:opacity-50 transition-opacity mx-1">portfolio</Link> 
            to see how we build intentional systems that actually work for your business outcomes.
          </p>
          <Link to="/contact" className="btn-primary inline-flex">
            Start Your Project <ArrowRight size={14} />
          </Link>
        </div>
        <div className="md:col-span-4 block-container flex flex-col justify-end gap-12">
          <div className="border-t border-studio-line pt-8">
            <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-4 font-bold">Local Contact</h4>
            <p className="text-xs font-bold uppercase">Calgary, AB / Canada</p>
            <p className="text-xs opacity-60 mt-1">info@noxstdio.com</p>
          </div>
          <div className="border-t border-studio-line pt-8">
            <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-4 font-bold">Current Status</h4>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <p className="text-xs font-bold uppercase">Accepting new projects</p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
