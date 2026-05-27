import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env.local file
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('ERROR: DATABASE_URL is not set in .env.local!');
  process.exit(1);
}

const mockAwards = [
  {
    title: "Best IE(I) Student Award",
    issuer: "Institution of Engineers (India)",
    description: "Honored for excellence in engineering academics and technical contributions.",
    order: 1
  },
  {
    title: "Scholar Badge",
    issuer: "DPS Ruby Park",
    description: "Awarded in 2018 and 2020 for sustained top-tier academic excellence.",
    order: 2
  },
  {
    title: "CESC Ankur Samman",
    issuer: "CESC",
    description: "Awarded in 2018 and 2020 for outstanding performance and achievements.",
    order: 3
  }
];

const mockProjects = [
  {
    title: "AiDE SRE Agents",
    company: "ValueLabs",
    description: "Spearheaded the end-to-end development of a proprietary, high-commercial-value multi-agent system designed to autonomously monitor and refine enterprise projects.",
    bulletPoints: [
      "Engineered specialized conversational agents (RCA, ChatOps, and Documentation) utilizing custom LLMs to analyze production metrics, traces, and logs.",
      "Successfully reduced Root Cause Analysis (RCA) resolution time from weeks to under 10 minutes."
    ],
    tags: ["Custom LLMs", "Observability", "Root Cause Analysis", "Agentic Workflows"],
    category: "AI Platforms",
    order: 1
  },
  {
    title: "Agentica AI",
    company: "ValueLabs",
    description: "Architected a complex enterprise platform utilizing advanced AI agents to automate DevOps operations and incident management on Microsoft Azure.",
    bulletPoints: [
      "Designed and implemented sophisticated multi-agent architectures using LangGraph and Agno.AI, paired with a React.js and Python FastAPI stack.",
      "Collaborated directly with executive stakeholders to align technical deliverables with evolving business requirements."
    ],
    tags: ["LangGraph", "Agno.AI", "FastAPI", "React.js", "Azure DevOps"],
    category: "AI Platforms",
    order: 2
  },
  {
    title: "AiLA Clause",
    company: "ValueLabs",
    description: "Co-developed an AI-augmented legal administration platform deployed for United Lex and internal legal teams, effectively reducing manual contract review efforts by 50%.",
    bulletPoints: [
      "Integrated predictive AI models to analyze legal clauses, recommend historical decisions, and automatically generate precision-redlined documents.",
      "Provided legal compliance automation and streamlined PDF contract outputs."
    ],
    tags: ["Predictive AI", "Legal Administration", "Document Redlining", "FastAPI"],
    category: "AI Applications",
    order: 3
  },
  {
    title: "Templatize",
    company: "ValueLabs",
    description: "Architected and developed a high-volume presentation management tool for the Bid Management team.",
    bulletPoints: [
      "Utilized React.js and Python FastAPI to facilitate dynamic customization and generation of proposals.",
      "Seamlessly processed thousands of historical templates, significantly reducing manual slide creation time."
    ],
    tags: ["React.js", "Python FastAPI", "Template Automation", "System Design"],
    category: "Developer Tools",
    order: 4
  },
  {
    title: "MVP Portal",
    company: "ValueLabs",
    description: "Engineered a passwordless employee productivity and task-tracking portal to streamline departmental workflows and foster transparency.",
    bulletPoints: [
      "Designed and deployed a comprehensive production observability pipeline utilizing Prometheus, Loki, Grafana Alloy, and Tempo.",
      "Directly integrated observability with AiDE SRE agents to monitor application health and track engineering initiatives."
    ],
    tags: ["React.js", "Node.js", "Express", "Grafana Alloy", "Prometheus", "Loki"],
    category: "Web Applications",
    order: 5
  },
  {
    title: "AiDE Recruit",
    company: "ValueLabs",
    description: "Enhanced a proprietary Applicant Tracking System (ATS) by integrating AI-driven automation for technical screening.",
    bulletPoints: [
      "Engineered 'Maya', an autonomous voice assistant to conduct L0 interviews.",
      "Built advanced resume parsing and skill-based sorting capabilities merged into the core recruitment platform."
    ],
    tags: ["Voice AI", "Resume Parsing", "ATS", "Python", "Generative AI"],
    category: "AI Applications",
    order: 6
  },
  {
    title: "Transit - Ecolane Evolution Reboot",
    company: "ValueLabs",
    description: "Driving the complex front-end migration of a legacy Ruby on Rails enterprise transit portal.",
    bulletPoints: [
      "Migrating frontend to a modern React.js architecture with secure role-based access controls.",
      "Implementing bilingual internationalization (English/Spanish) and AI-assisted workflows to optimize application performance."
    ],
    tags: ["React.js", "Ruby on Rails", "Frontend Migration", "i18n", "RBAC"],
    category: "Web Applications",
    order: 7
  }
];

const mockExperiences = [
  {
    company: "ValueLabs",
    role: "Technical Consultant",
    location: "Hyderabad, Telangana, India",
    duration: "January 2024 - Present",
    bulletPoints: [
      "Engineered passwordless employee portals and high-volume template systems using React, Node.js, and FastAPI.",
      "Architected complex enterprise DevOps platform 'Agentica AI' using LangGraph, Agno.AI, and Azure.",
      "Developed proprietary SRE multi-agent systems, reducing RCA resolution time from weeks to under 10 minutes.",
      "Integrated predictive AI models for United Lex legal administration, reducing review effort by 50%.",
      "Built voice AI interviewer 'Maya' and parsed resume skills for ATS platform.",
      "Driving Ruby on Rails to React.js migration with role-based access and bilingual i18n."
    ],
    order: 1
  },
  {
    company: "pieofcare",
    role: "Full-stack Developer",
    location: "India",
    duration: "September 2022 - November 2022",
    bulletPoints: [
      "Built scalable applications and optimized backend systems to ensure high performance and reliability.",
      "Collaborated with cross-functional teams to integrate modern web technologies and improve end-user experiences."
    ],
    order: 2
  },
  {
    company: "Fintract Global",
    role: "SDE Fintech Associate (CIO)",
    location: "London, England, United Kingdom",
    duration: "July 2022 - September 2022",
    bulletPoints: [
      "Contributed to cross-functional teams in a fast-paced fintech environment to deliver secure and efficient financial technology solutions.",
      "Assisted in the development of robust backend services tailored for the financial technology sector."
    ],
    order: 3
  },
  {
    company: "DEEVA",
    role: "Full Stack Developer Intern",
    location: "India",
    duration: "December 2021 - December 2021",
    bulletPoints: [
      "Gained hands-on experience in full-stack development and supported the creation of modern web applications."
    ],
    order: 4
  }
];

const mockCertifications = [
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    year: "2025",
    order: 1
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    order: 2
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    order: 3
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    order: 4
  },
  {
    name: "Mastering Data Structures & Algorithms in C and C++",
    issuer: "Udemy / Academic",
    year: "2023",
    order: 5
  }
];

const mockSkills = [
  // Languages
  { category: "languages", name: "Python", order: 1 },
  { category: "languages", name: "JavaScript", order: 2 },
  { category: "languages", name: "TypeScript", order: 3 },
  { category: "languages", name: "C", order: 4 },
  { category: "languages", name: "C++", order: 5 },
  { category: "languages", name: "SQL", order: 6 },
  // Frameworks
  { category: "frameworks", name: "React.js", order: 1 },
  { category: "frameworks", name: "Node.js", order: 2 },
  { category: "frameworks", name: "Express", order: 3 },
  { category: "frameworks", name: "Python FastAPI", order: 4 },
  { category: "frameworks", name: "Flask", order: 5 },
  { category: "frameworks", name: "LangGraph", order: 6 },
  { category: "frameworks", name: "Agno.AI", order: 7 },
  // Cloud & DevOps
  { category: "cloudDevOps", name: "Microsoft Azure", order: 1 },
  { category: "cloudDevOps", name: "Oracle Cloud (OCI)", order: 2 },
  { category: "cloudDevOps", name: "Prometheus", order: 3 },
  { category: "cloudDevOps", name: "Loki", order: 4 },
  { category: "cloudDevOps", name: "Grafana Alloy", order: 5 },
  { category: "cloudDevOps", name: "Tempo", order: 6 },
  // Core
  { category: "core", name: "System Design", order: 1 },
  { category: "core", name: "Microservices", order: 2 },
  { category: "core", name: "Data Structures & Alg", order: 3 },
  { category: "core", name: "Generative AI", order: 4 },
  { category: "core", name: "DevOps", order: 5 },
  { category: "core", name: "Production Monitoring", order: 6 }
];

const mockHeroRoles = [
  { name: "Technical Consultant", order: 1 },
  { name: "Full-Stack Developer", order: 2 },
  { name: "AI Agent Engineer", order: 3 }
];

async function seed() {
  console.log('Connecting to NeonDB...');
  const sql = neon(databaseUrl!);

  console.log('Dropping projects, personal_details, and awards tables for schema migration...');
  await sql`DROP TABLE IF EXISTS projects`;
  await sql`DROP TABLE IF EXISTS personal_details`;
  await sql`DROP TABLE IF EXISTS awards`;
  await sql`DROP TABLE IF EXISTS agent_queries`;

  console.log('Creating tables (if they do not exist)...');
  await sql`
    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      company VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      bullet_points JSONB NOT NULL,
      tags JSONB NOT NULL,
      category VARCHAR(100) NOT NULL,
      "order" INTEGER NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS experiences (
      id SERIAL PRIMARY KEY,
      company VARCHAR(255) NOT NULL,
      role VARCHAR(255) NOT NULL,
      location VARCHAR(255) NOT NULL,
      duration VARCHAR(255) NOT NULL,
      bullet_points JSONB NOT NULL,
      "order" INTEGER NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS certifications (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      issuer VARCHAR(255) NOT NULL,
      year VARCHAR(50) NOT NULL,
      credential_url TEXT,
      "order" INTEGER NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS skills (
      id SERIAL PRIMARY KEY,
      category VARCHAR(255) NOT NULL,
      name VARCHAR(255) NOT NULL,
      "order" INTEGER NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS hero_roles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      "order" INTEGER NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS personal_details (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      hero_title VARCHAR(255) NOT NULL,
      hero_badge VARCHAR(255) NOT NULL,
      hero_heading VARCHAR(255) NOT NULL,
      hero_description TEXT NOT NULL,
      about_title VARCHAR(255) NOT NULL,
      about_paragraphs JSONB NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(255) NOT NULL,
      location VARCHAR(255) NOT NULL,
      linkedin_url VARCHAR(255) NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS awards (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      issuer VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      "order" INTEGER NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS agent_queries (
      id SERIAL PRIMARY KEY,
      session_id VARCHAR(255) NOT NULL,
      query TEXT NOT NULL,
      is_out_of_syllabus BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  console.log('Clearing old data...');
  await sql`DELETE FROM projects`;
  await sql`DELETE FROM experiences`;
  await sql`DELETE FROM certifications`;
  await sql`DELETE FROM skills`;
  await sql`DELETE FROM hero_roles`;
  await sql`DELETE FROM personal_details`;
  await sql`DELETE FROM awards`;
  await sql`DELETE FROM agent_queries`;

  console.log('Seeding projects...');
  for (const project of mockProjects) {
    await sql`
      INSERT INTO projects (title, company, description, bullet_points, tags, category, "order")
      VALUES (
        ${project.title}, 
        ${project.company}, 
        ${project.description}, 
        ${JSON.stringify(project.bulletPoints)}, 
        ${JSON.stringify(project.tags)}, 
        ${project.category}, 
        ${project.order}
      )
    `;
  }

  console.log('Seeding experiences...');
  for (const exp of mockExperiences) {
    await sql`
      INSERT INTO experiences (company, role, location, duration, bullet_points, "order")
      VALUES (
        ${exp.company}, 
        ${exp.role}, 
        ${exp.location}, 
        ${exp.duration}, 
        ${JSON.stringify(exp.bulletPoints)}, 
        ${exp.order}
      )
    `;
  }

  console.log('Seeding certifications...');
  for (const cert of mockCertifications) {
    await sql`
      INSERT INTO certifications (name, issuer, year, "order")
      VALUES (${cert.name}, ${cert.issuer}, ${cert.year}, ${cert.order})
    `;
  }

  console.log('Seeding skills...');
  for (const skill of mockSkills) {
    await sql`
      INSERT INTO skills (category, name, "order")
      VALUES (${skill.category}, ${skill.name}, ${skill.order})
    `;
  }

  console.log('Seeding hero roles...');
  for (const hr of mockHeroRoles) {
    await sql`
      INSERT INTO hero_roles (name, "order")
      VALUES (${hr.name}, ${hr.order})
    `;
  }

  console.log('Seeding personal details...');
  const defaultAboutParagraphs = [
    "I am a results-driven Technical Consultant and Software Engineer with over two years of professional experience building robust backend systems, driving complex migrations, and designing agentic systems.",
    "Specializing in the MERN stack and Python FastAPI, I have pioneered state-of-the-art enterprise platforms using AI agent architectures with LangGraph and Agno.AI.",
    "I bring a strong foundation in System Design, microservices, and genAI integrations, alongside production observability setups like Grafana SRE stacks to resolve critical errors and support rapid deployment."
  ];

  await sql`
    INSERT INTO personal_details (name, hero_title, hero_badge, hero_heading, hero_description, about_title, about_paragraphs, email, phone, location, linkedin_url)
    VALUES (
      'Pradipta Nandi',
      'Pradipta Nandi',
      'ValueLabs Technical Consultant',
      'Architecting Autonomous AI & SRE Systems',
      'Software engineer with 2+ years of professional experience building enterprise systems, multi-agent AI platforms using LangGraph/Agno.AI, and custom production observability pipelines using Prometheus, Loki, & Grafana.',
      'Engineering Scalable & Intelligent Architectures',
      ${JSON.stringify(defaultAboutParagraphs)},
      'nandip24500@gmail.com',
      '+91 7003602433',
      'Hyderabad, India / Kolkata, India',
      'https://www.linkedin.com/in/pradipta-nandi-aa2245188'
    )
  `;

  console.log('Seeding awards...');
  for (const award of mockAwards) {
    await sql`
      INSERT INTO awards (title, issuer, description, "order")
      VALUES (${award.title}, ${award.issuer}, ${award.description}, ${award.order})
    `;
  }

  console.log('Database seeded successfully!');
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
