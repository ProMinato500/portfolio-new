'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PersonalDetails } from '@/lib/db/schema';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  personalDetails: PersonalDetails;
}

export default function Header({ personalDetails }: HeaderProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection to highlight active nav link and add border
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      let currentSection = 'hero';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is within the top half of the screen
          if (rect.top <= 150) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-4 glass-nav bg-opacity-70 border-b border-white/5'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          {/* Animated logo icon */}
          <span className="relative w-9 h-9 shrink-0">
            {/* Rotating glow ring */}
            <span className="absolute -inset-[3px] rounded-xl bg-[conic-gradient(from_var(--logo-angle),#00a3ff,#00ffd1,#8a2be2,#00a3ff)] opacity-60 blur-[3px] group-hover:opacity-100 transition-opacity duration-500 animate-[spin_4s_linear_infinite]" style={{ '--logo-angle': '0deg' } as React.CSSProperties} />
            {/* Inner background */}
            <span className="absolute inset-[1px] rounded-[10px] bg-[#080812]" />
            {/* Initials */}
            <span className="relative w-full h-full rounded-[10px] bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan text-sm select-none">
              {personalDetails.name.split(' ').map(n => n[0]).join('')}
            </span>
          </span>
          <span className="font-semibold text-lg tracking-tight text-white group-hover:text-white transition-colors duration-300">
            {personalDetails.name.split(' ')[0]}<span className="bg-gradient-to-r from-neon-blue to-neon-cyan bg-clip-text text-transparent font-black">.</span><span className="text-neon-cyan">{personalDetails.name.split(' ').slice(1).join('')}</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 text-gray-400 hover:text-white"
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-white/5 rounded-full border-t border-b border-white/10 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 hover:bg-neon-blue/20 text-xs font-semibold text-neon-blue shadow-[0_0_10px_rgba(0,163,255,0.1)] hover:shadow-[0_0_15px_rgba(0,163,255,0.25)] hover:border-neon-blue/60 transition-all duration-300"
        >
          Let's Connect <ArrowUpRight className="w-3.5 h-3.5" />
        </a>

        {/* Mobile menu trigger */}
        <button
          className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-b border-white/5 bg-[#020205]/95 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-sm font-semibold text-white shadow-[0_0_15px_rgba(0,163,255,0.2)]"
              >
                Let's Connect <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
