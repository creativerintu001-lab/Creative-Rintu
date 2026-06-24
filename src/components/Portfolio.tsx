import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PortfolioCard from './PortfolioCard';
import { usePortfolioItems } from '../store/portfolioStore';

export default function Portfolio() {
  const navigate = useNavigate();
  const items = usePortfolioItems();

  return (
    <section id="portfolio" className="py-32 px-4 md:px-8 relative">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-white/5 pb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl font-bold tracking-tight"
          >
            Selected <br/> <span className="text-primary italic font-light font-serif">Works</span>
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
          {items.slice(0, 6).map((item, index) => {
            return (
              <PortfolioCard key={item.id} item={item} variant="home" />
            );
          })}
        </div>
        
        <div className="mt-40 text-center flex justify-center border-t border-white/5 pt-16">
          <button 
            type="button"
            onClick={() => navigate('/projects')}
            className="px-10 py-5 rounded-full bg-bg-secondary border border-white/10 text-white font-bold hover:bg-white hover:text-bg-main transition-all uppercase tracking-widest text-sm flex items-center gap-3 cursor-pointer"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
