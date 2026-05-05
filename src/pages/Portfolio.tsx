import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';

export default function Portfolio() {
  const [filter, setFilter] = React.useState('All');
  
  const categories = ['All', 'Branding', 'Web', 'Application', 'Hosting'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => {
        const cat = p.category.toLowerCase();
        const filterLower = filter.toLowerCase();
        
        if (filterLower === 'web') return cat.includes('web') || cat.includes('redesign');
        if (filterLower === 'application') return cat.includes('app');
        if (filterLower === 'branding') return cat.includes('branding');
        
        return cat.includes(filterLower);
      });

  return (
    <PageTransition className="max-w-[1440px] mx-auto border-x border-studio-line font-sans">
      <SEO 
        title="Portfolio of Design Projects | NOX Studio"
        description="View selected NOX Projects. High-impact case studies in branding, web development, and visual systems for startups and businesses across North America."
        canonical="https://www.noxstdio.com/portfolio"
        keywords="nox studio, nox projects, design portfolio, branding case studies, web development, application design, vancouver design, edmonton design, la clothing brand, startup projects"
      />
      {/* Intro Section */}
      <section className="block-container border-b border-studio-line pt-32 pb-24 bg-pastel-amber/5">
        <div className="max-w-4xl">
          <h1 className="text-xs font-mono uppercase tracking-[0.4em] opacity-60 mb-12 font-bold">Selected Work</h1>
          <h2 className="text-5xl md:text-8xl font-display font-bold leading-[1] tracking-tight uppercase mb-8">
            Case studies <br />
            <span className="text-studio-line-dark italic font-bold">in</span> competence.
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl leading-relaxed opacity-70 font-medium">
            We don't just build projects; we help your business build a clear, honest brand. Explore our <Link to="/services" className="underline hover:opacity-100 transition-opacity">full service range</Link> to see how we can help your business grow.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-studio-line px-6 md:px-12 py-6 bg-white sticky top-0 z-10 flex gap-8 overflow-x-auto no-scrollbar backdrop-blur-md bg-white/80">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-[10px] font-mono uppercase tracking-widest font-bold transition-all ${
              filter === cat 
                ? 'text-studio-text opacity-100 border-b border-studio-text pb-1' 
                : 'opacity-40 hover:opacity-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Projects Grid */}
      <div className="divide-y divide-studio-line">
        {filteredProjects.map((project, index) => (
          <motion.section 
            key={project.id} 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`grid grid-cols-1 md:grid-cols-12 ${index % 2 === 1 ? 'bg-pastel-blue/5' : 'bg-white'}`}
          >
            {/* Visual Pane */}
            <div className="md:col-span-7 block-container bg-black/5 border-b md:border-b-0 md:border-r border-studio-line flex items-center justify-center relative overflow-hidden group">
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                 className="aspect-[16/10] w-full relative z-10"
               >
                 <img 
                   src={project.image} 
                   alt={project.title}
                   width={1120}
                   height={700}
                   className="w-full h-full object-contain"
                   referrerPolicy="no-referrer"
                   loading="lazy"
                 />
               </motion.div>
            </div>

            {/* Info Pane */}
            <div className="md:col-span-5 flex flex-col divide-y divide-studio-line">
              <div className="block-container bg-studio-bg flex flex-col justify-center">
                <div className="flex justify-between items-start mb-12">
                   <span className="text-[10px] font-mono opacity-40 font-bold uppercase tracking-widest">ID: {project.displayId} // {project.year}</span>
                   <span className={`px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-widest ${
                     project.category === 'Branding' ? 'bg-pastel-blue-muted' :
                     project.category === 'Hosting' ? 'bg-pastel-amber-muted' :
                     project.category.includes('Website') ? 'bg-pastel-green-muted' : 'bg-pastel-purple-muted'
                   }`}>
                     {project.category}
                   </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 leading-none">
                  {project.title}
                </h3>
                <p className="text-sm font-medium opacity-60 leading-relaxed mb-12">{project.problem}</p>
                <Link to={`/portfolio/${project.id}`} className="btn-secondary group flex items-center justify-between w-full">
                  Deep Dive Analysis <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-2 divide-x divide-studio-line bg-pastel-amber/5">
                {project.stats.slice(0, 2).map((stat, i) => (
                  <div key={i} className="p-8">
                    <p className="text-[9px] font-mono uppercase tracking-widest opacity-50 mb-2 font-bold">{stat.label}</p>
                    <p className="text-2xl font-display font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        ))}
      </div>
    </PageTransition>
  );
}