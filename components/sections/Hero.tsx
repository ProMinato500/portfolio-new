'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Terminal, Sparkles, FileText } from 'lucide-react';

import { PersonalDetails } from '@/lib/db/schema';
import { RESUME_DOWNLOAD_URL } from '@/lib/resume';

interface HeroProps {
  roles: string[];
  personalDetails: PersonalDetails;
}

export default function Hero({ roles, personalDetails }: HeroProps) {
  const ROLES = roles.length > 0 ? roles : [
    "Technical Consultant",
    "Full-Stack Developer",
    "AI Agent Engineer"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 30 : 75;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
          return;
        }
      }
      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden"
    >
      {/* Cyber Grid Texture Overlay */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-30 z-0" />

      {/* Hero Content Container */}
      <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Glow badge — premium animated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-8 overflow-hidden group cursor-default"
        >
          {/* Animated border gradient */}
          <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#00a3ff,#00ffd1,#8a2be2,#00a3ff)] p-[1px] animate-[spin_6s_linear_infinite]">
            <span className="block w-full h-full rounded-full bg-[#080812]" />
          </span>
          {/* Shimmer sweep */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] pointer-events-none" />
          {/* Content */}
          <span className="relative flex items-center gap-2.5">
            {/* Pulsing status dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan shadow-[0_0_6px_rgba(0,255,209,0.8)]" />
            </span>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-blue bg-clip-text text-transparent">
              {personalDetails.heroBadge}
            </span>
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
        >
          {personalDetails.heroHeading.includes('|') ? (
            <>
              {personalDetails.heroHeading.split('|')[0].trim()}
              <span className="block mt-2 bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple bg-clip-text text-transparent">
                {personalDetails.heroHeading.split('|')[1].trim()}
              </span>
            </>
          ) : (
            personalDetails.heroHeading
          )}
        </motion.h1>

        {/* Dynamic Typing Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-10 text-xl sm:text-2xl font-mono text-gray-300 flex items-center justify-center gap-1.5 mb-8"
        >
          <Terminal className="w-5 h-5 text-neon-blue" />
          <span>I'm a</span>
          <span className="text-neon-cyan font-semibold underline decoration-neon-blue/30 decoration-2 underline-offset-4">
            {currentText}
          </span>
          <span className="w-1.5 h-5 bg-neon-blue animate-pulse" />
        </motion.div>

        {/* Summary Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-gray-400 text-base sm:text-lg mb-10 leading-relaxed font-light"
        >
          {personalDetails.heroDescription}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan hover:from-neon-cyan hover:to-neon-blue text-sm font-semibold text-black shadow-[0_0_25px_rgba(0,163,255,0.3)] hover:shadow-[0_0_35px_rgba(0,255,209,0.5)] transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/10 hover:border-neon-blue/30 bg-white/5 hover:bg-white/10 text-sm font-semibold text-white transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Get In Touch
          </a>
          <a
            href={RESUME_DOWNLOAD_URL}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-dashed border-white/15 hover:border-neon-purple/50 bg-transparent text-xs font-mono text-gray-400 hover:text-white flex items-center justify-center gap-2 transition-all duration-300"
          >
            <FileText className="w-4 h-4 text-neon-purple" />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 select-none"
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-gray-600 flex justify-center pt-1"
        >
          <motion.div className="w-1 h-1.5 rounded-full bg-neon-blue" />
        </motion.div>
      </motion.div>
    </section>
  );
}
