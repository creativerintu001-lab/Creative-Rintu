import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'About', href: '/#about' },
    { name: 'Portfolio', href: '/#portfolio' },
    { name: 'Services', href: '/#services' },
    { name: 'Calendar', href: '/calendar' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${scrolled ? 'bg-bg-main border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        <a href="/" className="font-display font-bold text-2xl tracking-tight text-white flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="CreativeRintu Logo" 
            className="w-10 h-10 object-contain rounded-md"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <svg viewBox="0 0 100 100" className="w-10 h-10 fill-primary shrink-0 hidden">
            <path d="M10 100 L10 0 L90 0 L90 80 L48 80 L40 56 L66 56 L66 24 L34 24 L34 88 Z" />
          </svg>
          CreativeRintu
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-text-muted hover:text-white transition-colors uppercase tracking-widest">
                {link.name}
              </a>
            ))}
          </div>
          <a href="/#contact" className="px-6 py-3 rounded-full bg-white text-bg-main font-bold text-sm hover:scale-105 transition-transform uppercase tracking-widest">
            Let's Talk
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white w-10 h-10 flex flex-col justify-center items-center gap-1.5 z-50" onClick={() => setIsOpen(!isOpen)}>
          <span className={`w-6 h-[2px] bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-[2px] bg-white transition-all ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-[2px] bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
        animate={{ 
          opacity: isOpen ? 1 : 0, 
          clipPath: isOpen ? 'circle(150% at 100% 0)' : 'circle(0% at 100% 0)' 
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 bg-bg-main z-40 flex flex-col justify-center items-center gap-8 md:hidden"
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        {links.map((link, i) => (
          <motion.a 
            key={link.name} 
            href={link.href} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
            transition={{ delay: 0.1 + (i * 0.1) }}
            onClick={() => setIsOpen(false)}
            className="text-4xl font-display font-bold text-white hover:text-primary transition-colors"
          >
            {link.name}
          </motion.a>
        ))}
        <motion.a 
          href="/#contact" 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
          transition={{ delay: 0.5 }}
          onClick={() => setIsOpen(false)}
          className="mt-8 px-8 py-4 rounded-full bg-primary text-bg-main font-bold text-xl hover:bg-primary-hover transition-colors"
        >
          Let's Talk
        </motion.a>
      </motion.div>
    </nav>
  );
}
