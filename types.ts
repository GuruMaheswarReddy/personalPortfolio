
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: string;
  contribution: string;
  link?: string;
  image?: string;
  status?: 'LIVE' | 'DEV' | 'ARCHIVED';
}

export interface JobGroup {
  title: string;
  items: string[];
}

export interface Job {
  role: string;
  company: string;
  period: string;
  summary?: string;
  description: string[];
  groups?: JobGroup[];
  highlight?: {
    value: string;
    label: string;
    note: string;
  };
  stack: string[];
}

export interface ExpertiseArea {
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  grade?: string;
  desc?: string;
  skills?: string[];
}

export interface Publication {
  title: string;
  publisher: string;
  date: string;
  description: string;
  link?: string;
}

export interface TechCategory {
  category: string;
  skills: string[];
}

export interface Service {
  title: string;
  description: string;
}
