import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Clock, MapPin, Tag } from 'lucide-react';
import { PROJECTS } from '../constants';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SEO title="Project Not Found" />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-studio-line-dark hover:text-studio-text flex items-center gap-2 justify-center font-bold uppercase text-xs tracking-widest">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <PageTransition
      className="max-w-[1440px] mx-auto min-h-screen border-x border-studio-line selection:bg-studio-text selection:text-studio-bg"
    >
      <SEO 
        title={`${project.title} | NOX Projects`}
        description={`${project.title} - A ${project.category} case study by NOX Studio in ${project.location}: ${project.problem.substring(0, 150)}...`}
        canonical={`https://www.noxstdio.com/portfolio/${project.id}`}
        ogType="article"
        ogImage={`https://www.noxstdio.com${project.image}`}
        keywords={`${project.title}, ${project.category}, ${project.location}, NOX Studio, NOX Projects, design case study, agency projects`}
      />
      {/* Header / Intro Section */}
      <section className="block-container border-b border-studio-line py-20 md:py-32 bg-pastel-blue/5">
        <Link 
          to="/portfolio" 
          className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity mb-12 font-bold"
        >
          <ArrowLeft size={14} /> Back to Portfolio
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8">
            <h1 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-60 mb-6 font-bold">{project.displayId} / CASE STUDY</h1>
            <h2 className="text-4xl md:text-8vw font-bold leading-[0.9] tracking-tighter uppercase">
              {project.title}
            </h2>
          </div>
          <div className="md:col-span-4 flex flex-col gap-4 text-xs font-mono uppercase tracking-widest opacity-80 font-bold">
            <div className="flex items-center gap-3">
               <MapPin size={14} /> {project.location}
            </div>
            <div className="flex items-center gap-3">
               <Tag size={14} /> {project.category}
            </div>
            <div className="flex items-center gap-3">
               <Clock size={14} /> {project.year}
            </div>
          </div>
        </div>
      </section>

      {/* Main Image / Stage Section */}
      <section className="aspect-video relative overflow-hidden selection:bg-white selection:text-black border-b border-studio-line">
        {project.image && project.image !== "/placeholder_black.png" ? (
          <img 
            src={project.image} 
            alt={project.title}
            width={1600}
            height={900}
            fetchPriority="high"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
              <span className="font-mono text-xs uppercase tracking-[0.5em] text-white/20">Case Study Visual Module</span>
          </div>
        )}
        <div className="absolute bottom-8 left-8">
           <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Fig 1.0 -- {project.title} Visual Assets</span>
        </div>
      </section>

      {/* Details Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-studio-line border-b border-studio-line">
        <div className="md:col-span-7 block-container space-y-16 py-24">
           <div className="space-y-6">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-40 font-bold">Overview</h3>
              <p className="text-xl md:text-2xl leading-relaxed font-medium">
                {project.fullDescription}
              </p>
           </div>

           <div className="grid grid-cols-3 gap-8 pt-16 border-t border-studio-line">
              {project.stats.map((stat, i) => (
                <div key={i}>
                  <p className="text-[10px] font-mono uppercase opacity-40 mb-2 font-bold">{stat.label}</p>
                  <p className="text-2xl md:text-4xl font-bold tracking-tighter">{stat.value}</p>
                </div>
              ))}
           </div>
        </div>

        <div className="md:col-span-5 block-container py-24 space-y-16 bg-pastel-amber/5">
          <div className="space-y-12">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-40 font-bold">The Process</h3>
            <div className="space-y-8">
               {project.process.map((step, i) => (
                 <div key={i} className="group">
                    <p className="text-[10px] font-mono uppercase opacity-40 group-hover:opacity-100 transition-opacity mb-2 font-bold">
                      {step.step}
                    </p>
                    <p className="text-sm font-medium leading-relaxed">
                      {step.detail}
                    </p>
                 </div>
               ))}
            </div>
          </div>

          <div className="pt-16 border-t border-studio-line">
             <h3 className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-40 mb-8 font-bold">Next Steps</h3>
             <Link 
              to="/contact" 
              className="flex items-center justify-between p-6 border border-studio-line hover:border-studio-text transition-colors group"
             >
                <span className="text-xs uppercase tracking-widest font-bold">Discuss a similar project</span>
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </Link>
          </div>
        </div>
      </section>

      {/* Footer Nav */}
      <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-studio-line border-b border-studio-line">
         <Link 
          to="/portfolio" 
          className="block-container selection:bg-black selection:text-white hover:bg-studio-text hover:text-studio-bg transition-colors group flex items-center justify-between"
         >
            <div className="flex flex-col gap-2">
               <span className="text-[8px] font-mono opacity-40 uppercase tracking-widest font-bold">Navigation</span>
               <span className="text-xs uppercase tracking-widest font-bold">Return to Works</span>
            </div>
            <ArrowLeft size={16} />
         </Link>
         <Link 
          to="/services" 
          className="block-container selection:bg-black selection:text-white hover:bg-studio-text hover:text-studio-bg transition-colors group flex items-center justify-between"
         >
            <div className="flex flex-col gap-2">
               <span className="text-[8px] font-mono opacity-40 uppercase tracking-widest font-bold">Offerings</span>
               <span className="text-xs uppercase tracking-widest font-bold">View Services</span>
            </div>
            <ArrowUpRight size={16} />
         </Link>
         <Link 
          to="/contact" 
          className="block-container selection:bg-black selection:text-white hover:bg-studio-text hover:text-studio-bg transition-colors group flex items-center justify-between"
         >
            <div className="flex flex-col gap-2">
               <span className="text-[8px] font-mono opacity-40 uppercase tracking-widest font-bold">Inquiry</span>
               <span className="text-xs uppercase tracking-widest font-bold">Hire NOX Studio</span>
            </div>
            <ArrowUpRight size={16} />
         </Link>
      </section>
    </PageTransition>
  );
}