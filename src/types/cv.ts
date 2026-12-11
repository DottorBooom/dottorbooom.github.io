export type Lang = 'en' | 'it';

export const LANGS: readonly Lang[] = ['en', 'it'];

export interface ProfileLink {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  bio: string;
  links: ProfileLink[];
}

export interface Experience {
  title: string;
  organization: string;
  url: string | null;
  period: string;
  location: string | null;
  description: string;
}

/** Used for both research projects and outreach / volunteering entries. */
export interface Project {
  title: string;
  period: string | null;
  url: string | null;
  location: string | null;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string | null;
  level: string;
  focus: string;
}

export interface Skills {
  programming: string[];
  ai: string[];
  tools: string[];
  software: string[];
  /** Spoken languages, e.g. "English (B2)". */
  languages: string[];
  certifications: string[];
}

export type SkillGroup = keyof Skills;

export interface UiStrings {
  nav: {
    about: string;
    experience: string;
    projects: string;
    education: string;
    skills: string;
    contact: string;
  };
  headings: {
    experience: string;
    projects: string;
    researchTeams: string;
    outreach: string;
    education: string;
    skills: string;
    contact: string;
  };
  skillGroups: Record<SkillGroup, string>;
  labels: {
    focus: string;
    grade: string;
    newTab: string;
    switchLang: string;
  };
}

export interface CvLocale {
  ui: UiStrings;
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  outreach: Project[];
  education: Education[];
  skills: Skills;
}

export type CvData = Record<Lang, CvLocale>;
