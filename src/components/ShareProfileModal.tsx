import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { ProfileData } from '../types/profile';
import {
  buildLinkedInPost,
  buildProfileSummaryText,
  resolveLiveWebsiteUrl,
} from '../utils/profileLogic';

interface ShareProfileModalProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
}

export function ShareProfileModal({
  isOpen,
  profile,
  onClose,
}: ShareProfileModalProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);

  const liveUrl = resolveLiveWebsiteUrl(
    profile.contact.websiteUrl,
    typeof window !== 'undefined' ? window.location.href : '',
  );

  const [postText, setPostText] = useState(() =>
    buildLinkedInPost(profile, liveUrl),
  );

  useEffect(() => {
    if (isOpen) {
      setPostText(buildLinkedInPost(profile, liveUrl));
    }
  }, [isOpen, profile, liveUrl]);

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

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl);
    } catch {
      // Clipboard fallback for restricted frames
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(postText);
    } catch {
      // Clipboard fallback for restricted frames
    }
    setCopiedPost(true);
    window.setTimeout(() => setCopiedPost(false), 2000);
  };

  const handleDownloadSummary = () => {
    const content = buildProfileSummaryText(profile, liveUrl);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const safeName = profile.fullName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    anchor.href = url;
    anchor.download = `${safeName || 'personal-profile'}-summary.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E5E7EB] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E7EB]">
          <div>
            <h3
              id="share-modal-title"
              className="font-display text-xl font-semibold text-[#111318]"
            >
              Share & Save Your Profile
            </h3>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Copy your live link, draft a LinkedIn post, or export a Drive
              summary.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4B5563] hover:text-[#111318] hover:bg-[#F1F3F6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Live Website URL */}
          <div>
            <label
              htmlFor="share-live-url"
              className="block text-sm font-medium text-[#111318] mb-1.5"
            >
              Live Website Link
            </label>
            <div className="flex gap-2">
              <input
                id="share-live-url"
                type="text"
                readOnly
                value={liveUrl}
                className="flex-1 min-w-0 px-3.5 py-2 text-sm font-mono text-[#374151] bg-[#F8F9FA] border border-[#D1D5DB] rounded-lg"
              />
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedUrl ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Post Draft tagging InAmigos Foundation */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="linkedin-post-draft"
                className="block text-sm font-medium text-[#111318]"
              >
                LinkedIn Post Draft (Tags InAmigos Foundation)
              </label>
              <button
                type="button"
                onClick={handleCopyPost}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedPost ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied Post</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Post Text</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="linkedin-post-draft"
              rows={8}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm leading-relaxed text-[#111318] bg-[#F8F9FA] border border-[#D1D5DB] rounded-lg focus:bg-white focus:border-[#1D4ED8]"
            />
          </div>

          {/* Google Drive Summary Download */}
          <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#4B5563]">
              Keep a clean record of your link and profile details in your
              Google Drive folder.
            </p>
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[#111318] bg-white border border-[#D1D5DB] hover:bg-[#F8F9FA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
              <span>Download Summary (.txt)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
