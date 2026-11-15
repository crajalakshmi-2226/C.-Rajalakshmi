import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { INTERESTS, LANGUAGES, PROFILE } from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioFilters';
import { SectionDivider } from './SectionDivider';

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const { sectionRef: interestsRef, inView: interestsInView } = useSectionInView(0.1);
  const { sectionRef: contactRef, inView: contactInView } = useSectionInView(0.1);
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoDraftHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
  )}&body=${encodeURIComponent(
    `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
  )}`;

  return (
    <>
      {/* Languages & Interests Section */}
      <section
        ref={interestsRef}
        id="interests"
        data-inview={interestsInView ? 'true' : 'false'}
        className="relative z-10 snap-start scroll-mt-[72px] py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Languages */}
            <div className="lg:col-span-5">
              <div
                className={
                  interestsInView
                    ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                    : 'opacity-0 translate-y-4'
                }
              >
                <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                  08 · Languages
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                  Communication
                </h2>
              </div>
              <div className="mt-6 space-y-4">
                {LANGUAGES.map((item, idx) => (
                  <div
                    key={item.language}
                    style={{ animationDelay: `${80 + idx * 70}ms` }}
                    className={`${
                      interestsInView
                        ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                        : 'opacity-0'
                    } flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0B10] px-5 py-4`}
                  >
                    <span className="inline-flex items-center gap-3 font-medium text-white">
                      <Globe className="h-4 w-4 text-purple-400" aria-hidden="true" />
                      <span>{item.language}</span>
                    </span>
                    <span className="font-mono text-xs text-purple-300">
                      {item.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="lg:col-span-7">
              <div
                className={
                  interestsInView
                    ? 'animate-[fadeUp_550ms_60ms_cubic-bezier(0.16,1,0.3,1)_both]'
                    : 'opacity-0 translate-y-4'
                }
              >
                <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                  09 · Interests &amp; Focus
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                  Areas of Exploration
                </h2>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {INTERESTS.map((interest, idx) => (
                  <div
                    key={interest}
                    style={{ animationDelay: `${100 + idx * 55}ms` }}
                    className={`${
                      interestsInView
                        ? 'animate-[optionReveal_440ms_cubic-bezier(0.16,1,0.3,1)_both]'
                        : 'opacity-0'
                    } flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0B0B10] px-5 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/35`}
                  >
                    <span className="font-mono text-xs text-purple-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Contact Section */}
      <section
        ref={contactRef}
        id="contact"
        data-inview={contactInView ? 'true' : 'false'}
        className="relative z-10 snap-start scroll-mt-[72px] py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Closing Callout */}
            <div
              className={`flex flex-col justify-between lg:col-span-5 ${
                contactInView
                  ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              <div>
                <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
                  10 · Contact
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  Let&apos;s Build Something Intelligent Together.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  Open to AI &amp; Data Science internships, collaborative hackathons, and full-stack AI engineering opportunities.
                </p>

                <div className="mt-8 space-y-4">
                  <div
                    style={{ animationDelay: '100ms' }}
                    className={`${
                      contactInView
                        ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                        : 'opacity-0'
                    } flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4`}
                  >
                    <div className="min-w-0">
                      <span className="block text-xs text-zinc-500 uppercase">
                        Email
                      </span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-white hover:text-purple-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-purple-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-purple-300" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div
                    style={{ animationDelay: '165ms' }}
                    className={`${
                      contactInView
                        ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                        : 'opacity-0'
                    } flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4`}
                  >
                    <MapPin className="h-5 w-5 shrink-0 text-purple-400" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-zinc-500 uppercase">
                        Location
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-white">
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  style={{ animationDelay: '220ms' }}
                  className={`${
                    contactInView
                      ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_22px_-6px_rgba(168,85,247,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-500 active:scale-[0.98]`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ animationDelay: '285ms' }}
                  className={`group ${
                    contactInView
                      ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-purple-500/40 bg-gradient-to-br from-[#13111C] to-[#0A0A0F] px-5 py-2.5 text-base font-bold text-white shadow-[0_0_22px_-8px_rgba(168,85,247,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/85 hover:shadow-[0_0_28px_-4px_rgba(192,132,252,0.7)] active:scale-[0.98]`}
                >
                  <Github className="h-5 w-5 text-purple-300 group-hover:text-white" aria-hidden="true" />
                  <span className="font-display">GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ animationDelay: '350ms' }}
                  className={`group ${
                    contactInView
                      ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-fuchsia-500/40 bg-gradient-to-br from-[#16101E] to-[#0A0A0F] px-5 py-2.5 text-base font-bold text-white shadow-[0_0_22px_-8px_rgba(217,70,239,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:border-fuchsia-400/85 hover:shadow-[0_0_28px_-4px_rgba(232,121,249,0.7)] active:scale-[0.98]`}
                >
                  <Linkedin className="h-5 w-5 text-fuchsia-300 group-hover:text-white" aria-hidden="true" />
                  <span className="font-display">LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-fuchsia-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Contact Form */}
            <div
              className={`lg:col-span-7 ${
                contactInView
                  ? 'animate-[fadeUp_550ms_90ms_cubic-bezier(0.16,1,0.3,1)_both]'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B10] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-purple-500/40 bg-purple-500/15 text-purple-300">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      Message Prepared for {PROFILE.name}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-300">
                      Thank you, {form.name}. Your inquiry has been validated and is ready to send directly via your mail client or keep on record.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoDraftHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_FORM);
                          setSubmitted(false);
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-purple-400"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Alex Morgan"
                          className="mt-2 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-purple-400 focus:outline-none"
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1.5 text-xs text-fuchsia-300">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="mt-2 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-purple-400 focus:outline-none"
                        />
                        {errors.email && (
                          <p role="alert" className="mt-1.5 text-xs text-fuchsia-300">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Subject (Optional)
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="AI Collaboration / Internship Opportunity"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-purple-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share details about your project, role, or collaboration idea..."
                        className="mt-2 w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-purple-400 focus:outline-none"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1.5 text-xs text-fuchsia-300">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      style={{ animationDelay: '180ms' }}
                      className={`${
                        contactInView
                          ? 'animate-[optionReveal_460ms_cubic-bezier(0.16,1,0.3,1)_both]'
                          : 'opacity-0'
                      } inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-500 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <SectionDivider />
      <footer className="relative z-10 bg-[#050507]/80 py-8 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#top" className="transition-colors hover:text-zinc-200">
              Back to Top
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
