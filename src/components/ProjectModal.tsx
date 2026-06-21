import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import type { PortfolioItem } from '../types';
import { useEffect } from 'react';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: "100%", scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: "100%", scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 top-12 md:top-24 md:inset-x-24 bg-bg-main z-[101] rounded-t-3xl md:rounded-3xl border border-white/10 overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-bg-secondary w-full">
              <h2 className="font-display text-xl md:text-2xl font-bold">{project.title}</h2>
              <button 
                onClick={onClose}
                className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="overflow-y-auto w-full h-full p-6 md:p-12 hidden-scrollbar">
              <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                  <span className="px-4 py-1.5 rounded-full border border-primary/20 text-primary text-sm font-medium tracking-wide uppercase inline-block mb-6 bg-primary/5">
                    {project.category}
                  </span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                      <h3 className="text-3xl font-display font-bold mb-4">Project Overview</h3>
                      <p className="text-text-muted text-lg leading-relaxed font-light">
                        {project.description || 'Detailed project overview coming soon. This brand identity project was focused on creating a modern, enduring visual language.'}
                      </p>
                    </div>
                    
                    <div className="space-y-6 bg-bg-secondary p-8 rounded-2xl border border-white/5 h-fit">
                      {project.client && (
                        <div>
                          <p className="text-text-muted text-sm uppercase tracking-widest mb-1">Client</p>
                          <p className="font-semibold text-lg">{project.client}</p>
                        </div>
                      )}
                      {project.year && (
                        <div>
                          <p className="text-text-muted text-sm uppercase tracking-widest mb-1">Year</p>
                          <p className="font-semibold text-lg">{project.year}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-text-muted text-sm uppercase tracking-widest mb-1">Services</p>
                        <p className="font-semibold text-lg">{project.category}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 rounded-2xl overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full rounded-2xl border border-white/5"
                  />
                  {project.fullImages?.filter(img => img !== project.image).map((img, idx) => (
                    <img 
                      key={idx}
                      src={img} 
                      alt={`${project.title} detailed view ${idx + 1}`} 
                      className="w-full rounded-2xl border border-white/5"
                    />
                  ))}
                </div>
                
                <div className="mt-20 flex justify-center pb-12">
                  <button onClick={onClose} className="px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white hover:text-bg-main transition-colors flex items-center gap-3 text-sm uppercase tracking-widest">
                    Back to Portfolio
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
