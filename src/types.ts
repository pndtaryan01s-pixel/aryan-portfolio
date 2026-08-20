export interface Project {
  id: string;
  title: string;
  category: 'financial' | 'strategy' | 'operations' | 'research';
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  role: string;
  duration: string;
  tools: string[];
  metrics: { label: string; value: string }[];
  deliverables: string[];
  keyTakeaways: string[];
  featured?: boolean;
  interactivePreviewType: 'spreadsheet' | 'presentation' | 'report' | 'workflow';
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: {
    name: string;
    level: string;
    percentage: number;
    description: string;
    keyHighlights: string[];
    iconName: string;
  }[];
}

export interface Language {
  name: string;
  level: string;
  fluency: string;
  description: string;
  greeting: string;
  flag: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  affiliatedTo: string;
  period: string;
  status: string;
  location: string;
  description: string;
  coreSubjects: string[];
  highlights: string[];
}

export interface ContactInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  university: string;
  college: string;
  degree: string;
  duration: string;
  summary: string;
}
