import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';


export default function About() {
  const capabilities = [
    {
      category: "Branding",
      items: ["Visual ID", "Strategy", "Type Design"],
      link: "/services#branding"
    },
    {
      category: "Web",
      items: ["React/Next.js", "UI/UX Engineering", "SEO Flow"],
      link: "/services#website-developing"
    },
    {
      category: "Social",
      items: ["Brand Graphics", "Paid Ad Design", "Content Ops"],
      link: "/services#graphic-design"
    },
    {
      category: "Hosting",
      items: ["24/7 Uptime", "Direct Support", "Weekly Backups"],
      link: "/services#managed-hosting"
    }
  ];

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="About NOX Studio | Global Branding & Design" 
        description="Learn about NOX Studio (NOX.), a global design agency based in Calgary. We help businesses worldwide define their identity through strategic branding and web design."
        canonical="https://www.noxstdio.com/about"
      />
      {/* Page Header */}
      <section className="block-container border-b border-studio-line pt-32 pb-32 bg-pastel-blue/5">
        <div className="max-w-4xl">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-80 mb-12 font-bold">The Studio</h1>
          <h2 className="text-5xl md:text-8xl font-display font-bold leading-[1] tracking-tight uppercase mb-12">
            Brand <span className="text-studio-line-dark italic font-bold">identities</span> <br />
            and websites <br />
            that <span className="text-studio-line-dark italic font-bold">work</span>.
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl leading-relaxed opacity-90 font-medium">
             NOX Studio is a design studio based in Canada, serving a global client base. We help you figure out what your business actually stands for through strategic <Link to="/services" className="underline hover:opacity-100 transition-opacity mx-1">branding</Link> and high-performance <Link to="/services" className="underline hover:opacity-100 transition-opacity mx-1">web design</Link>.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-studio-line">
        <div className="block-container border-b md:border-b-0 md:border-r border-studio-line bg-pastel-amber/10">
          <h3 className="text-sm font-mono uppercase tracking-[0.4em] opacity-80 mb-12 font-bold">Our Take</h3>
          <p className="text-2xl md:text-3xl font-display font-bold leading-tight mb-8">
            We build brand identities and websites that work as hard as you do.
          </p>
          <p className="text-base opacity-80 leading-relaxed font-medium">
            We handle the branding and technical details so you can focus on what you do best, while making sure your business looks and feels the part. We use a structured approach to every project, creating work that actually serves a purpose.
          </p>
        </div>
        <div className="block-container flex flex-col justify-center bg-pastel-rose/5">
          <div className="space-y-12 py-6">
            <div className="space-y-3">
              <h4 className="text-xl font-display font-bold uppercase tracking-tight">Precision First</h4>
              <p className="text-sm opacity-80 leading-relaxed font-medium">We skip the design fluff and get straight to building visual systems that actually work.</p>
            </div>
            <div className="space-y-3">
              <h4 className="text-xl font-display font-bold uppercase tracking-tight">Focus</h4>
              <p className="text-sm opacity-80 leading-relaxed font-medium">We focus on what matters to your brand and cut out the rest, ensuring clarity across every touchpoint.</p>
            </div>
            <div className="space-y-3">
              <h4 className="text-xl font-display font-bold uppercase tracking-tight">
                After Hours
              </h4>
              <p className="text-sm opacity-80 leading-relaxed font-medium">
                The streetwear brand of The NOX Projects. Explore our custom garments and exclusive drops at <a href="https://www.noxafterhours.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-studio-line-dark font-bold transition-all">noxafterhours.com ↗</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="border-b border-studio-line">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-studio-line">
          {[
            { 
              title: "Direct Communication", 
              desc: "We give you what you need, not what you want to hear. If a request won't help your business, we'll tell you.",
              bg: "bg-pastel-blue/20"
            },
            { 
              title: "Strategic Clarity", 
              desc: "We strip away the noise to find the core message. Minimalist design is about maximizing clarity.",
              bg: "bg-pastel-green/20"
            },
            { 
              title: "Professional Craft", 
              desc: "We treat our work like a trade. We show up, we execute at a high level, and we deliver on our promises.",
              bg: "bg-pastel-purple/20"
            }
          ].map((v, i) => (
            <div key={i} className={`block-container ${v.bg}`}>
              <h3 className="text-2xl font-display font-bold mb-6 uppercase tracking-tight">{v.title}</h3>
              <p className="text-sm opacity-80 leading-relaxed font-medium">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools & Capabilities */}
      <section className="border-b border-studio-line bg-pastel-green/5">
        <div className="pl-[45px] pr-0 pt-[40px] pb-0 h-[100px] border-b border-studio-line">
          <h3 className="text-[15px] font-mono uppercase tracking-[0.4em] opacity-80 font-bold">Studio Capabilities</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-studio-line">
          {capabilities.map((cap, i) => (
            <Link 
              key={i} 
              to={cap.link}
              className="group block-container block hover:bg-black/75 hover:text-white transition-all duration-500"
            >
              <h4 className="text-xl font-display font-bold uppercase mb-8 group-hover:translate-x-2 transition-transform">{cap.category}</h4>
              <div className="space-y-2 text-[10px] uppercase font-mono opacity-80 font-bold">
                {cap.items.map((item, idx) => (
                  <p key={idx} className="group-hover:opacity-100 transition-opacity">{item}</p>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 flex flex-col items-center text-center border-b border-studio-line bg-pastel-rose/10">
        <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-12 font-bold">Let's build your identity.</h2>
        <Link to="/contact" className="btn-primary px-12">
          Start Conversation
        </Link>
      </section>
    </PageTransition>
  );
}
