export type DestinationId =
  | 'welcome'
  | 'about'
  | 'experience'
  | 'skills'
  | 'education'
  | 'projects'
  | 'contact';

export type Vec3Tuple = [number, number, number];

export interface DestinationConfig {
  id: DestinationId;
  order: number;
  title: string;
  shortLabel: string;
  subtitle: string;
  themeColor: string;
  position: Vec3Tuple;
  interactionRadius: number;
  /** Normalized progress along the main road spline [0..1] */
  roadProgress: number;
  /** Offset from destination center where quick-teleport places the character */
  spawnOffset: Vec3Tuple;
  buildingType:
    | 'pavilion'
    | 'story-house'
    | 'office'
    | 'tech-lab'
    | 'university'
    | 'gallery'
    | 'beacon';
}

export interface DeveloperProfile {
  name: string;
  title: string;
  tagline: string;
  welcomeMessage: string;
  shortIntro: string;
  resumeUrl: string;
  resumeFileName: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl?: string;
  location: string;
}

export interface AboutContent {
  summary: string;
  journeyStory: string[];
  coreInterests: string[];
  careerGoals: string[];
  personalNote: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  designation: string;
  duration: string;
  location: string;
  employmentType?: string;
  responsibilities: string[];
  technologies: string[];
}

export type SkillCategoryId =
  | 'frontend'
  | 'backend-cloud'
  | 'workflow-testing';

export interface SkillItem {
  name: string;
  description: string;
  /** Short badge code for UI rendering */
  badge: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  description?: string;
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  location?: string;
  highlights: string[];
}

export interface EducationContent {
  degrees: EducationEntry[];
  certifications: CertificationItem[];
  learningJourney: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  summary: string;
  description: string;
  techStack: string[];
  screenshotUrls: string[];
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
}
