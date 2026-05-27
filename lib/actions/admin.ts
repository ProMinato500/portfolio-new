'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import * as db from '../db/db';
import { Project, Experience, Certification, Skill, HeroRole, PersonalDetails, Award } from '../db/schema';

// Helper to check if user has admin cookie
export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');
  return session?.value === 'true';
}

// Admin login action
export async function adminLogin(password: string) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  
  if (!adminPassword) {
    return { success: false, error: 'ADMIN_PASSWORD is not configured on the server.' };
  }

  if (password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set('admin_session', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });
    return { success: true };
  }

  return { success: false, error: 'Invalid admin passcode.' };
}

// Admin logout action
export async function adminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  return { success: true };
}

// ==========================================
// CRUD OPERATIONS (AUTHENTICATED)
// ==========================================

export async function saveProjectAction(project: Project | Omit<Project, 'id'>) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  let success = false;
  if ('id' in project && project.id) {
    success = await db.updateProject(project as Project);
  } else {
    success = await db.insertProject(project);
  }

  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function deleteProjectAction(id: number) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.deleteProject(id);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function saveExperienceAction(exp: Experience | Omit<Experience, 'id'>) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  let success = false;
  if ('id' in exp && exp.id) {
    success = await db.updateExperience(exp as Experience);
  } else {
    success = await db.insertExperience(exp);
  }

  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function deleteExperienceAction(id: number) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.deleteExperience(id);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function saveCertificationAction(cert: Certification | Omit<Certification, 'id'>) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  let success = false;
  if ('id' in cert && cert.id) {
    success = await db.updateCertification(cert as Certification);
  } else {
    success = await db.insertCertification(cert);
  }

  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function deleteCertificationAction(id: number) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.deleteCertification(id);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

// ==========================================
// SKILLS CRUD (AUTHENTICATED)
// ==========================================

export async function saveSkillAction(skill: Skill | Omit<Skill, 'id'>) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  let success = false;
  if ('id' in skill && skill.id) {
    success = await db.updateSkill(skill as Skill);
  } else {
    success = await db.insertSkill(skill);
  }

  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function deleteSkillAction(id: number) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.deleteSkill(id);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

// ==========================================
// HERO ROLES CRUD (AUTHENTICATED)
// ==========================================

export async function saveHeroRoleAction(role: HeroRole | Omit<HeroRole, 'id'>) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  let success = false;
  if ('id' in role && role.id) {
    success = await db.updateHeroRole(role as HeroRole);
  } else {
    success = await db.insertHeroRole(role);
  }

  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function deleteHeroRoleAction(id: number) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.deleteHeroRole(id);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

// ==========================================
// AWARDS CRUD (AUTHENTICATED)
// ==========================================

export async function saveAwardAction(award: Award | Omit<Award, 'id'>) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  let success = false;
  if ('id' in award && award.id) {
    success = await db.updateAward(award as Award);
  } else {
    success = await db.insertAward(award);
  }

  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

export async function deleteAwardAction(id: number) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.deleteAward(id);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}

// Fetch all messages (requires admin session)
export async function getMessagesAction() {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    throw new Error('Unauthorized');
  }

  return await db.getMessages();
}

export async function savePersonalDetailsAction(details: PersonalDetails) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: 'Unauthorized operation' };
  }

  const success = await db.savePersonalDetails(details);
  if (success) {
    revalidatePath('/');
    return { success: true };
  }
  return { success: false, error: 'Database operation failed' };
}
