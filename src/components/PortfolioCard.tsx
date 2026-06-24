import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PortfolioCard: React.FC<{ item: any; variant?: 'home' | 'all' }> = ({ item, variant = 'home' }) => {
  const navigate = useNavigate();
  const [coverImage, setCoverImage] = useState(() => {
    return localStorage.getItem(`portfolio_cover_${item.id}`) || item.image;
  });

  useEffect(() => {
    const fetchCover = () => {
      const stored = localStorage.getItem(`portfolio_cover_${item.id}`);
      if (stored) {
        setCoverImage(stored);
      }
    };
    
    // Listen for custom event and standard storage event
    window.addEventListener(`portfolio_cover_updated_${item.id}`, fetchCover);
    window.addEventListener('storage', (e) => {
      if (e.key === `portfolio_cover_${item.id}`) fetchCover();
    });
    
    return () => {
      window.removeEventListener(`portfolio_cover_updated_${item.id}`, fetchCover);
    };
  }, [item.id]);

  const handleClick = (e: React.MouseEvent) => {
    navigate(`/project/${item.id}`);
  };

  return (
    <motion.div
      layout={variant === 'all'}
      initial={variant === 'home' ? { opacity: 0, y: 50 } : { opacity: 0, scale: 0.95 }}
      whileInView={variant === 'home' ? { opacity: 1, y: 0 } : undefined}
      animate={variant === 'all' ? { opacity: 1, scale: 1 } : undefined}
      exit={variant === 'all' ? { opacity: 0, scale: 0.95 } : undefined}
      viewport={variant === 'home' ? { once: true, margin: "-100px" } : undefined}
      transition={variant === 'home' ? { duration: 0.7, delay: 0.1 } : { duration: 0.4 }}
      className={`group cursor-pointer flex flex-col ${variant === 'all' ? 'h-full bg-bg-secondary/40 rounded-[2rem] p-4 border border-white/5 hover:border-white/10 transition-all duration-300' : ''}`}
      onClick={handleClick}
    >
      <div 
        className={`relative overflow-hidden ${variant === 'all' ? 'rounded-[1.5rem]' : 'rounded-[2rem]'} aspect-[1798/1080] bg-bg-secondary mb-8 border border-white/5`}
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <img 
            src={coverImage} 
            alt={item.title} 
            className="w-full h-full object-cover transition-all duration-300"
            loading="lazy"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
      </div>
      
      <div className={`flex justify-between items-start px-2 ${variant === 'all' ? 'mt-auto' : ''}`}>
        <div className={variant === 'all' ? 'pr-4' : ''}>
          <h3 className={`font-display ${variant === 'all' ? 'text-2xl' : 'text-3xl'} font-bold mb-3 ${variant === 'all' ? 'group-hover:text-primary transition-colors duration-300 line-clamp-1 mb-2' : ''}`}>
            {item.title}
          </h3>
          <div className="flex gap-3 items-center">
            <span className={`px-3 py-1 rounded-full border border-white/10 text-text-muted ${variant === 'all' ? 'text-[10px] inline-block' : 'text-xs'} tracking-widest uppercase`}>
              {item.category}
            </span>
          </div>
        </div>
        <div className={`rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-bg-main transition-colors duration-300 text-white ${variant === 'all' ? 'w-10 h-10 shrink-0' : 'w-12 h-12'}`}>
          <ArrowUpRight size={variant === 'all' ? 16 : 20} />
        </div>
      </div>
    </motion.div>
  );
}

export default PortfolioCard;
