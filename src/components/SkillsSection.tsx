import { useState } from 'react';
import {
  SkillCategoryFilter,
  SkillItem,
  StrengthItem,
} from '../types/profile';
import { filterSkillsByCategory } from '../utils/profileLogic';

interface SkillsSectionProps {
  skills: SkillItem[];
  strengths: StrengthItem[];
}

const CATEGORIES: SkillCategoryFilter[] = [
  'All',
  'Technical',
  'Communication',
  'Leadership',
];

export function SkillsSection({ skills, strengths }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<SkillCategoryFilter>('All');

  const visibleSkills = filterSkillsByCategory(skills, selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 lg:py-24 bg-[#F1F3F6] border-t border-[#E5E7EB]"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header and interactive category filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">
              02. Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]"
            >
              Skills & Strengths
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5E7EB] rounded-lg self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#4B5563] hover:text-[#111318] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Skills Grid */}
        {visibleSkills.length === 0 ? (
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 text-center">
            <p className="text-sm text-[#4B5563]">
              No skills listed under {selectedCategory} yet. Use Customize
              Profile to add one.
            </p>
          </div>
        ) : (
          <div
            data-testid="skills-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleSkills.map((skill) => (
              <article
                key={skill.id}
                className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#111318] leading-snug mb-1.5">
                    {skill.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-4">
                    <span>{skill.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{skill.proficiency}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {skill.percentage}%
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {skill.context}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F1F3F6]">
                  <div
                    className="h-1.5 w-full bg-[#ECEFF4] rounded-full overflow-hidden"
                    role="progressbar"
                    aria-label={`${skill.name} proficiency`}
                    aria-valuenow={skill.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full bg-[#1D4ED8] rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, skill.percentage))}%` }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Core Personal Strengths */}
        <div className="mt-16 pt-12 border-t border-[#D8DDE6]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111318]">
              Core Personal Strengths
            </h3>
            <p className="text-sm text-[#4B5563]">
              Everyday habits that guide how I learn, collaborate, and deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {strengths.map((strength, idx) => (
              <div
                key={strength.id}
                className="pt-6 border-t border-[#D8DDE6] flex gap-5"
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[#1D4ED8] shrink-0 pt-0.5">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <div className="space-y-2">
                  <h4 className="text-base font-semibold text-[#111318]">
                    {strength.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {strength.description}
                  </p>
                  {strength.evidence && (
                    <p className="text-xs text-[#6B7280] pt-1">
                      In practice: {strength.evidence}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
