import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_PORTRAIT_URL } from '../data/defaultProfile';
import {
  ProficiencyLevel,
  ProfileData,
  SkillCategory,
  SkillItem,
} from '../types/profile';
import { validateProfileIdentity } from '../utils/profileLogic';

interface ProfileEditorDrawerProps {
  isOpen: boolean;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
  onClose: () => void;
}

type EditorTab = 'identity' | 'skills' | 'contact';

export function ProfileEditorDrawer({
  isOpen,
  profile,
  onSave,
  onReset,
  onClose,
}: ProfileEditorDrawerProps) {
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [activeTab, setActiveTab] = useState<EditorTab>('identity');
  const [formError, setFormError] = useState<string | null>(null);

  // New skill inline builder state
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] =
    useState<SkillCategory>('Technical');
  const [newSkillProficiency, setNewSkillProficiency] =
    useState<ProficiencyLevel>('Proficient');
  const [newSkillContext, setNewSkillContext] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
      setFormError(null);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePortraitUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, portraitUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSkill = () => {
    const trimmedName = newSkillName.trim();
    if (trimmedName.length < 2) {
      setFormError('Enter a skill name (at least 2 characters) to add it.');
      return;
    }
    const percentageMap: Record<ProficiencyLevel, number> = {
      Foundational: 70,
      Proficient: 84,
      Advanced: 92,
    };
    const nextSkill: SkillItem = {
      id: `skill-${Date.now()}`,
      name: trimmedName,
      category: newSkillCategory,
      proficiency: newSkillProficiency,
      percentage: percentageMap[newSkillProficiency],
      context:
        newSkillContext.trim() ||
        'Applied across personal projects and community work.',
    };
    setDraft((prev) => ({
      ...prev,
      skills: [...prev.skills, nextSkill],
    }));
    setNewSkillName('');
    setNewSkillContext('');
    setFormError(null);
  };

  const handleRemoveSkill = (skillId: string) => {
    setDraft((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== skillId),
    }));
  };

  const handleSaveSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errorMessage = validateProfileIdentity(draft);
    if (errorMessage) {
      setFormError(errorMessage);
      return;
    }
    onSave({
      ...draft,
      fullName: draft.fullName.trim(),
      roleLine: draft.roleLine.trim(),
      headline: draft.headline.trim(),
      introLead: draft.introLead.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111318]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-white border-l border-[#E5E7EB] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between gap-4">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-xl font-semibold text-[#111318]"
            >
              Customize Profile
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Personalize your name, story, skills, and contact details without
              coding.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4B5563] hover:text-[#111318] hover:bg-[#F1F3F6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Profile editor sections"
          className="px-6 pt-3 pb-2 border-b border-[#E5E7EB] flex items-center gap-2 bg-[#F8F9FA]"
        >
          {(
            [
              { id: 'identity', label: 'Identity & About' },
              { id: 'skills', label: 'Skills & Strengths' },
              { id: 'contact', label: 'Contact & Links' },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#1D4ED8] border border-[#E5E7EB]'
                    : 'text-[#4B5563] hover:text-[#111318]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Form Body */}
        <form
          id="profile-editor-form"
          onSubmit={handleSaveSubmit}
          className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          {formError && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-xs font-medium flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {activeTab === 'identity' && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="edit-full-name"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Your Full Name
                </label>
                <input
                  id="edit-full-name"
                  type="text"
                  value={draft.fullName}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-role-line"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Short Role & Location Line
                </label>
                <input
                  id="edit-role-line"
                  type="text"
                  value={draft.roleLine}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, roleLine: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-headline"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Hero Headline
                </label>
                <input
                  id="edit-headline"
                  type="text"
                  value={draft.headline}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, headline: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-intro-lead"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Short Hero Introduction
                </label>
                <textarea
                  id="edit-intro-lead"
                  rows={3}
                  value={draft.introLead}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, introLead: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#374151] mb-1.5">
                  Portrait Photo
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#111318] bg-[#F8F9FA] border border-[#D1D5DB] rounded-lg hover:bg-[#F1F3F6] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePortraitUpload}
                      className="sr-only"
                    />
                  </label>
                  {draft.portraitUrl !== DEFAULT_PORTRAIT_URL && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          portraitUrl: DEFAULT_PORTRAIT_URL,
                        }))
                      }
                      className="text-xs font-medium text-[#4B5563] hover:text-[#111318] cursor-pointer"
                    >
                      Restore Default Portrait
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-about-bio"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  About Me (separate paragraphs with a blank line)
                </label>
                <textarea
                  id="edit-about-bio"
                  rows={6}
                  value={draft.aboutParagraphs.join('\n\n')}
                  onChange={(e) => {
                    const paragraphs = e.target.value
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter((p) => p.length > 0);
                    setDraft((prev) => ({
                      ...prev,
                      aboutParagraphs:
                        paragraphs.length > 0 ? paragraphs : [''],
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-education"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Education
                  </label>
                  <input
                    id="edit-education"
                    type="text"
                    value={draft.education}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        education: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-languages"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Languages
                  </label>
                  <input
                    id="edit-languages"
                    type="text"
                    value={draft.languages}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        languages: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {/* Add a new skill */}
              <div className="p-4 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl space-y-3">
                <p className="text-xs font-semibold text-[#111318]">
                  Add a New Skill
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="new-skill-name"
                      className="block text-xs text-[#4B5563] mb-1"
                    >
                      Skill Name
                    </label>
                    <input
                      id="new-skill-name"
                      type="text"
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      placeholder="e.g., Figma Prototyping"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="new-skill-category"
                      className="block text-xs text-[#4B5563] mb-1"
                    >
                      Category
                    </label>
                    <select
                      id="new-skill-category"
                      value={newSkillCategory}
                      onChange={(e) =>
                        setNewSkillCategory(e.target.value as SkillCategory)
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                    >
                      <option value="Technical">Technical</option>
                      <option value="Communication">Communication</option>
                      <option value="Leadership">Leadership</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="new-skill-level"
                      className="block text-xs text-[#4B5563] mb-1"
                    >
                      Level
                    </label>
                    <select
                      id="new-skill-level"
                      value={newSkillProficiency}
                      onChange={(e) =>
                        setNewSkillProficiency(
                          e.target.value as ProficiencyLevel,
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                    >
                      <option value="Foundational">Foundational</option>
                      <option value="Proficient">Proficient</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="new-skill-context"
                      className="block text-xs text-[#4B5563] mb-1"
                    >
                      How You Use It
                    </label>
                    <input
                      id="new-skill-context"
                      type="text"
                      value={newSkillContext}
                      onChange={(e) => setNewSkillContext(e.target.value)}
                      placeholder="Short real-world example"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Skill</span>
                </button>
              </div>

              {/* Current skills list */}
              <div>
                <p className="text-xs font-semibold text-[#374151] mb-2">
                  Current Skills ({draft.skills.length})
                </p>
                <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                  {draft.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#111318] truncate">
                          {skill.name}
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          {skill.category} · {skill.proficiency}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill.id)}
                        aria-label={`Remove skill ${skill.name}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#6B7280] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="edit-email"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Contact Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-phone"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="edit-phone"
                  type="text"
                  value={draft.contact.phone}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, phone: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-location"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  City / Location
                </label>
                <input
                  id="edit-location"
                  type="text"
                  value={draft.contact.location}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, location: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-linkedin"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  LinkedIn Profile URL
                </label>
                <input
                  id="edit-linkedin"
                  type="url"
                  value={draft.contact.linkedinUrl}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, linkedinUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-github"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  GitHub / Portfolio Link
                </label>
                <input
                  id="edit-github"
                  type="url"
                  value={draft.contact.githubUrl}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, githubUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-live-url"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Published Website URL (optional override for LinkedIn post)
                </label>
                <input
                  id="edit-live-url"
                  type="url"
                  value={draft.contact.websiteUrl}
                  placeholder="Leave blank to use current live page URL"
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, websiteUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm border border-[#D1D5DB] rounded-lg focus:border-[#1D4ED8]"
                />
              </div>
            </div>
          )}
        </form>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t border-[#E5E7EB] bg-[#F8F9FA] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#DC2626] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#374151] bg-white border border-[#D1D5DB] rounded-lg hover:bg-[#F1F3F6] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="profile-editor-form"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
