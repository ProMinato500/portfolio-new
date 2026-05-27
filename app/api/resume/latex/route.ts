import { NextResponse } from 'next/server';
import { getProjects, getExperiences, getCertifications, getSkills, getPersonalDetails, getAwards } from '@/lib/db/db';
import { generateResumeLatex } from '@/lib/utils/latex';

export async function GET() {
  try {
    const [projects, experiences, certifications, skills, personalDetails, awards] = await Promise.all([
      getProjects(),
      getExperiences(),
      getCertifications(),
      getSkills(),
      getPersonalDetails(),
      getAwards()
    ]);

    const latex = generateResumeLatex(personalDetails, experiences, projects, certifications, skills, awards);

    return NextResponse.json({
      success: true,
      latex
    });
  } catch (error: any) {
    console.error('LaTeX Resume API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate LaTeX resume.' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
