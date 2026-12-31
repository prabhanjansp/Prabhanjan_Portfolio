import type { ReactNode } from 'react';

export interface ClassicAboutData {
  tagline: string;
  bio: string;
}

export interface ClassicExperienceItem {
  position: string;
  company: string;
  duration: string;
  location: string;
  type?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ClassicProjectItem {
  title: string;
  subtitle?: string;
  category?: string;
  year?: string;
  role?: string;
  featured?: boolean;
  highlights?: string[];
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  image: string;
}

export interface ClassicSkillItem {
  name: string;
  icon: ReactNode;
}

export interface ClassicSkillSection {
  title: string;
  description: string;
  featuredSkills?: string[];
  skills: ClassicSkillItem[];
}

export interface ClassicEducationItem {
  degree: string;
  institution: string;
  duration: string;
  startYear?: string;
  endYear?: string;
  location: string;
  level?: string;
  courses?: string[];
}

export interface ClassicCertificationItem {
  name: string;
  issuer: string;
  date: string;
  expires?: string;
  description: string;
  credentialId?: string;
  link?: string;
}

export type TerminalAccent =
  | 'orange'
  | 'rose'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'emerald'
  | 'zinc';

export interface TerminalSectionItem {
  name: string;
  accent: TerminalAccent;
  icon: string;
  className?: string;
}

export interface TerminalSkillLevel {
  name: string;
  level: number;
}

export interface TerminalHelpGroup {
  label: string;
  items: string[];
}

export interface FormattedEducationEntry extends ClassicEducationItem {
  id: number;
  displayIndex: number;
}

export type CommandOutputData =
  | { type: 'info'; title?: string; content: string }
  | { type: 'error'; title?: string; content: string }
  | { type: 'list'; title?: string; items: TerminalSectionItem[] }
  | { type: 'bio'; title?: string; content: string }
  | { type: 'skills'; title?: string; items: TerminalSkillLevel[] }
  | { type: 'experience'; title?: string; content: string }
  | {
      type: 'education';
      title?: string;
      content: FormattedEducationEntry[];
      data: ClassicEducationItem[];
    }
  | { type: 'date'; title?: string }
  | { type: 'help'; title?: string; groups: TerminalHelpGroup[] }
  | {
      type: 'download';
      title?: string;
      content: string;
      action: 'download_cv';
    }
  | { type: 'exit'; title?: string; content: string }
  | {
      type: 'navigation';
      title?: string;
      content: string;
      section: string;
    };
