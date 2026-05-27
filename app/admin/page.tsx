import React from 'react';
import { cookies } from 'next/headers';
import { 
  getProjects, getExperiences, getCertifications, 
  getMessages, getSkills, getHeroRoles, getPersonalDetails, getAwards
} from '@/lib/db/db';
import Dashboard from '@/components/admin/Dashboard';
import LoginPanelClient from './LoginPanelClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';

  if (!isAuthenticated) {
    return <LoginPanelClient />;
  }

  // Fetch all current database records for the dashboard
  const [projects, experiences, certifications, messages, skills, heroRoles, personalDetails, awards] = await Promise.all([
    getProjects(),
    getExperiences(),
    getCertifications(),
    getMessages(),
    getSkills(),
    getHeroRoles(),
    getPersonalDetails(),
    getAwards()
  ]);

  return (
    <Dashboard
      initialProjects={projects}
      initialExperiences={experiences}
      initialCertifications={certifications}
      initialMessages={messages}
      initialSkills={skills}
      initialHeroRoles={heroRoles}
      initialPersonalDetails={personalDetails}
      initialAwards={awards}
    />
  );
}
