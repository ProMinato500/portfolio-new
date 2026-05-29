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
        {/* Hero Landing — transparent to show 3D background */}
        <Hero roles={roles} personalDetails={personalDetails} />

        {/* Content sections with opaque background so 3D doesn't bleed through */}
        <div className="relative bg-[#020205]">
          {/* Gradient fade from transparent hero into opaque sections */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-[#020205] -translate-y-full pointer-events-none z-10" />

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
        </div>
      </main>

      {/* AI Agent Chatbot Sidebar */}
      <SidebarAgent />
    </>
  );
}
