// Type definitions for database schema

export interface Project {
  id?: number;
  title: string;
  company: string;
  description: string;
  bulletPoints: string[]; // Saved as JSON or text array
  tags: string[];
  category: string;
  order: number;
}

export interface Experience {
  id?: number;
  company: string;
  role: string;
  location: string;
  duration: string;
  bulletPoints: string[]; // Saved as JSON or text array
  order: number;
}

export interface Certification {
  id?: number;
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  order: number;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  message: string;
  createdAt?: string;
}

export interface Skill {
  id?: number;
  category: string; // e.g. languages, frameworks, cloudDevOps, core
  name: string;
  order: number;
}

export interface HeroRole {
  id?: number;
  name: string;
  order: number;
}

export interface PersonalDetails {
  id?: number;
  name: string;
  heroTitle: string;
  heroBadge: string;
  heroHeading: string;
  heroDescription: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
}

export interface Award {
  id?: number;
  title: string;
  issuer: string;
  description: string;
  order: number;
}

export interface AgentQuery {
  id?: number;
  sessionId: string;
  query: string;
  isOutOfSyllabus: boolean;
  createdAt?: string;
}

// SQL DDL statements for initializing NeonDB
export const INIT_TABLES_SQL = `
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

  CREATE TABLE IF NOT EXISTS experiences (
    id SERIAL PRIMARY KEY,
    company VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    duration VARCHAR(255) NOT NULL,
    bullet_points JSONB NOT NULL,
    "order" INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS certifications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    year VARCHAR(50) NOT NULL,
    credential_url TEXT,
    "order" INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS skills (
    id SERIAL PRIMARY KEY,
    category VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    "order" INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS hero_roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    "order" INTEGER NOT NULL
  );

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

  CREATE TABLE IF NOT EXISTS awards (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    "order" INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS agent_queries (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    query TEXT NOT NULL,
    is_out_of_syllabus BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  );
`;
