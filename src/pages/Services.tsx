import React from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, Layers, Box } from 'lucide-react';

const SERVICES = [
  {
    icon: <Layers size={32} strokeWidth={1.5} />,
    title: "Branding",
    description: "We help you figure out what your business actually stands for. It's more than just a logo—it's about creating a look and feel that tells your story clearly to everyone who sees it.",
    points: ["Logo Design", "Visual Identity", "Brand Guidelines", "Social Media Kits"]
  },
  {
    icon: <LayoutGrid size={32} strokeWidth={1.5} />,
    title: "Website Developing",
    description: "We build websites that actually work. They're fast, easy to use, and designed to help you connect with your customers without any unnecessary tech clutter.",
    points: ["Responsive Sites", "Portfolio Pages", "E-commerce", "Performance Tuning"]
  },
  {
    icon: <Box size={32} strokeWidth={1.5} />,
    title: "Graphic Design / UGC",
    description: "Whether it's for your feed or a physical flyer, we create content that people actually want to look at. We also help you manage user-generated content to build trust with your audience.",
    points: ["Social Content", "Print Design", "UGC Strategy", "Ad Creatives"]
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
            Services built <br />
            <span className="text-studio-line-dark">to help you grow.</span>
          </h2>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-studio-line border-b border-studio-line">
        {SERVICES.map((service, index) => (
          <div key={index} className="block-container group hover:bg-studio-text hover:text-studio-bg transition-colors duration-500 selection:bg-black selection:text-white hover:selection:bg-white hover:selection:text-black">
            <div className="mb-12 text-studio-text group-hover:text-studio-bg transition-colors">
              {service.icon}
            </div>
            <h3 className="text-3xl font-bold mb-6">{service.title}</h3>
            <p className="text-lg opacity-90 group-hover:opacity-100 mb-10 leading-relaxed font-medium">
              {service.description}
            </p>
            <div className="space-y-3 pt-8 border-t border-studio-line">
              {service.points.map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-current opacity-40" />
                  <span className="text-xs uppercase tracking-widest font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="block-container py-32 flex flex-col items-center text-center">
        <h4 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-8 font-bold">Our Process</h4>
        <div className="flex flex-col md:flex-row gap-8 md:gap-0 items-center justify-between w-full max-w-6xl">
          <div className="space-y-4 px-8">
            <h5 className="text-xl font-bold">01. Audit</h5>
            <p className="text-sm opacity-80 font-medium">Discovery and structural analysis of existing assets.</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-studio-line" />
          <div className="space-y-4 px-8">
            <h5 className="text-xl font-bold">02. Framework</h5>
            <p className="text-sm opacity-80 font-medium">Establishing the mathematical grid and core variables.</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-studio-line" />
          <div className="space-y-4 px-8">
            <h5 className="text-xl font-bold">03. Build</h5>
            <p className="text-sm opacity-80 font-medium">Precise development of the entire design system.</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-studio-line" />
          <div className="space-y-4 px-8">
            <h5 className="text-xl font-bold">04. Deployment</h5>
            <p className="text-sm opacity-80 font-medium">Final roll-out and quality assurance testing.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
