import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';

const SERVICES_DETAILED = [
  {
    id: "branding",
    title: "Branding",
    outcome: "Establishing a visual voice that commands attention.",
    description: "We help you figure out what your business actually stands for. It's more than just a logo - it's about creating a language that tells your story clearly. View our latest branding work in our portfolio.",
    deliverables: ["Primary & Secondary Logos", "Type System & Color Palette", "Visual Direction", "Brand Guidelines", "Social Media Kits"],
    timeline: "1-2 Weeks",
    anchor: "Average: $5,000 (One-time project)",
    bg: "bg-pastel-blue/20"
  },
  {
    id: "website-developing",
    title: "Website Developing",
    outcome: "Websites that actually work and convert.",
    description: "We build websites that are fast, easy to use, and designed to help you connect with your customers. Check out our portfolio for some examples of high-performance builds.",
    deliverables: ["Custom UI/UX Design", "Responsive Development", "SEO Foundation", "Performance Optimization"],
    timeline: "1-2 Weeks",
    anchor: "Average: $6,500 (Custom build)",
    bg: "bg-pastel-green/20"
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    outcome: "Content that people actually want to look at.",
    description: "Whether it's for your feed or a physical flyer, we create content that resonates. We help scale your business visually across platforms with consistent and purposeful designs.",
    deliverables: [
      "Custom Social Posts & Feed Layouts",
      "High-End Product Graphics & Visual Assets",
      "Core Logo Design & Brand Assets",
      "Content Direction & Concept Ideation",
      "Posting Strategy (What, when, and how to post)",
      "Monthly Asset Calendar"
    ],
    timeline: "Active Support",
    anchor: "Average: $2,000 / month (Recurring)",
    bg: "bg-pastel-purple/20"
  },
  {
    id: "managed-hosting",
    title: "Managed Hosting",
    outcome: "Infrastructure that stays live and fast.",
    description: "We don't just build it; we make sure it stays live. We handle the technical heavy lifting of hosting so you can focus on running your business locally.",
    deliverables: ["Fast Hosting", "Security Monitoring", "Weekly Backups", "Speed Audits", "Direct Support"],
    timeline: "Ongoing",
    anchor: "Average: $99 / month (Recurring)",
    bg: "bg-pastel-rose/20"
  }
];

export default function Services() {
  const { hash } = useLocation();
  const serviceRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = serviceRefs.current[id];
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 600);
      }
    }
  }, [hash]);

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Design Services | Global Branding & Web Development"
        description="NOX Studio provides specialized branding, website development, and managed hosting for businesses globally, headquartered in Calgary, Alberta."
        canonical="https://www.noxstdio.com/services"
      />
      {/* Intro */}
      <section className="block-container border-b border-studio-line pt-32 pb-24 bg-pastel-amber/10">
        <div className="max-w-4xl">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-80 mb-12 font-bold">Capabilities</h1>
          <h2 className="text-5xl md:text-8xl font-display font-bold leading-[1] tracking-tight uppercase mb-8">
            Our <span className="text-studio-line-dark italic font-bold">services</span>
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl leading-relaxed opacity-90 font-medium mb-12">
            We build brand identities and websites that work. We work with and around your budget to provide high-end results without the agency overhead.
          </p>
          
          {/* Flexible Pricing Emphasis Block */}
          <div className="bg-white/80 border border-studio-line p-8 md:p-10 mb-12 rounded-sm max-w-3xl backdrop-blur-sm">
            <h3 className="text-lg font-mono uppercase tracking-widest font-bold mb-4 text-studio-line-dark">
              // Rates & Budget Flexibility
            </h3>
            <p className="text-base md:text-lg font-bold leading-relaxed mb-4 text-black">
              Budget shouldn't stand in the way of great design. We love working with startups and businesses of all sizes. Our quality is non-negotiable, but our deliverables are flexible.
            </p>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              <span className="font-bold uppercase tracking-wider text-xs block mb-1">Example Scope Customization:</span>
              If you only need a high-impact logo right now instead of the full branding kit, we’re always happy to customize a scope that works for you. All standard listed rates are fully negotiable based on your project goals.
            </p>
          </div>

          <Link to="/contact" className="btn-secondary italic">
            Request a Custom Quote
          </Link>
        </div>
      </section>

      {/* Services List */}
      <div className="divide-y divide-studio-line">
        {SERVICES_DETAILED.map((service, i) => (
          <motion.section 
            key={service.id} 
            id={service.id}
            ref={el => serviceRefs.current[service.id] = el}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
            className={`grid grid-cols-1 md:grid-cols-12 ${service.bg} group hover:bg-black/75 hover:text-white transition-all duration-500 relative`}
          >
            <div className="absolute top-8 right-8 text-[40px] font-display font-bold opacity-5 group-hover:opacity-10 transition-opacity select-none z-0">
              0{i + 1}
            </div>
            <div className="md:col-span-7 block-container border-b md:border-b-0 md:border-r border-studio-line relative overflow-hidden">
              <div className={`absolute inset-0 ${service.bg.replace('/20', '')} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              <h3 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-8 relative z-10">{service.title}</h3>
              <p className="text-sm font-mono uppercase tracking-widest opacity-80 mb-8 font-bold italic relative z-10">Outcome: {service.outcome}</p>
              <p className="text-sm md:text-base opacity-80 group-hover:opacity-90 leading-relaxed font-medium mb-12 relative z-10">{service.description}</p>
              
              <Link to="/contact" className="btn-primary py-3 px-6 text-[10px] inline-flex items-center gap-2 group relative z-10 border-current">
                Inquire <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
            
            <div className="md:col-span-5 flex flex-col divide-y divide-studio-line/40">
              <div className="p-8 md:p-12">
                <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-80 mb-8 font-bold text-current">Standard Deliverables</h4>
                <ul className="grid grid-cols-1 gap-4">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs font-bold uppercase tracking-wide">
                      <span className="w-1.5 h-1.5 bg-studio-text opacity-20"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="grid grid-cols-2 divide-x divide-studio-line/40">
                <div className="p-8 md:p-12">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-80 mb-4 font-bold text-current">Timeline</h4>
                  <p className="text-sm font-bold uppercase">{service.timeline}</p>
                </div>
                <div className="p-8 md:p-12">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-80 mb-4 font-bold text-current">Rates (Negotiable)</h4>
                  <p className="text-xs font-bold uppercase font-mono leading-relaxed">{service.anchor}</p>
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      <section className="block-container py-32 flex flex-col items-center text-center bg-pastel-rose/5 border-b border-studio-line">
        <h2 className="text-3xl md:text-5xl font-display font-bold uppercase mb-12 tracking-tighter">Don't see what you need?</h2>
        <p className="text-lg opacity-80 mb-12 max-w-xl font-medium">We handle custom projects that require unique technical or creative solutions. Reach out for a bespoke consultation.</p>
        <Link to="/contact" className="btn-secondary italic px-12">
          Request Custom Estimate
        </Link>
      </section>
    </PageTransition>
  );
}