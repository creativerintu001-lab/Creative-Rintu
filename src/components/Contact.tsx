import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-4 md:px-8 relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-8"
            >
              Let's create <br/>
              <span className="text-primary italic font-light">brilliance</span> together.
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-text-muted text-lg lg:text-xl font-light mb-12 max-w-md"
            >
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <a href="mailto:creativerintu001@gmail.com" className="flex items-center gap-4 text-xl hover:text-primary transition-colors group w-fit">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary">
                  <Mail size={20} />
                </div>
                creativerintu001@gmail.com
              </a>
              <a href="https://wa.me/message/W5HVMGLB2XFVD1" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-xl hover:text-primary transition-colors group w-fit">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
                </div>
                WhatsApp Message
              </a>
              <Link to="/calendar" className="flex items-center gap-4 text-xl hover:text-primary transition-colors group w-fit">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary text-primary">
                  <Calendar size={20} />
                </div>
                <span>Book on Google Calendar</span>
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bg-secondary p-8 md:p-12 rounded-3xl border border-white/5"
          >
            <form action="https://formsubmit.co/creativerintu001@gmail.com" method="POST" className="flex flex-col gap-6">
              {/* Optional: Add hidden fields here if needed in future (e.g., _captcha, _next) */}
              <input type="hidden" name="_subject" value="New Portfolio Inquiry!" />
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">Name</label>
                  <input 
                    required
                    name="name"
                    type="text" 
                    className="w-full bg-bg-main border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">Email</label>
                  <input 
                    required
                    name="email"
                    type="email" 
                    className="w-full bg-bg-main border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="hello@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">Service Needed</label>
                <select name="service" className="w-full bg-bg-main border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-colors appearance-none" required defaultValue="">
                  <option value="" disabled hidden>Select a service</option>
                  <option>Brand Identity</option>
                  <option>Logo Design</option>
                  <option>Packaging Design</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">Project Details</label>
                <textarea 
                  required
                  name="message"
                  rows={4}
                  className="w-full bg-bg-main border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-primary text-bg-main font-bold text-lg py-5 rounded-xl hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 mt-4 group"
              >
                Send Inquiry
                <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
