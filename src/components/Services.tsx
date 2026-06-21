import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { ArrowUpRight } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-32 px-4 md:px-8 bg-bg-main">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.9]"
          >
            Studio <br/> <span className="text-white/40 italic font-light font-serif">Capabilities</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md text-text-muted text-lg font-light leading-relaxed"
          >
            Delivering comprehensive design solutions that help brands communicate their vision and dominate their markets.
          </motion.p>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {SERVICES.map((service, index) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border-b border-white/10 py-10 md:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:bg-white/[0.02] transition-colors -mx-4 px-4 sm:-mx-8 sm:px-8 rounded-3xl"
              >
                <div className="flex items-start md:items-center gap-6 md:gap-12 lg:w-5/12">
                  <span className="text-white/20 font-display text-2xl font-light group-hover:text-primary transition-colors">0{index + 1}</span>
                  <h3 className="font-display text-4xl md:text-5xl font-bold group-hover:px-4 transition-all duration-500 ease-out">{service.title}</h3>
                </div>
                
                <div className="lg:w-5/12">
                  <p className="text-text-muted font-light text-lg md:text-xl leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div className="lg:w-2/12 flex justify-start lg:justify-end">
                  <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white group-hover:text-bg-main transition-colors duration-500 text-white group-hover:scale-110">
                    <ArrowUpRight size={28} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
