'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Terminal, ChevronRight, X, Sparkles } from 'lucide-react';
import { Project as ProjectType } from '@/lib/db/db';

interface ProjectsProps {
  projects: ProjectType[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);
  const [filter, setFilter] = useState('All');

  if (!projects || projects.length === 0) return null;

  // Extract categories dynamically
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  // Filter projects
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] glow-spotlight-blue opacity-15 z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono uppercase tracking-widest text-neon-blue font-semibold">
            // 03. Portfolio Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Featured Projects & AI Systems
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-2">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all duration-300 ${
                  isActive
                    ? 'border-neon-blue bg-neon-blue/10 text-neon-blue shadow-[0_0_10px_rgba(0,163,255,0.15)]'
                    : 'border-white/5 bg-white/2 text-gray-400 hover:text-white hover:border-white/15'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative z-10">
        {/* Left edge fade */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#020205] to-transparent z-20 pointer-events-none" />
        {/* Right edge fade */}
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#020205] to-transparent z-20 pointer-events-none" />

        <div
          className="flex gap-6 overflow-x-auto px-6 pt-4 pb-4 scroll-smooth projects-scroll"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Left spacer to align first card with max-w-6xl content */}
          <div className="shrink-0 w-[max(0px,calc((100vw-72rem)/2))]" />

          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[300px] w-[340px] shrink-0 cursor-pointer group relative overflow-hidden"
                whileHover={{ y: -6 }}
              >
                {/* Card top border glow effect */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-blue/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                <div className="flex flex-col gap-4">
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest text-neon-cyan uppercase">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-neon-blue transition-colors duration-300 flex items-center gap-1.5">
                      {project.title}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400 mt-1 block">
                      {project.company}
                    </span>
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-gray-400 font-light leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tags & Action Row */}
                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] font-mono text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] font-mono text-gray-500">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-neon-blue hover:text-neon-cyan transition-colors">
                    View Achievements <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Right spacer */}
          <div className="shrink-0 w-[max(0px,calc((100vw-72rem)/2))]" />
        </div>
      </div>

      {/* Expanded Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="glass-card max-w-2xl w-full rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,163,255,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Banner */}
              <div className="relative p-6 border-b border-white/10 bg-gradient-to-r from-neon-blue/10 to-neon-purple/5">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono tracking-widest text-neon-cyan uppercase">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white tracking-wide flex items-center gap-2">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs font-mono text-gray-400">
                    Company: {selectedProject.company}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[60vh] flex flex-col gap-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neon-blue mb-2">
                    Overview
                  </h4>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neon-blue mb-3">
                    Key Deliverables & Results
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {selectedProject.bulletPoints.map((bp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        <Sparkles className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neon-blue mb-2.5">
                    Technologies Utilized
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
