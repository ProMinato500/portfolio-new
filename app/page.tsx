import React from 'react';
import Header from '@/components/Header';
import Background3D from '@/components/3d/Background3D';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';
import SidebarAgent from '@/components/SidebarAgent';
import { getProjects, getExperiences, getCertifications, getSkills, getHeroRoles, getPersonalDetails, getAwards } from '@/lib/db/db';
import { Terminal } from 'lucide-react';

export const revalidate = 60; // Revalidate cache every 60 seconds

export default async function Home() {
  // Fetch all portfolio parameters directly in server component
  const [projects, experiences, certifications, skills, heroRoles, personalDetails, awards] = await Promise.all([
    getProjects(),
    getExperiences(),
    getCertifications(),
    getSkills(),
    getHeroRoles(),
    getPersonalDetails(),
    getAwards()
  ]);

  // Extract roles string list
  const roles = heroRoles.map(r => r.name);

  // Initials for the logo (e.g. PN for Pradipta Nandi)
  const initials = personalDetails.name.split(' ').map(n => n[0]).join('');

  return (
    <>
      {/* 3D Canvas Background Constellation */}
      <Background3D />

      {/* Navigation Header */}
      <Header personalDetails={personalDetails} />

      {/* Main Sections */}
      <main className="relative z-10 flex flex-col w-full">
        {/* Hero Landing */}
        <Hero roles={roles} personalDetails={personalDetails} />

        {/* Professional Summary & Skills Dashboard */}
        <About skills={skills} personalDetails={personalDetails} />

        {/* Experience TIMELINE/TABS */}
        <Experience experiences={experiences} />

        {/* Featured Projects Grid & Modal Achievements */}
        <Projects projects={projects} />

        {/* Certifications & Honors Awards */}
        <Certifications certifications={certifications} awards={awards} />

        {/* Contact Form & Connect Information */}
        <Contact personalDetails={personalDetails} />
      </main>

      {/* AI Agent Chatbot Sidebar */}
      <SidebarAgent />

      {/* Sleek Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-6 bg-[#020205]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-gradient-to-r from-neon-blue to-neon-cyan flex items-center justify-center font-bold text-black text-xs select-none">
              {initials}
            </span>
            <span className="font-mono text-sm text-gray-400">
              © {new Date().getFullYear()} {personalDetails.name}. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 text-xs font-mono text-gray-500">
            <Terminal className="w-3.5 h-3.5 text-neon-blue" />
            <span>Built with Next.js, ThreeJS, Framer Motion & NeonDB</span>
          </div>
        </div>
      </footer>
    </>
  );
}
