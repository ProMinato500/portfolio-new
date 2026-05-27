import { NextResponse } from 'next/server';
import { getProjects, getExperiences, getCertifications } from '@/lib/db/db';

const SKILLS = {
  languages: ["Python", "JavaScript", "TypeScript", "C", "C++", "SQL"],
  frameworks: ["React.js", "Node.js", "Express", "Python FastAPI", "Flask", "LangGraph", "Agno.AI"],
  cloudDevOps: ["Microsoft Azure", "Oracle Cloud Infrastructure (OCI)", "Prometheus", "Loki", "Grafana Alloy", "Tempo"],
  core: ["System Design", "Microservices Architecture", "Data Structures & Algorithms", "Generative AI", "DevOps", "Production Monitoring"]
};

export async function GET() {
  try {
    const [projects, experiences, certifications] = await Promise.all([
      getProjects(),
      getExperiences(),
      getCertifications()
    ]);

    return NextResponse.json({
      success: true,
      projects,
      experiences,
      certifications,
      skills: SKILLS
    });
  } catch (error: any) {
    console.error('Portfolio API Error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving portfolio data.' },
      { status: 500 }
    );
  }
}
export const dynamic = 'force-dynamic';
