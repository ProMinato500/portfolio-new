import React from 'react';
import { getProjects, getExperiences, getCertifications, getSkills, getPersonalDetails, getAwards } from '@/lib/db/db';
import ResumeActions from '@/components/ResumeActions';

export const revalidate = 0; // Fresh copy always loaded

export default async function ResumePage() {
  const [projects, experiences, certifications, skills, personalDetails, awards] = await Promise.all([
    getProjects(),
    getExperiences(),
    getCertifications(),
    getSkills(),
    getPersonalDetails(),
    getAwards()
  ]);

  // Group skills by category
  const skillsGrouped: Record<string, string[]> = {};
  skills.forEach(s => {
    if (!skillsGrouped[s.category]) {
      skillsGrouped[s.category] = [];
    }
    skillsGrouped[s.category].push(s.name);
  });

  const categoryNames: Record<string, string> = {
    languages: 'Languages',
    frameworks: 'Frameworks & Libraries',
    cloudDevOps: 'Cloud & DevOps',
    core: 'Core Competencies'
  };

  const initials = personalDetails.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="min-h-screen bg-[#020205] text-gray-300 py-24 px-4 sm:px-6 relative overflow-y-auto">
      {/* Dynamic Action Controls (Hidden during print) */}
      <ResumeActions />

      {/* LaTeX styled print wrapper */}
      <div className="resume-sheet bg-white text-black max-w-4xl mx-auto p-8 sm:p-12 shadow-2xl rounded-sm font-serif min-h-[29.7cm] flex flex-col gap-6 text-[13px] leading-relaxed">
        
        {/* HEADING */}
        <div className="text-center flex flex-col gap-1 border-b border-black pb-4">
          <h1 className="text-3xl font-bold tracking-wide uppercase font-sans">
            {personalDetails.name}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-gray-700 font-mono">
            <span>{personalDetails.phone}</span>
            <span>•</span>
            <a href={`mailto:${personalDetails.email}`} className="hover:underline">
              {personalDetails.email}
            </a>
            <span>•</span>
            <a 
              href={personalDetails.linkedinUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:underline"
            >
              {personalDetails.linkedinUrl.replace('https://', '')}
            </a>
          </div>
        </div>

        {/* SUMMARY */}
        <div>
          <h2 className="text-md font-bold uppercase tracking-wider border-b border-black/20 pb-0.5 mb-2 font-sans">
            Professional Summary
          </h2>
          <p className="text-justify text-gray-800 font-light">
            {personalDetails.aboutParagraphs.join(' ')}
          </p>
        </div>

        {/* EXPERIENCE */}
        <div>
          <h2 className="text-md font-bold uppercase tracking-wider border-b border-black/20 pb-0.5 mb-3 font-sans">
            Experience
          </h2>
          <div className="flex flex-col gap-4">
            {experiences
              .sort((a, b) => a.order - b.order)
              .map((exp) => (
                <div key={exp.id} className="flex flex-col">
                  <div className="flex justify-between items-baseline font-sans">
                    <strong className="text-sm font-bold text-black">{exp.company}</strong>
                    <span className="text-xs text-gray-600 font-medium">{exp.location}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-xs text-gray-700 italic mt-0.5">
                    <span>{exp.role}</span>
                    <span>{exp.duration}</span>
                  </div>
                  <ul className="list-disc pl-5 mt-2 flex flex-col gap-1 text-gray-800 font-light text-justify">
                    {exp.bulletPoints.map((bp, i) => (
                      <li key={i}>{bp}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div>
          <h2 className="text-md font-bold uppercase tracking-wider border-b border-black/20 pb-0.5 mb-3 font-sans">
            Featured Projects
          </h2>
          <div className="flex flex-col gap-4">
            {projects
              .sort((a, b) => a.order - b.order)
              .map((proj) => (
                <div key={proj.id} className="flex flex-col">
                  <div className="flex justify-between items-baseline font-sans">
                    <strong className="text-sm font-bold text-black">
                      {proj.title} <span className="font-normal text-xs text-gray-500 font-mono">({proj.company})</span>
                    </strong>
                    <span className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">
                      {proj.tags.join(', ')}
                    </span>
                  </div>
                  <p className="text-gray-800 mt-1 font-light text-justify">
                    {proj.description}
                  </p>
                  {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                    <ul className="list-disc pl-5 mt-1.5 flex flex-col gap-1 text-gray-800 font-light text-justify">
                      {proj.bulletPoints.map((bp, i) => (
                        <li key={i}>{bp}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* TECHNICAL SKILLS */}
        <div>
          <h2 className="text-md font-bold uppercase tracking-wider border-b border-black/20 pb-0.5 mb-2 font-sans">
            Technical Skills
          </h2>
          <div className="flex flex-col gap-1.5 text-gray-800">
            {Object.entries(skillsGrouped).map(([cat, list]) => (
              <div key={cat} className="text-justify font-light">
                <strong className="font-bold text-black font-sans text-xs uppercase tracking-wide mr-1.5">
                  {categoryNames[cat] || cat}:
                </strong>
                {list.join(', ')}
              </div>
            ))}
          </div>
        </div>

        {/* CERTIFICATIONS */}
        <div>
          <h2 className="text-md font-bold uppercase tracking-wider border-b border-black/20 pb-0.5 mb-2 font-sans">
            Certifications
          </h2>
          <ul className="list-disc pl-5 flex flex-col gap-1 text-gray-800 font-light">
            {certifications
              .sort((a, b) => a.order - b.order)
              .map((cert) => (
                <li key={cert.id}>
                  <strong className="text-black">{cert.name}</strong> – {cert.issuer} ({cert.year})
                </li>
              ))}
          </ul>
        </div>

        {/* HONORS & AWARDS */}
        {awards && awards.length > 0 && (
          <div>
            <h2 className="text-md font-bold uppercase tracking-wider border-b border-black/20 pb-0.5 mb-2 font-sans">
              Honors & Awards
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-1 text-gray-800 font-light">
              {awards
                .sort((a, b) => a.order - b.order)
                .map((award) => (
                  <li key={award.id}>
                    <strong className="text-black">{award.title}</strong> – {award.issuer}: {award.description}
                  </li>
                ))}
            </ul>
          </div>
        )}

      </div>

      {/* Print styles override */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body {
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .resume-sheet {
            box-shadow: none !important;
            border: none !important;
            max-w-none !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border-radius: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}} />
    </div>
  );
}
