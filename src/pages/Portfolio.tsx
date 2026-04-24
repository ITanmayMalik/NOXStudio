import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';


export default function Portfolio() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-[1440px] mx-auto min-h-screen border-x border-studio-line"
    >
      <section className="block-container border-b border-studio-line py-20 md:py-32">
        <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 font-bold">Recent Work</h1>
        <h2 className="text-4xl md:text-7xl font-bold leading-[1.1] tracking-tight">
          Real results for <br />
          <span className="text-studio-line-dark">real businesses.</span>
        </h2>
      </section>

      <div className="divide-y divide-studio-line">
        {PROJECTS.map((project, index) => (
          <section key={project.id} className="grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            {/* Visual Pane */}
            <div className="md:col-span-12 lg:col-span-7 block-container bg-black/5 border-b lg:border-b-0 lg:border-r">
              <div className="aspect-[16/9] relative overflow-hidden group selection:bg-white selection:text-black">
                {project.image && project.image !== "/placeholder_black.png" ? (
                  <img 
                    src={project.image} 
                    alt={project.title}
                    // CHANGED: Removed "grayscale" and "group-hover:grayscale-0"
                    className="w-full h-full object-contain transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-black">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold">Project Display Placeholder</span>
                  </div>
                )}
                <div className="absolute inset-0 studio-grid opacity-10 pointer-events-none" />
              </div>
            </div>

            {/* Content Pane */}
            <div className="md:col-span-12 lg:col-span-5 flex flex-col">
              <div className="block-container border-b flex justify-between items-start">
                <div>
                  <span className="font-mono text-[10px] opacity-60 mb-1 block font-bold">{project.displayId} / 0{PROJECTS.length}</span>
                  <h3 className="text-2xl font-bold tracking-tight uppercase">{project.title}</h3>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-mono uppercase opacity-60 font-bold">{project.year}</p>
                   <p className="text-[10px] font-mono uppercase opacity-60 font-bold">{project.category}</p>
                </div>
              </div>

              <div className="flex-1 block-container">
                 <div className="space-y-12">
                   <div>
                     <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-70 mb-3 text-studio-text font-bold">What was wrong?</h4>
                     <p className="text-sm leading-relaxed opacity-100 italic font-medium">"{project.problem}"</p>
                   </div>
                   <div>
                     <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-70 mb-3 text-studio-text font-bold">What we did</h4>
                     <p className="text-sm leading-relaxed opacity-100 font-medium">{project.system}</p>
                   </div>
                   <div>
                     <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-70 mb-3 text-studio-text font-bold">How it helped</h4>
                     <p className="text-sm leading-relaxed font-bold">{project.result}</p>
                   </div>
                 </div>
              </div>

              <Link 
                to={`/portfolio/${project.id}`} 
                className="block-container border border-studio-line bg-studio-bg hover:bg-studio-text hover:text-studio-bg transition-colors flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] font-bold"
              >
                Learn more about this project
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </motion.div>
  );
}