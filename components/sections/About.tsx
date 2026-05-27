'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code, Layers, Cloud } from 'lucide-react';
import { Skill, PersonalDetails } from '@/lib/db/schema';

interface AboutProps {
  skills: Skill[];
  personalDetails: PersonalDetails;
}

const CATEGORY_META: Record<string, { label: string; icon: React.ReactNode; glow: string }> = {
  languages: {
    label: "Languages",
    icon: <Code className="w-5 h-5 text-neon-blue" />,
    glow: "rgba(0, 163, 255, 0.15)",
  },
  frameworks: {
    label: "Frameworks & Libraries",
    icon: <Layers className="w-5 h-5 text-neon-cyan" />,
    glow: "rgba(0, 255, 209, 0.15)",
  },
  cloudDevOps: {
    label: "Cloud & DevOps",
    icon: <Cloud className="w-5 h-5 text-neon-purple" />,
    glow: "rgba(138, 43, 226, 0.15)",
  },
  core: {
    label: "Core Competencies",
    icon: <Cpu className="w-5 h-5 text-neon-blue" />,
    glow: "rgba(0, 163, 255, 0.15)",
  }
};

const DEFAULT_SKILLS: Skill[] = [
  { category: "languages", name: "Python", order: 1 },
  { category: "languages", name: "JavaScript", order: 2 },
  { category: "languages", name: "TypeScript", order: 3 },
  { category: "languages", name: "C", order: 4 },
  { category: "languages", name: "C++", order: 5 },
  { category: "languages", name: "SQL", order: 6 },
  
  { category: "frameworks", name: "React.js", order: 1 },
  { category: "frameworks", name: "Node.js", order: 2 },
  { category: "frameworks", name: "Express", order: 3 },
  { category: "frameworks", name: "Python FastAPI", order: 4 },
  { category: "frameworks", name: "Flask", order: 5 },
  { category: "frameworks", name: "LangGraph", order: 6 },
  { category: "frameworks", name: "Agno.AI", order: 7 },

  { category: "cloudDevOps", name: "Microsoft Azure", order: 1 },
  { category: "cloudDevOps", name: "Oracle Cloud (OCI)", order: 2 },
  { category: "cloudDevOps", name: "Prometheus", order: 3 },
  { category: "cloudDevOps", name: "Loki", order: 4 },
  { category: "cloudDevOps", name: "Grafana Alloy", order: 5 },
  { category: "cloudDevOps", name: "Tempo", order: 6 },

  { category: "core", name: "System Design", order: 1 },
  { category: "core", name: "Microservices", order: 2 },
  { category: "core", name: "Data Structures & Alg", order: 3 },
  { category: "core", name: "Generative AI", order: 4 },
  { category: "core", name: "DevOps", order: 5 },
  { category: "core", name: "Production Monitoring", order: 6 }
];

export default function About({ skills, personalDetails }: AboutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  } as const;

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  } as const;

  // Fallback to defaults if DB is empty
  const skillsToRender = skills.length > 0 ? skills : DEFAULT_SKILLS;

  // Group skills by category using meta keys
  const groupedSkills = Object.keys(CATEGORY_META).map(catKey => {
    const meta = CATEGORY_META[catKey];
    const items = skillsToRender
      .filter(s => s.category === catKey)
      .sort((a, b) => a.order - b.order)
      .map(s => s.name);
      
    return {
      category: meta.label,
      icon: meta.icon,
      items,
      glow: meta.glow
    };
  }).filter(group => group.items.length > 0);

  return (
    <section id="about" className="py-24 relative px-6 max-w-6xl mx-auto">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 glow-spotlight-blue opacity-20 -translate-y-1/2 z-0 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Summary */}
        <motion.div 
          className="lg:col-span-5 flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <span className="text-xs font-mono uppercase tracking-widest text-neon-blue font-semibold">
              // 01. About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-6">
              {personalDetails.aboutTitle}
            </h2>
          </motion.div>

          {personalDetails.aboutParagraphs.map((para, paraIdx) => (
            <motion.p key={paraIdx} variants={itemVariants} className="text-gray-400 leading-relaxed font-light">
              {para}
            </motion.p>
          ))}
        </motion.div>

        {/* Right Column: Skills Grid */}
        <motion.div 
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {groupedSkills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl relative overflow-hidden group flex flex-col gap-4"
              style={{
                boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`,
              }}
              whileHover={{ 
                y: -5,
                boxShadow: `0 8px 32px 0 ${skill.glow}`,
                borderColor: skill.glow.replace('0.15', '0.4')
              }}
            >
              {/* Card top row */}
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </span>
                <h3 className="font-semibold text-white tracking-wide text-md">
                  {skill.category}
                </h3>
              </div>

              {/* Grid items */}
              <div className="flex flex-wrap gap-2 mt-2">
                {skill.items.map((item, itemIdx) => (
                  <span
                    key={itemIdx}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-xs text-gray-300 font-mono tracking-wide hover:border-neon-blue/30 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
