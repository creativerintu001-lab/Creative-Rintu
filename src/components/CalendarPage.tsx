import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PopupButton } from 'react-calendly';

export default function CalendarPage() {
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // Ensuring document is only accessed in the browser
    setRootElement(document.getElementById('root'));
  }, []);

  return (
    <div className="pt-32 pb-24 min-h-screen px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <Link to="/" className="w-fit flex items-center gap-2 text-sm text-text-muted hover:text-white transition-colors group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              BACK TO HOME
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight">
              Consultation <span className="font-serif text-primary italic font-normal">Booking</span>
            </h1>
            <p className="text-text-muted max-w-lg leading-relaxed">
              Book an introductory call with us to discuss your specific needs, timeline, and how we can elevate your visual identity.
            </p>
          </motion.div>
        </div>

        {/* Calendly Button integration */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-24 flex flex-col items-center text-center justify-center relative overflow-hidden"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
            <Calendar size={36} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Find a time that works for you</h2>
          <p className="text-text-muted max-w-md mx-auto mb-10">
            We use Calendly to safely and securely schedule appointments. Click the button below to view our availability and book your slot.
          </p>

          {rootElement && (
            <div className="relative group inline-block">
              <div className="absolute inset-0 bg-primary opacity-50 blur-xl group-hover:opacity-70 transition-opacity rounded-full"></div>
              <PopupButton 
                url="https://calendly.com/creativerintu001"
                rootElement={rootElement}
                text="Book Appointment via Calendly"
                className="relative px-8 py-4 bg-primary text-black font-bold uppercase tracking-wider rounded-xl hover:bg-primary-hover transition-colors whitespace-nowrap shadow-xl"
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
