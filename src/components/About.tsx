import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef } from 'react';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y = useTransform(smoothProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="py-32 px-4 md:px-8 relative bg-bg-main overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
            Design that <span className="text-white/40 italic font-light font-serif">converts</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-2 bg-bg-secondary rounded-[2rem] p-10 md:p-14 border border-white/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors duration-700" />
            
            <h3 className="font-display text-3xl font-bold mb-6">Hello, I'm CreativeRintu</h3>
            <p className="text-text-muted text-lg leading-relaxed font-light mb-8 max-w-xl">
              With over half a decade in the creative industry, I've partnered with ambitious startups and established enterprises to craft visual identities that aren't just beautiful, but strategically built to communicate core brand messages and drive engagement.
            </p>
            <p className="text-text-muted text-lg leading-relaxed font-light max-w-xl mb-8">
              I believe in a collaborative approach where aesthetics meet purpose. Whether it's a sleek minimalist logo or a comprehensive packaging system, every design decision is intentional.
            </p>
            
            <a href="https://wa.me/message/W5HVMGLB2XFVD1" target="_blank" rel="noreferrer" className="inline-flex px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors items-center justify-center gap-3 text-sm uppercase tracking-widest w-full sm:w-auto mt-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Picture Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-bg-secondary rounded-[2rem] border border-white/5 overflow-hidden relative group"
          >
            <img 
              src="/profile-pic.png" 
              alt="CreativeRintu" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 min-h-[300px]"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";
              }}
            />
          </motion.div>

          {/* Combined Stat Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-bg-secondary rounded-[2rem] p-8 border border-white/5 flex flex-col justify-center items-center text-center group overflow-hidden relative"
          >
             <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <div className="flex flex-col gap-8 w-full z-10">
                <div>
                  <div className="font-display text-5xl lg:text-6xl font-bold text-white mb-2">5+</div>
                  <div className="text-xs text-text-muted tracking-widest uppercase font-medium">Years Experience</div>
                </div>
                <div className="w-12 h-px bg-white/10 mx-auto" />
                <div>
                  <div className="font-display text-5xl lg:text-6xl font-bold text-white mb-2">200</div>
                  <div className="text-xs text-text-muted tracking-widest uppercase font-medium">Projects Delivered</div>
                </div>
             </div>
          </motion.div>

          {/* Image Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-2 bg-bg-secondary rounded-[2rem] border border-white/5 overflow-hidden h-[300px] relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200" 
              alt="Creative Workspace" 
              className="w-full h-full object-cover filter contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/40 mix-blend-overlay group-hover:bg-black/20 transition-colors duration-1000" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
