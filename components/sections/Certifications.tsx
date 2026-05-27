'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, ShieldCheck } from 'lucide-react';
import { Certification as CertificationType, Award as AwardType } from '@/lib/db/db';

interface CertificationsProps {
  certifications: CertificationType[];
  awards: AwardType[];
}

export default function Certifications({ certifications, awards }: CertificationsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  } as const;

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  } as const;

  const sortedAwards = [...awards].sort((a, b) => a.order - b.order);

  return (
    <section id="certifications" className="py-24 relative px-6 max-w-6xl mx-auto">
      {/* Background spotlight */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 glow-spotlight-blue opacity-10 -translate-y-1/2 z-0 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Certifications */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-neon-blue font-semibold">
              // 04. Credentials
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              Professional Certifications
            </h2>
          </div>

          <motion.div 
            className="flex flex-col gap-4 mt-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-4 rounded-xl flex items-center gap-4 hover:border-neon-blue/20 transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 shrink-0 text-neon-cyan">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-white tracking-wide leading-snug">
                    {cert.name}
                  </h4>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    Issuer: {cert.issuer} • {cert.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Honors & Awards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-neon-purple font-semibold">
              // 05. Recognition
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              Honors & Awards
            </h2>
          </div>

          <motion.div 
            className="flex flex-col gap-4 mt-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {sortedAwards.map((honor, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-5 rounded-xl flex flex-col gap-2 relative overflow-hidden group hover:border-neon-purple/20 transition-all duration-300"
              >
                <div className="absolute top-5 right-5 text-neon-purple/20 group-hover:text-neon-purple/40 group-hover:scale-110 transition-all duration-300">
                  <Trophy className="w-6 h-6" />
                </div>
                
                <span className="text-[10px] font-mono tracking-widest text-neon-purple uppercase">
                  {honor.issuer}
                </span>
                
                <h4 className="font-bold text-white tracking-wide text-md">
                  {honor.title}
                </h4>
                
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  {honor.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
