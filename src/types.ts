export type PortfolioTheme = "minimal" | "brutalist" | "bento";

export interface Project {
  title: string;
  category: string;
  tagline: string;
  description: string[];
  tags: string[];
  link?: string;
  linkLabel?: string;
  color?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  bullets: string[];
  link?: string;
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  details?: string;
}

export interface SkillCategory {
  categoryName: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  details: string;
  date?: string;
  link?: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  details?: string;
  link?: string;
}

export interface VolunteerExperience {
  organization: string;
  role: string;
  details: string;
}

export interface UserProfile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  github: string;
  linkedin: string;
  leetcode: string;
  twitter?: string;
  calComUrl: string;
  education: Education[];
  experience: Experience[];
  skills: SkillCategory[];
  projects: Project[];
  certificates: Certificate[];
  achievements: Achievement[];
  volunteering: VolunteerExperience[];
}

export interface GenerationRequest {
  role: string;
  tone: string;
  skills?: string;
  industry?: string;
}

