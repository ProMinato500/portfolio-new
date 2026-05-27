import { PersonalDetails, Experience, Project, Certification, Skill, Award } from '../db/schema';

// Helper to escape LaTeX special characters
function escapeLatex(str: string): string {
  if (!str) return '';
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

export function generateResumeLatex(
  details: PersonalDetails,
  experiences: Experience[],
  projects: Project[],
  certifications: Certification[],
  skills: Skill[],
  awards: Award[]
): string {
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
    frameworks: 'Frameworks \\& Libraries',
    cloudDevOps: 'Cloud \\& DevOps',
    core: 'Core Competencies'
  };

  const skillsSection = Object.entries(skillsGrouped)
    .map(([cat, list]) => {
      const name = categoryNames[cat] || cat;
      return `\\textbf{${escapeLatex(name)}}{: ${escapeLatex(list.join(', '))}}`;
    })
    .join(' \\\\ \n     ');

  const experienceItems = experiences
    .sort((a, b) => a.order - b.order)
    .map(exp => {
      const bullets = exp.bulletPoints
        .map(bp => `\\resumeItem{${escapeLatex(bp)}}`)
        .join('\n      ');
      return `\\resumeSubheading
      {${escapeLatex(exp.company)}}{${escapeLatex(exp.location)}}
      {${escapeLatex(exp.role)}}{${escapeLatex(exp.duration)}}
      \\resumeItemListStart
        ${bullets}
      \\resumeItemListEnd`;
    })
    .join('\n\n    ');

  const projectItems = projects
    .sort((a, b) => a.order - b.order)
    .map(proj => {
      const bullets = proj.bulletPoints
        .map(bp => `\\resumeItem{${escapeLatex(bp)}}`)
        .join('\n      ');
      const techString = proj.tags.join(', ');
      return `\\resumeProjectHeading
      {\\textbf{${escapeLatex(proj.title)}} $|$ \\emph{${escapeLatex(techString)}}}{}
      \\resumeItemListStart
        \\resumeItem{${escapeLatex(proj.description)}}
        ${bullets}
      \\resumeItemListEnd`;
    })
    .join('\n\n    ');

  const certItems = certifications
    .sort((a, b) => a.order - b.order)
    .map(cert => {
      return `\\resumeItem{\\textbf{${escapeLatex(cert.name)}} -- ${escapeLatex(cert.issuer)} (${escapeLatex(cert.year)})}`;
    })
    .join('\n      ');

  const awardItems = awards
    .sort((a, b) => a.order - b.order)
    .map(award => {
      return `\\resumeItem{\\textbf{${escapeLatex(award.title)}} -- ${escapeLatex(award.issuer)}: ${escapeLatex(award.description)}}`;
    })
    .join('\n      ');

  return `\\documentclass[letterpaper,11pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\input{glyphtounicode}

\\pagestyle{fancy}
\\fancyhf{} 
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

% Adjust margins
\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1.0in}
\\addtolength{\\topmargin}{-.5in}
\\addtolength{\\textheight}{1.0in}

\\urlstyle{same}

\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

% Sections formatting
\\titleformat{\\section}{
  \\vspace{-5pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-5pt}]

\\pdfgentounicode=1

% Custom commands
\\newcommand{\\resumeItem}[1]{
  \\item\\small{
    {#1 \\vspace{-2pt}}
  }
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-1pt}\\item
    \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & #2 \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \end{tabular*}\\vspace{-5pt}
}

\\newcommand{\\resumeProjectHeading}[2]{
    \\item
    \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
      \\small#1 & #2 \\\\
    \end{tabular*}\\vspace{-7pt}
}

\\renewcommand\\labelitemii{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}

\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

\\begin{document}

%----------HEADING----------
\\begin{center}
    \\textbf{\\Huge \\scshape ${escapeLatex(details.name)}} \\\\ \\vspace{6pt}
    \\small ${escapeLatex(details.phone)} $|$ \\href{mailto:${details.email}}{${escapeLatex(details.email)}} $|$ 
    \\href{${details.linkedinUrl}}{${escapeLatex(details.linkedinUrl.replace('https://www.linkedin.com/in/', 'linkedin.com/in/').replace('https://linkedin.com/in/', 'linkedin.com/in/').replace(/\/$/, ''))}}
\\end{center}

%-----------PROFESSIONAL SUMMARY-----------
\\section{Professional Summary}
\\vspace{3pt}
\\small{
  ${escapeLatex(details.aboutParagraphs.join(' ')) }
}

%-----------EXPERIENCE-----------
\\section{Experience}
  \\resumeSubHeadingListStart
    ${experienceItems}
  \\resumeSubHeadingListEnd

%-----------PROJECTS-----------
\\section{Projects}
  \\resumeSubHeadingListStart
    ${projectItems}
  \\resumeSubHeadingListEnd

%-----------PROGRAMMING SKILLS-----------
\\section{Technical Skills}
 \\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
     ${skillsSection}
    }}
 \\end{itemize}

%-----------CERTIFICATIONS-----------
\\section{Certifications}
  \\resumeSubHeadingListStart
    \\resumeItemListStart
      ${certItems}
    \\resumeItemListEnd
  \\resumeSubHeadingListEnd

%-----------HONORS & AWARDS-----------
\\section{Honors \\& Awards}
  \\resumeSubHeadingListStart
    \\resumeItemListStart
      ${awardItems}
    \\resumeItemListEnd
  \\resumeSubHeadingListEnd

\\end{document}
`;
}
