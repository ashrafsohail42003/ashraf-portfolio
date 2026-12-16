export type Localized = { en: string; ar: string };

export type Locale = 'en' | 'ar';

export const pick = (value: Localized, locale: Locale): string =>
  value[locale];

import type { ProjectArtKey } from '@/components/ui/ProjectArt';

export type ProjectCategory = 'ai' | 'research' | 'web' | 'tools';
export type ProjectStatus =
  | 'production'
  | 'in-progress'
  | 'completed'
  | 'research';

export type Project = {
  slug: string;
  featured: boolean;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Presence of `team` shows the team badge and includes the project in the Team filter. */
  team?: { with: Localized };
  title: Localized;
  tagline: Localized;
  summary: Localized;
  role: Localized;
  features?: Localized[];
  engineeringFocus?: Localized[];
  results?: Localized[];
  stack?: string[];
  /** The cover scene drawn for this project; falls back to the category icon. */
  art?: ProjectArtKey;
  diagram?: 'unlearning';
  links: {
    live?: string;
    github?: string;
    writeups?: string;
    caseStudy?: boolean;
  };
};

export type CertificateCategory = 'ai-data' | 'web' | 'programming';

export type Certificate = {
  id: string;
  title: Localized;
  issuer: Localized;
  /** ISO yyyy-mm or yyyy-mm-dd; undated sorts last. */
  date?: string;
  hours?: number;
  category: CertificateCategory;
  image: string;
  file?: string;
  verifyUrl?: string;
  credentialId?: string;
  note?: Localized;
};

export type JourneyStep = {
  id: string;
  tag: Localized;
  title: Localized;
  body: Localized;
};

export type ExpertiseGroup = {
  id: string;
  label: Localized;
  items: string[];
};

export type TeachingCard = {
  id: string;
  doodle: 'matrix' | 'curve' | 'network' | 'atom';
  title: Localized;
  body: Localized;
};

export type ExperienceEntry = {
  id: string;
  role: Localized;
  organization: string;
  type: Localized;
  location: Localized;
  /** Omitted where the dates are not known; nothing is rendered in its place. */
  dates?: Localized;
  body: Localized;
  chips: string[];
};

export type EducationEntry = {
  id: string;
  degree: Localized;
  school: Localized;
  dates: Localized;
  detail: Localized;
};

export type ContactChannel = {
  id: string;
  icon: 'mail' | 'linkedin' | 'github' | 'briefcase' | 'instagram' | 'globe';
  label: Localized;
  value: string;
  href: string;
  copyable?: boolean;
};

export type Stat = {
  id: string;
  value?: string;
  computed?: 'certificateHours' | 'certificateCount' | 'projectCount';
  valueAr?: string;
  label: Localized;
};

export type NoteTag = 'case-study' | 'lesson' | 'research' | 'teaching';

export type NoteMeta = {
  slug: string;
  title: string;
  titleAr: string;
  date: string;
  tag: NoteTag;
  summary: string;
  summaryAr: string;
  lang: 'en' | 'ar' | 'both';
  draft: boolean;
};
