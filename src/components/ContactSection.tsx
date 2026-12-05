import { FormEvent, RefObject, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Send,
  Share2,
} from 'lucide-react';
import {
  ContactDetails,
  ContactFormData,
  ContactFormErrors,
  SentMessage,
} from '../types/profile';
import {
  hasContactFormErrors,
  validateContactForm,
} from '../utils/profileLogic';

interface ContactSectionProps {
  fullName: string;
  contact: ContactDetails;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onOpenShare: () => void;
}

const INITIAL_FORM: ContactFormData = {
  senderName: '',
  senderEmail: '',
  subject: '',
  message: '',
};

export function ContactSection({
  fullName,
  contact,
  nameInputRef,
  onOpenShare,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [sentMessages, setSentMessages] = useState<SentMessage[]>([]);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (hasContactFormErrors(validationErrors)) {
      setShowSuccessBanner(false);
      return;
    }

    const submitted: SentMessage = {
      id: `msg-${Date.now()}`,
      senderName: formData.senderName.trim(),
      senderEmail: formData.senderEmail.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      sentAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSentMessages((prev) => [submitted, ...prev]);
    setFormData(INITIAL_FORM);
    setErrors({});
    setShowSuccessBanner(true);
  };

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 lg:py-24 bg-[#F8F9FA] border-t border-[#E5E7EB]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                04. Contact Details
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318] mb-4"
              >
                Let’s Connect
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                Open to internship collaborations, community initiatives, and
                conversations around web design and digital storytelling.
              </p>
            </div>

            <dl className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-[#6B7280] mb-0.5">
                    Email
                  </dt>
                  <dd className="text-sm font-medium text-[#111318] truncate">
                    <a
                      href={`mailto:${contact.email}`}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy contact email"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#374151] bg-white border border-[#D1D5DB] rounded-md hover:border-[#9CA3AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#6B7280] mb-0.5">
                  Phone
                </dt>
                <dd className="text-sm font-medium text-[#111318] font-mono tabular-nums">
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#6B7280] mb-0.5">
                  Location
                </dt>
                <dd className="text-sm font-medium text-[#111318]">
                  {contact.location}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#6B7280] mb-2">
                  Social Profiles
                </dt>
                <dd className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#111318]">
                  {contact.linkedinUrl && (
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {contact.githubUrl && (
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </dd>
              </div>
            </dl>

            <div className="p-5 bg-white border border-[#E5E7EB] rounded-xl space-y-3">
              <p className="text-sm font-semibold text-[#111318]">
                Share this Profile Website
              </p>
              <p className="text-xs leading-relaxed text-[#4B5563]">
                Copy the live link, prepare a LinkedIn post tagging InAmigos
                Foundation, or download a profile summary for Google Drive.
              </p>
              <button
                type="button"
                onClick={onOpenShare}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Share & LinkedIn Helper</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#111318] mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-[#4B5563] mb-6">
                Leave a note directly for {fullName}. All fields are required.
              </p>

              {showSuccessBanner && sentMessages[0] && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#166534] flex items-start gap-3"
                >
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold">Message recorded</p>
                    <p className="text-[#166534]/90 mt-0.5">
                      Thanks, {sentMessages[0].senderName}. Your note about “
                      {sentMessages[0].subject}” has been saved below.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#111318] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="senderName"
                      type="text"
                      value={formData.senderName}
                      onChange={(e) => updateField('senderName', e.target.value)}
                      placeholder="Priya Nair"
                      aria-invalid={Boolean(errors.senderName)}
                      aria-describedby={
                        errors.senderName ? 'contact-name-error' : undefined
                      }
                      className={`w-full px-3.5 py-2.5 text-sm text-[#111318] bg-[#F8F9FA] border rounded-lg transition-colors focus:bg-white ${
                        errors.senderName
                          ? 'border-[#DC2626]'
                          : 'border-[#D1D5DB] focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.senderName && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.senderName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#111318] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="senderEmail"
                      type="email"
                      value={formData.senderEmail}
                      onChange={(e) => updateField('senderEmail', e.target.value)}
                      placeholder="priya@example.com"
                      aria-invalid={Boolean(errors.senderEmail)}
                      aria-describedby={
                        errors.senderEmail ? 'contact-email-error' : undefined
                      }
                      className={`w-full px-3.5 py-2.5 text-sm text-[#111318] bg-[#F8F9FA] border rounded-lg transition-colors focus:bg-white ${
                        errors.senderEmail
                          ? 'border-[#DC2626]'
                          : 'border-[#D1D5DB] focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.senderEmail && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.senderEmail}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#111318] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="Collaboration or feedback"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={`w-full px-3.5 py-2.5 text-sm text-[#111318] bg-[#F8F9FA] border rounded-lg transition-colors focus:bg-white ${
                      errors.subject
                        ? 'border-[#DC2626]'
                        : 'border-[#D1D5DB] focus:border-[#1D4ED8]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#111318] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share a quick note about your project, question, or opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`w-full px-3.5 py-2.5 text-sm text-[#111318] bg-[#F8F9FA] border rounded-lg transition-colors focus:bg-white resize-y ${
                      errors.message
                        ? 'border-[#DC2626]'
                        : 'border-[#D1D5DB] focus:border-[#1D4ED8]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <span className="text-xs text-[#6B7280]">
                    Typically replies within 24 hours
                  </span>
                </div>
              </form>

              {sentMessages.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
                  <h4 className="text-xs font-semibold text-[#4B5563] mb-3">
                    Sent in This Session ({sentMessages.length})
                  </h4>
                  <ul className="divide-y divide-[#F1F3F6]">
                    {sentMessages.map((item) => (
                      <li key={item.id} className="py-3 text-sm">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-[#111318]">
                            {item.subject}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-[#6B7280]">
                            {item.sentAt}
                          </span>
                        </div>
                        <p className="text-xs text-[#4B5563] mt-0.5">
                          From {item.senderName} ({item.senderEmail})
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
