import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Quote } from 'lucide-react';
import { useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-32 px-4 md:px-8 bg-bg-secondary relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">
            Client <span className="text-white/40 italic font-light">Voices</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[300px]">
             {TESTIMONIALS.map((testimonial, index) => (
               <motion.div
                 key={testimonial.id}
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ 
                   opacity: activeIndex === index ? 1 : 0, 
                   x: activeIndex === index ? 0 : 50,
                   pointerEvents: activeIndex === index ? 'auto' : 'none'
                 }}
                 transition={{ duration: 0.6, ease: "easeOut" }}
                 className="absolute inset-0 flex flex-col items-center text-center"
               >
                 <Quote className="text-primary/40 w-16 h-16 mb-8" />
                 <p className="text-2xl md:text-4xl font-display font-medium leading-relaxed mb-10">
                   "{testimonial.content}"
                 </p>
                 <div>
                   <div className="font-bold text-xl">{testimonial.name}</div>
                   <div className="text-primary text-sm tracking-widest uppercase mt-2">
                     {testimonial.role}, {testimonial.company}
                   </div>
                 </div>
               </motion.div>
             ))}
          </div>

          <div className="flex justify-center gap-4 mt-16">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? 'w-12 bg-primary' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
