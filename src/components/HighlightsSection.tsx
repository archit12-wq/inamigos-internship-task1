import { ArrowUpRight } from 'lucide-react';
import { ProjectHighlight } from '../types/profile';
import { ResilientImage } from './ResilientImage';

interface HighlightsSectionProps {
  projects: ProjectHighlight[];
  onSelectProject: (project: ProjectHighlight) => void;
}

export function HighlightsSection({
  projects,
  onSelectProject,
}: HighlightsSectionProps) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="py-16 lg:py-24 bg-white border-t border-[#E5E7EB]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">
              03. Selected Work
            </p>
            <h2
              id="highlights-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]"
            >
              Project Highlights
            </h2>
          </div>
          <p className="text-sm text-[#4B5563] max-w-md">
            Practical initiatives where communication, design structure, and
            community collaboration come together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#CBD5E1]"
            >
              <div>
                {project.imageUrl ? (
                  <div className="aspect-[4/3] overflow-hidden bg-[#ECEFF4] border-b border-[#E5E7EB]">
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.imageAlt || project.title}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] p-6 bg-[#111318] text-white flex flex-col justify-between border-b border-[#E5E7EB]">
                    <span className="font-mono text-xs tabular-nums text-[#9CA3AF]">
                      {String(index + 1).padStart(2, '0')} / {project.year}
                    </span>
                    <div>
                      <p className="font-display text-3xl font-semibold tracking-tight tabular-nums text-white mb-1">
                        60+ Peers
                      </p>
                      <p className="text-xs text-[#D1D5DB] leading-relaxed">
                        Mentored across three hands-on campus digital portfolio
                        workshops · 94% published within 48 hours
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#111318] leading-snug mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[#4B5563] mb-3">
                    {project.role}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Read details for ${project.title}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
