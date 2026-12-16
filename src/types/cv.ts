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

export type DiagramType = 'astreo' | 'thesis' | 'ictp' | 'hackathon';

export type MediaType = 'image' | 'video' | 'pdf';

/** A real file under public/ (path relative to it, e.g. "media/demo.mp4"). */
export interface MediaItem {
  type: MediaType;
  src: string;
  caption: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: string;
  problem: string;
  architecture: string;
  outcome: string;
  techStack: string[];
  diagramType: DiagramType;
  externalUrl?: string;
  media?: MediaItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface OutreachItem {
  title: string;
  eventOrOrg: string;
  period: string;
  location: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  thesis?: string;
  focus: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface LanguageSkill {
  name: string;
  /** Short level shown next to the name: "Native", "B2", "A2/A1". */
  level: string;
  /** Extra per-skill detail, e.g. "A2 Comprehension · A1 Spoken & Written". */
  detail: string | null;
  /** Filled segments of the level bar, out of 6 (A1..C2 / native). */
  segments: number;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface Skills {
  groups: SkillGroup[];
  languages: LanguageSkill[];
  certifications: CertificationItem[];
}

export interface DiagramStrings {
  /** Accessible description of the whole diagram. */
  alt: string;
  /** Node labels, in the order CaseStudyDiagram.astro draws them. */
  nodes: string[];
}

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
    projects: string;
    experience: string;
    education: string;
    skills: string;
    contact: string;
  };
  headings: {
    projects: string;
    experience: string;
    education: string;
    skills: string;
    contact: string;
  };
  subheadings: {
    work: string;
    outreach: string;
    technical: string;
    languages: string;
    certifications: string;
  };
  labels: {
    problem: string;
    architecture: string;
    outcome: string;
    techStack: string;
    projectSite: string;
    grade: string;
    thesis: string;
    location: string;
    status: string;
    languages: string;
    newTab: string;
    switchLang: string;
    mainNav: string;
  };
  diagrams: Record<DiagramType, DiagramStrings>;
  bot: BotStrings;
}

export interface CvLocale {
  ui: UiStrings;
  profile: Profile;
  projects: ProjectCaseStudy[];
  experience: ExperienceItem[];
  outreach: OutreachItem[];
  education: EducationItem[];
  skills: Skills;
}

export type CvData = Record<Lang, CvLocale>;

/**
 * Shape of cv.json as TypeScript infers it: string-literal unions widen to
 * `string` when a JSON file is imported. Use with `satisfies` to keep every
 * other field fully checked.
 */
type Widen<T> = T extends DiagramType | MediaType
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type CvJsonShape = Widen<CvData>;
