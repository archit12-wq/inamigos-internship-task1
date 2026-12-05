import { ProfileData } from '../types/profile';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const quickFacts = [
    { label: 'Education', value: profile.education },
    { label: 'Location', value: profile.contact.location },
    { label: 'Languages', value: profile.languages },
    { label: 'Current Focus', value: profile.currentFocus },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 lg:py-24 bg-white border-t border-[#E5E7EB]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Section heading, candid workspace photo, and quick facts */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                01. Introduction
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]"
              >
                About Me
              </h2>
            </div>

            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F1F3F6]">
              <ResilientImage
                src={profile.workspaceImageUrl}
                alt="Minimalist desk workspace with open notebook and coffee"
                fallbackTitle="Daily Workspace"
                className="w-full h-full object-cover"
              />
            </div>

            <dl className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {quickFacts.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                >
                  <dt className="text-xs font-medium text-[#6B7280] pt-0.5">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm font-medium text-[#111318]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Personal narrative & guiding values */}
          <div className="lg:col-span-7 lg:pt-12">
            <div className="space-y-6 text-base leading-[1.78] text-[#374151] max-w-[65ch]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 pt-10 border-t border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#111318] mb-6">
                How I Approach Work & Collaboration
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {profile.values.map((val, idx) => (
                  <div key={val.title} className="space-y-2">
                    <span className="block font-mono text-xs tabular-nums text-[#6B7280]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <h4 className="text-[15px] font-semibold text-[#111318] leading-snug">
                      {val.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#4B5563]">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
