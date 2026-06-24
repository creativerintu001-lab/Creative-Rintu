import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_ITEMS } from '../data';

export default function Admin() {
  return (
    <div className="pt-32 pb-24 min-h-screen px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight mb-4">
            Project <span className="font-serif text-primary italic font-normal">Backend</span>
          </h1>
          <p className="text-text-muted max-w-lg leading-relaxed">
            Select a project to access the drag-and-drop upload zone. This area is hidden from public visitors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link to={`/project/${item.id}?admin=true`} className="group block">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border border-white/10 relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <span className="px-6 py-3 bg-primary text-black font-bold uppercase tracking-wider text-sm rounded-full">
                      Manage Images
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-text-muted">{item.category}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
