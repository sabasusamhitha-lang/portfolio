import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [draftPrepared, setDraftPrepared] = useState(false);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setDraftPrepared(false);
      return;
    }

    const bodyText = `Hi Sabasu,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()} (${form.email.trim()})`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setDraftPrepared(true);
    window.location.href = mailtoUrl;
  };

  const copyFormattedDraft = () => {
    const formatted = `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
    handleCopy('draft', formatted);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
            Get in Touch
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.contactIntro}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email */}
            <div className="rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-600/10 text-violet-600 dark:text-violet-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-indigo-900 text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300 transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="block font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-indigo-900 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* GitHub */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 p-5 flex items-center justify-between gap-4 hover:border-violet-400 dark:hover:border-violet-500/70 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-800 dark:text-slate-200">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">GitHub</p>
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    github.com/sabasusamhitha-lang
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-violet-500" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 p-5 flex items-center justify-between gap-4 hover:border-blue-400 dark:hover:border-blue-500/70 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">LinkedIn</p>
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Laxmi Gnana Samhitha Sabasu
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-500" />
            </a>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/90 dark:bg-[#0B1024]/90 glass-surface p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-indigo-900 bg-white dark:bg-[#060916] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-indigo-900 bg-white dark:bg-[#060916] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Project collaboration, hackathon, or inquiry"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-indigo-900 bg-white dark:bg-[#060916] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-indigo-900 bg-white dark:bg-[#060916] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Submitting opens your email client addressed to{' '}
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {PROFILE.email}
                  </span>
                  .
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-blue-500 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>

              {draftPrepared && (
                <div
                  role="status"
                  className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/80 dark:bg-blue-950/30 p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-200 flex flex-wrap items-center justify-between gap-3"
                >
                  <span>
                    Email draft prepared for your mail app. If your browser didn&apos;t open a mail client, copy the message directly below.
                  </span>
                  <button
                    type="button"
                    onClick={copyFormattedDraft}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 dark:border-blue-800 bg-white dark:bg-[#0B1024] px-3 py-1.5 font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors cursor-pointer"
                  >
                    {copiedField === 'draft' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
