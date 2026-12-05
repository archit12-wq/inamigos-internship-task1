import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ShareProfileModal } from './components/ShareProfileModal';
import { SkillsSection } from './components/SkillsSection';
import { DEFAULT_PROFILE } from './data/defaultProfile';
import { ProfileData, ProjectHighlight } from './types/profile';
import {
  mergeStoredProfile,
  PROFILE_STORAGE_KEY,
} from './utils/profileLogic';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    if (typeof window === 'undefined') {
      return DEFAULT_PROFILE;
    }
    return mergeStoredProfile(
      window.localStorage.getItem(PROFILE_STORAGE_KEY),
      DEFAULT_PROFILE,
    );
  });

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectHighlight | null>(null);

  const contactNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.title = `${profile.fullName} — Personal Profile Website`;
  }, [profile.fullName]);

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota exceptions cleanly
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        contactNameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111318]">
      <Header fullName={profile.fullName} onContactClick={scrollToContact} />

      <main className="flex-1">
        <HeroSection
          profile={profile}
          onContactClick={scrollToContact}
          onOpenEditor={() => setIsEditorOpen(true)}
          onOpenShare={() => setIsShareOpen(true)}
        />

        <AboutSection profile={profile} />

        <SkillsSection skills={profile.skills} strengths={profile.strengths} />

        <HighlightsSection
          projects={profile.projects}
          onSelectProject={setSelectedProject}
        />

        <ContactSection
          fullName={profile.fullName}
          contact={profile.contact}
          nameInputRef={contactNameInputRef}
          onOpenShare={() => setIsShareOpen(true)}
        />
      </main>

      <Footer
        fullName={profile.fullName}
        onOpenEditor={() => setIsEditorOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ShareProfileModal
        isOpen={isShareOpen}
        profile={profile}
        onClose={() => setIsShareOpen(false)}
      />

      <ProfileEditorDrawer
        isOpen={isEditorOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
        onClose={() => setIsEditorOpen(false)}
      />
    </div>
  );
}
