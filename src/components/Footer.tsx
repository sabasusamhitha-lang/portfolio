import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  showBackToTop: boolean;
}

export function Footer({ showBackToTop }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-slate-200/80 dark:border-indigo-950/70 bg-white/70 dark:bg-[#040610] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.title} · {PROFILE.college} · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Sabasu Laxmi Gnana Samhitha"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-indigo-900/70 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-indigo-900/70 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-indigo-900/70 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/25 hover:from-violet-500 hover:to-blue-500 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
