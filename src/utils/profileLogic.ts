import {
  ContactFormData,
  ContactFormErrors,
  ProfileData,
  SkillCategoryFilter,
  SkillItem,
} from '../types/profile';

export const PROFILE_STORAGE_KEY = 'personal_profile_site_archit_v3';

export function filterSkillsByCategory(
  skills: SkillItem[],
  category: SkillCategoryFilter,
): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = data.senderName.trim();
  const trimmedEmail = data.senderEmail.trim();
  const trimmedSubject = data.subject.trim();
  const trimmedMessage = data.message.trim();

  if (trimmedName.length < 2) {
    errors.senderName = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.senderEmail = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a short subject line.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function validateProfileIdentity(profile: ProfileData): string | null {
  if (profile.fullName.trim().length < 2) {
    return 'Full name must be at least 2 characters long.';
  }
  if (profile.headline.trim().length < 5) {
    return 'Headline must be at least 5 characters long.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(profile.contact.email.trim())) {
    return 'Please provide a valid contact email address.';
  }
  return null;
}

export function mergeStoredProfile(
  rawJson: string | null,
  fallback: ProfileData,
): ProfileData {
  if (!rawJson) {
    return fallback;
  }
  try {
    const parsed = JSON.parse(rawJson) as Partial<ProfileData>;
    if (!parsed || typeof parsed !== 'object') {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      fullName:
        typeof parsed.fullName === 'string' && parsed.fullName.trim().length > 0
          ? parsed.fullName
          : fallback.fullName,
      contact: {
        ...fallback.contact,
        ...(parsed.contact && typeof parsed.contact === 'object'
          ? parsed.contact
          : {}),
      },
      summaryFacts:
        Array.isArray(parsed.summaryFacts) && parsed.summaryFacts.length > 0
          ? parsed.summaryFacts
          : fallback.summaryFacts,
      aboutParagraphs:
        Array.isArray(parsed.aboutParagraphs) && parsed.aboutParagraphs.length > 0
          ? parsed.aboutParagraphs
          : fallback.aboutParagraphs,
      skills:
        Array.isArray(parsed.skills) && parsed.skills.length > 0
          ? parsed.skills
          : fallback.skills,
      strengths:
        Array.isArray(parsed.strengths) && parsed.strengths.length > 0
          ? parsed.strengths
          : fallback.strengths,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : fallback.projects,
    };
  } catch {
    return fallback;
  }
}

export function resolveLiveWebsiteUrl(
  customWebsiteUrl: string,
  currentLocationHref: string,
): string {
  const cleanedCustom = customWebsiteUrl.trim();
  if (cleanedCustom.length > 0) {
    return cleanedCustom;
  }
  return currentLocationHref.split('#')[0];
}

export function buildLinkedInPost(profile: ProfileData, liveUrl: string): string {
  const topSkills = profile.skills
    .slice(0, 3)
    .map((skill) => skill.name)
    .join(', ');

  return [
    `Excited to share my newly published Personal Profile Website!`,
    ``,
    `Built using AI-assisted web publishing tools to present my background, core strengths, and projects in a clean, accessible format—without needing to code everything from scratch.`,
    ``,
    `Highlights on the site:`,
    `- About Me & Journey (${profile.fullName})`,
    `- Key Skills: ${topSkills}`,
    `- Featured Projects & Direct Contact Details`,
    ``,
    `Explore it live here: ${liveUrl}`,
    ``,
    `Grateful to @InAmigos Foundation for this practical learning task and the opportunity to explore modern AI website building.`,
    ``,
    `#PersonalWebsite #AIWebsiteBuilder #InAmigosFoundation #DigitalPortfolio #LearningByDoing`,
  ].join('\n');
}

export function buildProfileSummaryText(
  profile: ProfileData,
  liveUrl: string,
): string {
  const skillLines = profile.skills
    .map((s) => `  - ${s.name} (${s.category}, ${s.proficiency}): ${s.context}`)
    .join('\n');
  const strengthLines = profile.strengths
    .map((s, idx) => `  ${idx + 1}. ${s.title}: ${s.description}`)
    .join('\n');

  return [
    `PERSONAL PROFILE WEBSITE SUMMARY`,
    `================================`,
    `Name: ${profile.fullName}`,
    `Role: ${profile.roleLine}`,
    `Live Website Link: ${liveUrl}`,
    ``,
    `ABOUT ME`,
    `--------`,
    ...profile.aboutParagraphs,
    ``,
    `Education: ${profile.education}`,
    `Languages: ${profile.languages}`,
    ``,
    `SKILLS`,
    `------`,
    skillLines,
    ``,
    `STRENGTHS`,
    `---------`,
    strengthLines,
    ``,
    `CONTACT DETAILS`,
    `---------------`,
    `Email: ${profile.contact.email}`,
    `Phone: ${profile.contact.phone}`,
    `Location: ${profile.contact.location}`,
    `LinkedIn: ${profile.contact.linkedinUrl}`,
  ].join('\n');
}
