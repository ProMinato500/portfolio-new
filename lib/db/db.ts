import { neon } from '@neondatabase/serverless';
import { Project, Experience, Certification, ContactMessage, Skill, HeroRole, PersonalDetails, Award, AgentQuery } from './schema';

const databaseUrl = process.env.DATABASE_URL;

let isDbConfigured = false;
let sql: any = null;

if (databaseUrl) {
  try {
    sql = neon(databaseUrl);
    isDbConfigured = true;
    console.log('NeonDB Connection Initialized.');
  } catch (error) {
    console.error('Failed to initialize NeonDB connection.', error);
  }
} else {
  console.warn('DATABASE_URL env variable not found. NeonDB connection disabled.');
}

// ==========================================
// PROJECTS CRUD
// ==========================================

export async function getProjects(): Promise<Project[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch projects.');
    return [];
  }
  
  try {
    const rows = await sql`SELECT * FROM projects ORDER BY "order" ASC`;
    return rows.map((row: any) => {
      let bps = row.bullet_points;
      let tgs = row.tags;
      try {
        if (typeof bps === 'string') bps = JSON.parse(bps);
        if (typeof tgs === 'string') tgs = JSON.parse(tgs);
      } catch {
        // ignore
      }
      return {
        id: row.id,
        title: row.title,
        company: row.company,
        description: row.description,
        bulletPoints: Array.isArray(bps) ? bps : [],
        tags: Array.isArray(tgs) ? tgs : [],
        category: row.category,
        order: row.order
      };
    });
  } catch (e) {
    console.error('Error fetching projects from NeonDB:', e);
    return [];
  }
}

export async function insertProject(project: Omit<Project, 'id'>): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO projects (title, company, description, bullet_points, tags, category, "order")
      VALUES (${project.title}, ${project.company}, ${project.description}, ${JSON.stringify(project.bulletPoints)}, ${JSON.stringify(project.tags)}, ${project.category}, ${project.order})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting project:', e);
    return false;
  }
}

export async function updateProject(project: Project): Promise<boolean> {
  if (!isDbConfigured || !sql || !project.id) return false;
  try {
    await sql`
      UPDATE projects 
      SET title = ${project.title}, company = ${project.company}, description = ${project.description}, 
          bullet_points = ${JSON.stringify(project.bulletPoints)}, tags = ${JSON.stringify(project.tags)}, 
          category = ${project.category}, "order" = ${project.order}
      WHERE id = ${project.id}
    `;
    return true;
  } catch (e) {
    console.error('Error updating project:', e);
    return false;
  }
}

export async function deleteProject(id: number): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`DELETE FROM projects WHERE id = ${id}`;
    return true;
  } catch (e) {
    console.error('Error deleting project:', e);
    return false;
  }
}

// ==========================================
// EXPERIENCES CRUD
// ==========================================

export async function getExperiences(): Promise<Experience[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch experiences.');
    return [];
  }

  try {
    const rows = await sql`SELECT * FROM experiences ORDER BY "order" ASC`;
    return rows.map((row: any) => {
      let bps = row.bullet_points;
      try {
        if (typeof bps === 'string') bps = JSON.parse(bps);
      } catch {
        // ignore
      }
      return {
        id: row.id,
        company: row.company,
        role: row.role,
        location: row.location,
        duration: row.duration,
        bulletPoints: Array.isArray(bps) ? bps : [],
        order: row.order
      };
    });
  } catch (e) {
    console.error('Error fetching experiences from NeonDB:', e);
    return [];
  }
}

export async function insertExperience(exp: Omit<Experience, 'id'>): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO experiences (company, role, location, duration, bullet_points, "order")
      VALUES (${exp.company}, ${exp.role}, ${exp.location}, ${exp.duration}, ${JSON.stringify(exp.bulletPoints)}, ${exp.order})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting experience:', e);
    return false;
  }
}

export async function updateExperience(exp: Experience): Promise<boolean> {
  if (!isDbConfigured || !sql || !exp.id) return false;
  try {
    await sql`
      UPDATE experiences 
      SET company = ${exp.company}, role = ${exp.role}, location = ${exp.location}, 
          duration = ${exp.duration}, bullet_points = ${JSON.stringify(exp.bulletPoints)}, "order" = ${exp.order}
      WHERE id = ${exp.id}
    `;
    return true;
  } catch (e) {
    console.error('Error updating experience:', e);
    return false;
  }
}

export async function deleteExperience(id: number): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`DELETE FROM experiences WHERE id = ${id}`;
    return true;
  } catch (e) {
    console.error('Error deleting experience:', e);
    return false;
  }
}

// ==========================================
// CERTIFICATIONS CRUD
// ==========================================

export async function getCertifications(): Promise<Certification[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch certifications.');
    return [];
  }

  try {
    const rows = await sql`SELECT * FROM certifications ORDER BY "order" ASC`;
    return rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      issuer: row.issuer,
      year: row.year,
      credentialUrl: row.credential_url || undefined,
      order: row.order
    }));
  } catch (e) {
    console.error('Error fetching certifications from NeonDB:', e);
    return [];
  }
}

export async function insertCertification(cert: Omit<Certification, 'id'>): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO certifications (name, issuer, year, credential_url, "order")
      VALUES (${cert.name}, ${cert.issuer}, ${cert.year}, ${cert.credentialUrl || null}, ${cert.order})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting certification:', e);
    return false;
  }
}

export async function updateCertification(cert: Certification): Promise<boolean> {
  if (!isDbConfigured || !sql || !cert.id) return false;
  try {
    await sql`
      UPDATE certifications 
      SET name = ${cert.name}, issuer = ${cert.issuer}, year = ${cert.year}, 
          credential_url = ${cert.credentialUrl || null}, "order" = ${cert.order}
      WHERE id = ${cert.id}
    `;
    return true;
  } catch (e) {
    console.error('Error updating certification:', e);
    return false;
  }
}

export async function deleteCertification(id: number): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`DELETE FROM certifications WHERE id = ${id}`;
    return true;
  } catch (e) {
    console.error('Error deleting certification:', e);
    return false;
  }
}

// ==========================================
// SKILLS CRUD
// ==========================================

export async function getSkills(): Promise<Skill[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch skills.');
    return [];
  }

  try {
    const rows = await sql`SELECT * FROM skills ORDER BY category, "order" ASC`;
    return rows.map((row: any) => ({
      id: row.id,
      category: row.category,
      name: row.name,
      order: row.order
    }));
  } catch (e) {
    console.error('Error fetching skills from NeonDB:', e);
    return [];
  }
}

export async function insertSkill(skill: Omit<Skill, 'id'>): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO skills (category, name, "order")
      VALUES (${skill.category}, ${skill.name}, ${skill.order})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting skill:', e);
    return false;
  }
}

export async function updateSkill(skill: Skill): Promise<boolean> {
  if (!isDbConfigured || !sql || !skill.id) return false;
  try {
    await sql`
      UPDATE skills 
      SET category = ${skill.category}, name = ${skill.name}, "order" = ${skill.order}
      WHERE id = ${skill.id}
    `;
    return true;
  } catch (e) {
    console.error('Error updating skill:', e);
    return false;
  }
}

export async function deleteSkill(id: number): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`DELETE FROM skills WHERE id = ${id}`;
    return true;
  } catch (e) {
    console.error('Error deleting skill:', e);
    return false;
  }
}

// ==========================================
// HERO ROLES CRUD
// ==========================================

export async function getHeroRoles(): Promise<HeroRole[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch hero roles.');
    return [];
  }

  try {
    const rows = await sql`SELECT * FROM hero_roles ORDER BY "order" ASC`;
    return rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      order: row.order
    }));
  } catch (e) {
    console.error('Error fetching hero roles from NeonDB:', e);
    return [];
  }
}

export async function insertHeroRole(role: Omit<HeroRole, 'id'>): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO hero_roles (name, "order")
      VALUES (${role.name}, ${role.order})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting hero role:', e);
    return false;
  }
}

export async function updateHeroRole(role: HeroRole): Promise<boolean> {
  if (!isDbConfigured || !sql || !role.id) return false;
  try {
    await sql`
      UPDATE hero_roles 
      SET name = ${role.name}, "order" = ${role.order}
      WHERE id = ${role.id}
    `;
    return true;
  } catch (e) {
    console.error('Error updating hero role:', e);
    return false;
  }
}

export async function deleteHeroRole(id: number): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`DELETE FROM hero_roles WHERE id = ${id}`;
    return true;
  } catch (e) {
    console.error('Error deleting hero role:', e);
    return false;
  }
}

// ==========================================
// MESSAGES & CONTACTS
// ==========================================

export async function saveMessage(name: string, email: string, message: string): Promise<boolean> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot save message.');
    return false;
  }

  try {
    await sql`
      INSERT INTO messages (name, email, message)
      VALUES (${name}, ${email}, ${message})
    `;
    return true;
  } catch (e) {
    console.error('Error saving message to NeonDB:', e);
    return false;
  }
}

export async function getMessages(): Promise<ContactMessage[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch messages.');
    return [];
  }

  try {
    const rows = await sql`SELECT * FROM messages ORDER BY created_at DESC`;
    return rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      message: row.message,
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : undefined
    }));
  } catch (e) {
    console.error('Error fetching messages from NeonDB:', e);
    return [];
  }
}

// ==========================================
// PERSONAL DETAILS CRUD
// ==========================================

export const DEFAULT_PERSONAL_DETAILS: PersonalDetails = {
  name: "Pradipta Nandi",
  heroTitle: "Pradipta Nandi",
  heroBadge: "ValueLabs Technical Consultant",
  heroHeading: "Architecting Autonomous AI & SRE Systems",
  heroDescription: "Software engineer with 2+ years of professional experience building enterprise systems, multi-agent AI platforms using LangGraph/Agno.AI, and custom production observability pipelines using Prometheus, Loki, & Grafana.",
  aboutTitle: "Engineering Scalable & Intelligent Architectures",
  aboutParagraphs: [
    "I am a results-driven Technical Consultant and Software Engineer with over two years of professional experience building robust backend systems, driving complex migrations, and designing agentic systems.",
    "Specializing in the MERN stack and Python FastAPI, I have pioneered state-of-the-art enterprise platforms using AI agent architectures with LangGraph and Agno.AI.",
    "I bring a strong foundation in System Design, microservices, and genAI integrations, alongside production observability setups like Grafana SRE stacks to resolve critical errors and support rapid deployment."
  ],
  email: "nandip24500@gmail.com",
  phone: "+91 7003602433",
  location: "Hyderabad, India / Kolkata, India",
  linkedinUrl: "https://www.linkedin.com/in/pradipta-nandi-aa2245188"
};

export async function getPersonalDetails(): Promise<PersonalDetails> {
  if (!isDbConfigured || !sql) {
    return DEFAULT_PERSONAL_DETAILS;
  }

  try {
    const rows = await sql`SELECT * FROM personal_details LIMIT 1`;
    if (rows.length === 0) {
      return DEFAULT_PERSONAL_DETAILS;
    }
    const row = rows[0];
    let aboutParagraphs = row.about_paragraphs;
    try {
      if (typeof aboutParagraphs === 'string') aboutParagraphs = JSON.parse(aboutParagraphs);
    } catch {
      // ignore
    }
    return {
      id: row.id,
      name: row.name,
      heroTitle: row.hero_title,
      heroBadge: row.hero_badge,
      heroHeading: row.hero_heading,
      heroDescription: row.hero_description,
      aboutTitle: row.about_title,
      aboutParagraphs: Array.isArray(aboutParagraphs) ? aboutParagraphs : [],
      email: row.email,
      phone: row.phone,
      location: row.location,
      linkedinUrl: row.linkedin_url
    };
  } catch (e) {
    console.error('Error fetching personal details from NeonDB:', e);
    return DEFAULT_PERSONAL_DETAILS;
  }
}

export async function savePersonalDetails(details: PersonalDetails): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    const rows = await sql`SELECT id FROM personal_details LIMIT 1`;
    const paragraphsJson = JSON.stringify(details.aboutParagraphs || []);

    if (rows.length === 0) {
      await sql`
        INSERT INTO personal_details (name, hero_title, hero_badge, hero_heading, hero_description, about_title, about_paragraphs, email, phone, location, linkedin_url)
        VALUES (${details.name}, ${details.heroTitle}, ${details.heroBadge}, ${details.heroHeading}, ${details.heroDescription}, ${details.aboutTitle}, ${paragraphsJson}, ${details.email}, ${details.phone}, ${details.location}, ${details.linkedinUrl})
      `;
    } else {
      const id = rows[0].id;
      await sql`
        UPDATE personal_details
        SET name = ${details.name}, hero_title = ${details.heroTitle}, hero_badge = ${details.heroBadge}, 
            hero_heading = ${details.heroHeading}, hero_description = ${details.heroDescription}, 
            about_title = ${details.aboutTitle}, about_paragraphs = ${paragraphsJson}, 
            email = ${details.email}, phone = ${details.phone}, location = ${details.location}, 
            linkedin_url = ${details.linkedinUrl}
        WHERE id = ${id}
      `;
    }
    return true;
  } catch (e) {
    console.error('Error saving personal details:', e);
    return false;
  }
}

// ==========================================
// AWARDS CRUD
// ==========================================

export async function getAwards(): Promise<Award[]> {
  if (!isDbConfigured || !sql) {
    console.error('NeonDB not configured. Cannot fetch awards.');
    return [];
  }

  try {
    const rows = await sql`SELECT * FROM awards ORDER BY "order" ASC`;
    return rows.map((row: any) => ({
      id: row.id,
      title: row.title,
      issuer: row.issuer,
      description: row.description,
      order: row.order
    }));
  } catch (e) {
    console.error('Error fetching awards from NeonDB:', e);
    return [];
  }
}

export async function insertAward(award: Omit<Award, 'id'>): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO awards (title, issuer, description, "order")
      VALUES (${award.title}, ${award.issuer}, ${award.description}, ${award.order})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting award:', e);
    return false;
  }
}

export async function updateAward(award: Award): Promise<boolean> {
  if (!isDbConfigured || !sql || !award.id) return false;
  try {
    await sql`
      UPDATE awards 
      SET title = ${award.title}, issuer = ${award.issuer}, description = ${award.description}, "order" = ${award.order}
      WHERE id = ${award.id}
    `;
    return true;
  } catch (e) {
    console.error('Error updating award:', e);
    return false;
  }
}

export async function deleteAward(id: number): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`DELETE FROM awards WHERE id = ${id}`;
    return true;
  } catch (e) {
    console.error('Error deleting award:', e);
    return false;
  }
}

export async function insertAgentQuery(q: { sessionId: string; query: string; isOutOfSyllabus: boolean }): Promise<boolean> {
  if (!isDbConfigured || !sql) return false;
  try {
    await sql`
      INSERT INTO agent_queries (session_id, query, is_out_of_syllabus)
      VALUES (${q.sessionId}, ${q.query}, ${q.isOutOfSyllabus})
    `;
    return true;
  } catch (e) {
    console.error('Error inserting agent query:', e);
    return false;
  }
}

export { sql, isDbConfigured };
export type { Project, Experience, Certification, ContactMessage, Skill, HeroRole, PersonalDetails, Award, AgentQuery };
