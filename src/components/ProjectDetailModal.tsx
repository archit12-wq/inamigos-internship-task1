import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectHighlight } from '../types/profile';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: ProjectHighlight | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E5E7EB] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4B5563] hover:text-[#111318] hover:bg-[#F1F3F6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {project.imageUrl && (
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F1F3F6]">
              <ResilientImage
                src={project.imageUrl}
                alt={project.imageAlt || project.title}
                fallbackTitle={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#111318] mb-3"
            >
              {project.title}
            </h3>
            <p className="text-base leading-relaxed text-[#374151]">
              {project.details}
            </p>
          </div>

          <div className="pt-5 border-t border-[#E5E7EB]">
            <h4 className="text-sm font-semibold text-[#111318] mb-3">
              Key Outcomes
            </h4>
            <ul className="space-y-2.5">
              {project.outcomes.map((outcome, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#4B5563]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#1D4ED8] pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
