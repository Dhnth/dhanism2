export interface ProjectHome {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  github?: string | null;
  deploy?: string | null;
  featured?: boolean;
}

export interface ProjectAbout {
  id: string;
  title: string;
  image: string;
  description: string;
  techStack: string[];
  type?: 'team' | 'solo';
  role?: string;
  contribution?: string;
  github?: string | null;
  deploy?: string | null;
}

export interface ProjectSummary {
  id: string;
  title: string;
  role?: string;
  year?: string;
  description: string;
  techStack: string[];
  github?: string | null;
  deploy?: string | null;
}

export interface ProjectDetail {
  id: string;
  title: string;
  image: string;
  type?: 'solo' | 'team';
  role: string;
  teamRole?: string;
  contribution?: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techDecisions: string[];
  challenges: string[];
  highlights: string[];
  techStack: string[];
  github?: string | null;
  deploy?: string | null;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  skills: string;
  year: string;
  pdf: string;
  preview: string;
}

export interface Skill {
  name: string;
  level: string;
  status: string;
  desc: string;
  doc: string;
}

export interface CoreStackBlock {
  label: string;
  items: string;
}

export interface EducationItem {
  institution: string;
  period: string;
  major?: string;
  description: string;
  maps: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProjectAboutFile {
  intro: { title: string; subtitle: string };
  projects: ProjectAbout[];
  outro: { title: string; subtitle: string };
}

export interface ProjectDetailsFile {
  projects: ProjectDetail[];
}
