import { ArrowDownRight, Pencil, Share2 } from 'lucide-react';
import { ProfileData } from '../types/profile';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  profile: ProfileData;
  onContactClick: () => void;
  onOpenEditor: () => void;
  onOpenShare: () => void;
}

export function HeroSection({
  profile,
  onContactClick,
  onOpenEditor,
  onOpenShare,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-7 pb-12 lg:pt-14 lg:pb-18">
      <div className="max-w-6xl mx-auto px-6">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center py-1 lg:py-4">
            <div>
              <p className="text-sm font-medium text-[#4B5563] mb-4">
                {profile.roleLine}
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.6vw,4.1rem)] font-semibold leading-[1.08] tracking-tight text-[#111318] mb-5">
                {profile.fullName}
              </h1>

              <p className="text-xl sm:text-2xl font-normal leading-snug text-[#1F2937] max-w-xl text-balance mb-5">
                {profile.headline}
              </p>

              <p className="text-base leading-[1.7] text-[#4B5563] max-w-xl">
                {profile.introLead}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#111318] bg-white border border-[#D1D5DB] rounded-lg hover:border-[#9CA3AF] hover:bg-[#F9FAFB] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Pencil className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                <span>Customize Profile</span>
              </button>

              <button
                type="button"
                onClick={onOpenShare}
                className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-[#4B5563] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Share Link</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#ECEFF4]">
              <ResilientImage
                src={profile.portraitUrl}
                alt={`Editorial portrait of ${profile.fullName}`}
                fallbackTitle={profile.fullName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below the hero split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {profile.summaryFacts.map((fact, index) => (
            <div key={fact.label} className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span className="font-mono tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{fact.label}</span>
              </div>
              <p className="text-[15px] font-semibold text-[#111318] leading-snug">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
