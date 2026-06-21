import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InlineWidget } from 'react-calendly';

export default function CalendarPage() {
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
              Consultation <span className="font-serif text-primary italic font-normal">Scheduler</span>
            </h1>
            <p className="text-text-muted max-w-lg leading-relaxed">
              Select a date and time to book an introductory call. We'll discuss your specific needs, timeline, and how we can elevate your visual identity.
            </p>
          </motion.div>
        </div>

        {/* Calendly Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full bg-white/[0.03] border border-white/10 rounded-3xl p-2 md:p-6 min-h-[700px] flex items-center justify-center overflow-hidden"
        >
          <div className="w-full h-full min-h-[650px] relative">
            <InlineWidget 
              url="https://calendly.com/creativerintu001"
              styles={{
                height: '100%',
                width: '100%',
                minHeight: '650px'
              }}
              pageSettings={{
                backgroundColor: '000000',
                hideEventTypeDetails: false,
                hideLandingPageDetails: false,
                primaryColor: 'd4ff00',
                textColor: 'ffffff'
              }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
