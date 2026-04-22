import React from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, Layers, Box } from 'lucide-react';

const SERVICES = [
  {
    icon: <Layers size={32} strokeWidth={1.5} />,
    title: "Branding",
    description: "We help you figure out what your business actually stands for. It's more than just a logo, it's about creating a look and feel that tells your story clearly to everyone who sees it.",
    points: ["Logo Design", "Visual Identity", "Brand Guidelines", "Social Media Kits"]
  },
  {
    icon: <LayoutGrid size={32} strokeWidth={1.5} />,
    title: "Website Developing",
    description: "We build websites that actually work. They're fast, easy to use, and designed to help you connect with your customers without any unnecessary tech clutter.",
    points: ["Responsive Sites", "Custom Showcases", "E-commerce", "Completely Personalized"]
  },
  {
    icon: <Box size={32} strokeWidth={1.5} />,
    title: "Graphic Design / UGC",
    description: "Whether it's for your feed or a physical flyer, we create content that people actually want to look at. We also help you manage user-generated content to build trust with your audience.",
    points: ["Social Content", "Print Design", "UGC Strategy"]
  },
  {
    icon: <LayoutGrid size={32} strokeWidth={1.5} />,
    title: "Managed Hosting",
    description: "We don't just build it; we make sure it stays live and fast. We handle the technical heavy lifting of hosting so you can focus on running your business locally.",
    points: ["Reliable Uptime", "Speed Optimization", "Maintenance"]
  }
];

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-[1440px] mx-auto min-h-screen border-x border-studio-line"
    >
      <section className="block-container border-b border-studio-line py-20 md:py-32">
        <div className="max-w-4xl">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 font-bold">Capabilities</h1>
          <h2 className="text-4xl md:text-7xl font-bold leading-[1.1] tracking-tight">
            Design services built <br />
            <span className="text-studio-line-dark">to scale your business.</span>
          </h2>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 divide-y border-b border-studio-line">
        {SERVICES.map((service, index) => (
          <div key={index} className={`block-container group hover:bg-studio-text hover:text-studio-bg transition-colors duration-500 selection:bg-black selection:text-white hover:selection:bg-white hover:selection:text-black ${index % 2 === 0 ? 'md:border-r border-studio-line' : ''}`}>
            <div className="mb-12 text-studio-text group-hover:text-studio-bg transition-colors">
              {service.icon}
            </div>
            <h3 className="text-3xl font-bold mb-6 uppercase">{service.title}</h3>
            <p className="text-lg opacity-90 group-hover:opacity-100 mb-10 leading-relaxed font-medium">
              {service.description}
            </p>
            <div className="space-y-3 pt-8 border-t border-studio-line">
              {service.points.map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.4 bg-current opacity-40 shrink-0" />
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="block-container py-32 flex flex-col items-center">
        <h4 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-16 font-bold text-center">Our Process</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 w-full max-w-7xl">
          <div className="space-y-6">
            <h5 className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-40">01 / DISCOVERY</h5>
            <div className="space-y-4">
              <h6 className="text-xl font-bold uppercase leading-tight">Project Consultation</h6>
              <p className="text-sm opacity-80 leading-relaxed font-medium">We start with a direct conversation to dive into your idea, project goals, and functional requirements.</p>
            </div>
          </div>

          <div className="space-y-6">
            <h5 className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-40">02 / SCOPING</h5>
            <div className="space-y-4">
              <h6 className="text-xl font-bold uppercase leading-tight">Valuation & Timeline</h6>
              <p className="text-sm opacity-80 leading-relaxed font-medium">We provide a transparent estimate of costs and a structured timeline so you know exactly what to expect.</p>
            </div>
          </div>

          <div className="space-y-6">
            <h5 className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-40">03 / DRAFTING</h5>
            <div className="space-y-4">
              <h6 className="text-xl font-bold uppercase leading-tight">Skeleton Framework</h6>
              <p className="text-sm opacity-80 leading-relaxed font-medium">We build a functional skeleton to explore the layout and ensure the design direction matches your vision.</p>
            </div>
          </div>

          <div className="space-y-6">
            <h5 className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-40">04 / PRECISION</h5>
            <div className="space-y-4">
              <h6 className="text-xl font-bold uppercase leading-tight">Final Deployment</h6>
              <p className="text-sm opacity-80 leading-relaxed font-medium">Every detail is finalized for launch, delivering a clean, professional system ready for your customers.</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
