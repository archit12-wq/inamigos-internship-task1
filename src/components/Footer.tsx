interface FooterProps {
  fullName: string;
  onOpenEditor: () => void;
  onOpenShare: () => void;
}

export function Footer({ fullName, onOpenEditor, onOpenShare }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E5E7EB]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#4B5563]">
        <p className="whitespace-nowrap">
          © 2026 <span className="font-medium text-[#111318]">{fullName}</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#about"
            className="hover:text-[#111318] transition-colors whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-[#111318] transition-colors whitespace-nowrap"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="hover:text-[#111318] transition-colors whitespace-nowrap"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={onOpenEditor}
            className="text-[#111318] font-medium hover:text-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
          >
            Customize Profile
          </button>
          <button
            type="button"
            onClick={onOpenShare}
            className="text-[#1D4ED8] font-medium hover:text-[#1E40AF] transition-colors whitespace-nowrap cursor-pointer"
          >
            Share on LinkedIn
          </button>
        </div>
      </div>
    </footer>
  );
}
