import { motion } from 'motion/react';
import { PORTFOLIO_ITEMS } from '../data';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import ProjectModal from './ProjectModal';
import type { PortfolioItem } from '../types';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  return (
    <>
      <section id="portfolio" className="py-32 px-4 md:px-8 bg-bg-main relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-white/5 pb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-7xl font-bold tracking-tight"
            >
              Selected <br/> <span className="text-white/40 italic font-light font-serif">Works</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-text-muted max-w-sm text-lg font-light"
            >
              A curated showcase of premium brand identities, packaging, and digital experiences.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {PORTFOLIO_ITEMS.slice(0, 6).map((item, index) => {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className={`group cursor-pointer`}
                  onClick={() => setSelectedProject(item)}
                >
                  <div className="relative overflow-hidden rounded-[2rem] aspect-[1798/1080] bg-bg-secondary mb-8 border border-white/5">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
                  </div>
                  
                  <div className="flex justify-between items-start px-2">
                    <div>
                      <h3 className="font-display text-3xl font-bold mb-3">{item.title}</h3>
                      <div className="flex gap-3 items-center">
                        <span className="px-3 py-1 rounded-full border border-white/10 text-text-muted text-xs tracking-widest uppercase">{item.category}</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-bg-main transition-colors duration-300 text-white">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-40 text-center flex justify-center">
            <a href="#" className="px-10 py-5 rounded-full bg-bg-secondary border border-white/10 text-white font-bold hover:bg-white hover:text-bg-main transition-all uppercase tracking-widest text-sm flex items-center gap-3">
              View All Projects
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
