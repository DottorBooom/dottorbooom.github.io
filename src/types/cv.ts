export type Lang = 'en' | 'it';

export const LANGS: readonly Lang[] = ['en', 'it'];

export interface ProfileLink {
  label: string;
  url: string;
}

export interface Profile {
  handle: string;
  name: string;
  role: string;
  /** Short academic status, e.g. "MSc Data Science & AI @ UniTS". */
  status: string;
  location: string;
  bio: string;
  links: ProfileLink[];
}

export interface Experience {
  title: string;
  organization: string;
  url: string | null;
  /** Omitted when the official CV gives no dates (e.g. private tutoring). */
  period?: string;
  location: string | null;
  bullets: string[];
}

/**
 * featured: main research / thesis tiles; outreach: compact volunteering
 * tiles; community: full-width compact tile.
 */
export type ProjectKind = 'featured' | 'outreach' | 'community';

export interface Project {
  kind: ProjectKind;
  title: string;
  period: string | null;
  url: string | null;
  location: string | null;
  description: string;
  note: string | null;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string | null;
  level: string;
  thesis: string | null;
  focus: string[];
}

export interface LanguageSkill {
  name: string;
  /** Short level shown next to the name: "Native", "B2", "A2". */
  level: string;
  /** Extra per-skill detail, e.g. "A2 comprehension · A1 spoken & written". */
  detail: string | null;
  /** Filled segments of the level bar, out of 6 (A1..C2 / native). */
  segments: number;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface DigitalCompetence {
  title: string;
  result: string;
  areas: string[];
}

export interface Skills {
  programming: string[];
  ai: string[];
  tools: string[];
  software: string[];
  languages: LanguageSkill[];
  certifications: Certification[];
  digitalCompetence: DigitalCompetence;
}

export type TechSkillGroup = 'programming' | 'ai' | 'tools' | 'software';

export interface BotStrings {
  /** Accessible name of the bot button. */
  label: string;
  badge: string;
  noteTitle: string;
  command: string;
  note: string;
  close: string;
}

export interface UiStrings {
  meta: {
    title: string;
    description: string;
  };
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
    education: string;
    skills: string;
    contact: string;
  };
  skillBlocks: {
    technical: string;
    languages: string;
    digital: string;
    certifications: string;
  };
  skillGroups: Record<TechSkillGroup, string>;
  labels: {
    grade: string;
    thesis: string;
    location: string;
    status: string;
    languages: string;
    newTab: string;
    switchLang: string;
    mainNav: string;
  };
  bot: BotStrings;
}

export interface CvLocale {
  ui: UiStrings;
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  education: Education[];
  skills: Skills;
}

export type CvData = Record<Lang, CvLocale>;

/**
 * Shape of cv.json as TypeScript infers it: string-literal unions (such as
 * ProjectKind) widen to `string` when a JSON file is imported. Use with
 * `satisfies` to keep every other field fully checked.
 */
type Widen<T> = T extends ProjectKind
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type CvJsonShape = Widen<CvData>;
