import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y1 = useTransform(smoothProgress, [0, 1], [0, 200]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, -150]);
  const opacity = useTransform(smoothProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center px-4 md:px-8 pt-24 pb-12 overflow-hidden bg-bg-main">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-primary/10 rounded-full blur-[120px] opacity-60 pointer-events-none" style={{ willChange: 'transform' }} />

      <motion.div style={{ opacity, scale }} className="w-full max-w-[1400px] mx-auto relative z-10 flex flex-col items-center text-center mt-12 will-change-transform">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-white text-xs font-medium tracking-widest uppercase">Available for freelance</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.95] tracking-tighter mb-8 max-w-5xl"
        >
          Elevating brands through <span className="text-primary italic font-light font-serif">premium</span> design
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-text-muted mb-12 max-w-2xl font-light leading-relaxed"
        >
          A multi-disciplinary graphic designer focused on crafting compelling visual identities and digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-bg-main font-bold hover:scale-105 transition-transform flex items-center justify-center gap-3 group text-sm uppercase tracking-widest">
            View Projects
          </a>
          <a href="#about" className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-3 text-sm uppercase tracking-widest">
            About Me
          </a>
          <a href="https://wa.me/message/W5HVMGLB2XFVD1" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-bg-main font-bold hover:scale-105 transition-transform flex items-center justify-center gap-3 group text-sm uppercase tracking-widest">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
            WhatsApp
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Elements for Parallax */}
      <motion.div style={{ y: y1 }} className="absolute top-[20%] left-[5%] w-48 h-64 md:w-64 md:h-80 rounded-2xl overflow-hidden hidden lg:block opacity-60 hover:opacity-100 transition-opacity duration-500 rotate-[-12deg] shadow-2xl">
        <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Floating Work 1" />
      </motion.div>

      <motion.div style={{ y: y2 }} className="absolute bottom-[10%] right-[8%] w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden hidden lg:block opacity-50 hover:opacity-100 transition-opacity duration-500 rotate-[15deg] shadow-2xl">
        <img src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover scale-150" alt="Floating Work 2" />
      </motion.div>
    </section>
  );
}
