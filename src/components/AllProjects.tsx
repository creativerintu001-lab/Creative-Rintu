import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES } from '../data';

export default function AllProjects() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredItems = selectedCategory === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 md:px-8 bg-bg-main text-text-main">
      <div className="max-w-[1400px] mx-auto">
        {/* Navigation back button */}
        <button 
          onClick={() => navigate('/')}
          className="mb-12 flex items-center gap-3 text-text-muted hover:text-white transition-colors group"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
            <ArrowLeft size={18} />
          </div>
          <span className="uppercase tracking-widest text-sm font-bold">Back to Home</span>
        </button>

        {/* Title/Header Area */}
        <div className="mb-16 border-b border-white/5 pb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-8xl font-bold tracking-tight mb-6"
          >
            All <span className="text-white/40 italic font-light font-serif">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-text-muted max-w-xl text-lg font-light leading-relaxed"
          >
            An exhaustive compilation of custom brand systems, layout architectures, physical packaging, and premium interfaces crafted to elevate global identities.
          </motion.p>
        </div>

        {/* Categories Tab Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-2 md:gap-3 mb-16 overflow-x-auto pb-4 scrollbar-none"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-6 py-3 rounded-full text-sm font-medium transition-all uppercase tracking-widest duration-300 pointer-events-auto shrink-0 ${
                  isActive 
                    ? 'text-bg-main font-bold' 
                    : 'text-text-muted border border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-primary rounded-full z-[-1]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Grid of Projects */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer flex flex-col h-full bg-bg-secondary/40 rounded-[2rem] p-4 border border-white/5 hover:border-white/10 transition-all duration-300"
                onClick={() => navigate(`/project/${item.id}`)}
              >
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[1798/1080] bg-bg-secondary mb-6 border border-white/5">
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
                
                <div className="flex justify-between items-start px-2 mt-auto">
                  <div className="pr-4">
                    <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-1">{item.title}</h3>
                    <span className="px-3 py-1 rounded-full border border-white/10 text-text-muted text-[10px] tracking-widest uppercase inline-block">
                      {item.category}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-bg-main transition-colors duration-300 text-white shrink-0">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state if no items are matching */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-bg-secondary/20 rounded-3xl border border-white/5">
            <p className="text-text-muted text-lg">No projects found in this category.</p>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-32 text-center border-t border-white/5 pt-16">
          <h2 className="text-3xl font-display font-bold mb-8">Have a vision for your brand?</h2>
          <button 
             onClick={() => {
               navigate('/');
               setTimeout(() => {
                 document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
               }, 100);
             }}
             className="px-10 py-5 rounded-full bg-primary text-bg-main font-bold hover:bg-white transition-all uppercase tracking-widest text-sm inline-flex items-center gap-3 animate-pulse"
          >
            Work with me
          </button>
        </div>
      </div>
    </div>
  );
}
