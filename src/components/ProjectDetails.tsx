import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const project = PORTFOLIO_ITEMS.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 font-display">Project Not Found</h1>
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-bg-main transition-colors uppercase tracking-widest text-sm font-bold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      className="min-h-screen bg-bg-main pt-32 pb-24 px-4 md:px-8"
    >
      <div className="max-w-[1200px] mx-auto">
        <button 
          onClick={() => navigate('/')}
          className="mb-12 flex items-center gap-3 text-text-muted hover:text-white transition-colors group"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
            <ArrowLeft size={18} />
          </div>
          <span className="uppercase tracking-widest text-sm font-bold">Back to Portfolio</span>
        </button>

        <div className="mb-16">
          <span className="px-4 py-1.5 rounded-full border border-primary/20 text-primary text-sm font-medium tracking-wide uppercase inline-block mb-6 bg-primary/5">
            {project.category}
          </span>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            <div className="md:col-span-2">
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-12 tracking-tight">{project.title}</h1>
              
              <h3 className="text-3xl font-display font-bold mb-6">Project Overview</h3>
              <p className="text-text-muted text-lg leading-relaxed font-light">
                {project.description || 'Detailed project overview coming soon. This project was focused on creating a modern, enduring visual language.'}
              </p>
            </div>
            
            <div className="space-y-8 bg-bg-secondary p-8 rounded-3xl border border-white/5 h-fit">
              {project.client && (
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-widest mb-2 font-medium">Client</p>
                  <p className="font-semibold text-xl">{project.client}</p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-widest mb-2 font-medium">Year</p>
                  <p className="font-semibold text-xl">{project.year}</p>
                </div>
              )}
              <div>
                <p className="text-text-muted text-sm uppercase tracking-widest mb-2 font-medium">Services</p>
                <p className="font-semibold text-xl">{project.category}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8 md:space-y-12">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full rounded-[2rem] border border-white/5"
            loading="lazy"
          />
          {project.fullImages?.filter(img => img !== project.image).map((img, idx) => (
            <img 
              key={idx}
              src={img} 
              alt={`${project.title} detailed view ${idx + 1}`} 
              className="w-full rounded-[2rem] border border-white/5"
              loading="lazy"
            />
          ))}
        </div>
        
        <div className="mt-32 text-center border-t border-white/5 pt-16">
          <h2 className="text-3xl font-display font-bold mb-8">Ready to start your project?</h2>
          <button 
             onClick={() => {
               navigate('/');
               setTimeout(() => {
                 document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
               }, 100);
             }}
             className="px-10 py-5 rounded-full bg-primary text-bg-main font-bold hover:bg-white transition-all uppercase tracking-widest text-sm inline-flex items-center gap-3"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </motion.div>
  );
}
