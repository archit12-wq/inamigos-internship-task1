export type SkillCategory = 'Technical' | 'Communication' | 'Leadership';

export type SkillCategoryFilter = 'All' | SkillCategory;

export type ProficiencyLevel = 'Foundational' | 'Proficient' | 'Advanced';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: ProficiencyLevel;
  percentage: number;
  context: string;
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
  evidence: string;
}

export interface ProjectHighlight {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  details: string;
  outcomes: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface ProfileSummaryFact {
  label: string;
  value: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  websiteUrl: string;
}

export interface ProfileData {
  fullName: string;
  roleLine: string;
  headline: string;
  introLead: string;
  portraitUrl: string;
  workspaceImageUrl: string;
  summaryFacts: ProfileSummaryFact[];
  aboutParagraphs: string[];
  education: string;
  languages: string;
  currentFocus: string;
  values: Array<{
    title: string;
    description: string;
  }>;
  skills: SkillItem[];
  strengths: StrengthItem[];
  projects: ProjectHighlight[];
  contact: ContactDetails;
}

export interface ContactFormData {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  senderName?: string;
  senderEmail?: string;
  subject?: string;
  message?: string;
}

export interface SentMessage extends ContactFormData {
  id: string;
  sentAt: string;
}
