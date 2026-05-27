'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Experience as ExperienceType } from '@/lib/db/db';

interface ExperienceProps {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const [activeTab, setActiveTab] = useState(0);

  // If no experiences exist yet, don't break
  if (!experiences || experiences.length === 0) return null;

  const currentExp = experiences[activeTab];

  return (
    <section id="experience" className="py-24 relative px-6 max-w-5xl mx-auto">
      {/* Glow spotlight */}
      <div className="absolute bottom-0 right-0 w-80 h-80 glow-spotlight-purple opacity-20 z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-2 mb-12 text-center md:text-left">
        <span className="text-xs font-mono uppercase tracking-widest text-neon-blue font-semibold">
          // 02. Professional Path
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
          Where I've Worked
        </h2>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start min-h-[350px]">
        {/* Company Selection Tabs */}
        <div className="md:col-span-4 flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l border-white/10 pb-2 md:pb-0 scrollbar-none">
          {experiences.map((exp, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`relative px-6 py-3.5 text-left text-sm font-medium tracking-wide whitespace-nowrap md:whitespace-normal transition-colors duration-300 w-full flex items-center gap-3 ${
                  isActive ? 'text-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCompanyGlow"
                    className="absolute inset-0 md:border-l-2 border-neon-blue bg-neon-blue/5 md:rounded-r-lg"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Briefcase className={`w-4 h-4 ${isActive ? 'text-neon-blue' : 'text-gray-500'}`} />
                <span className="font-mono">{exp.company}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Experience Details */}
        <div className="md:col-span-8 px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex flex-col gap-4"
            >
              {/* Title & Company */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                  {currentExp.role}{' '}
                  <span className="text-neon-blue font-medium">@ {currentExp.company}</span>
                </h3>

                {/* Subinfo row */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-gray-400 mt-2">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-neon-cyan" />
                    {currentExp.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neon-purple" />
                    {currentExp.location}
                  </span>
                </div>
              </div>

              {/* Responsibilities list */}
              <ul className="flex flex-col gap-3.5 mt-4">
                {currentExp.bulletPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed font-light"
                  >
                    <ChevronRight className="w-4 h-4 text-neon-cyan shrink-0 mt-1" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
