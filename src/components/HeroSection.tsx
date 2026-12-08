import {
  ArrowDownRight,
  Code2,
  Download,
  FolderGit2,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadResume: () => void;
  downloadingResume: boolean;
  resumeMessage: string | null;
}

export function HeroSection({
  onDownloadResume,
  downloadingResume,
  resumeMessage,
}: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-200/80 dark:border-indigo-950/60"
    >
      {/* Subtle CSS ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-0 h-[420px] w-[420px] rounded-full bg-violet-600/12 dark:bg-violet-600/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-32 h-[340px] w-[340px] rounded-full bg-blue-600/10 dark:bg-blue-600/14 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typographic introduction and primary actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm sm:text-base font-medium text-violet-600 dark:text-violet-400 tracking-wide">
              Hello, I&apos;m
            </p>

            <h1 className="mt-2 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white text-balance">
              {PROFILE.fullName}
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-medium text-blue-600 dark:text-blue-400">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE.heroIntro}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-blue-500 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={downloadingResume}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 dark:border-indigo-800/80 bg-white/80 dark:bg-[#0D1328]/90 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:opacity-60 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>{downloadingResume ? 'Preparing PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-transparent bg-slate-200/70 dark:bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {resumeMessage && (
              <p
                role="status"
                className="mt-3 text-xs font-medium text-violet-700 dark:text-violet-300"
              >
                {resumeMessage}
              </p>
            )}

            {/* Social Profile Links */}
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="font-medium text-slate-500 dark:text-slate-400">Connect:</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Sabasu Laxmi Gnana Samhitha on GitHub"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-indigo-900/70 bg-white/70 dark:bg-[#0B1024] px-3.5 py-2 text-slate-700 dark:text-slate-200 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Github className="h-4 w-4" />
                <span className="font-medium whitespace-nowrap">GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Sabasu Laxmi Gnana Samhitha on LinkedIn"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-indigo-900/70 bg-white/70 dark:bg-[#0B1024] px-3.5 py-2 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Linkedin className="h-4 w-4" />
                <span className="font-medium whitespace-nowrap">LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Clean typographic & icon-based Profile Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 glass-surface p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-xl shadow-indigo-950/10">
              {/* Subtle CSS gradient surface sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/8 via-transparent to-blue-600/8"
              />

              <div className="relative space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 dark:border-indigo-950/80 pb-4">
                  <div>
                    <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                      Profile Snapshot
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-950 dark:text-white">
                      Undergraduate Overview
                    </h2>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/15 to-blue-600/15 border border-violet-500/25 text-violet-600 dark:text-violet-400">
                    <Code2 className="h-5 w-5" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Academic Program
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {PROFILE.degree} in {PROFILE.branch}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {PROFILE.college}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Core Technologies
                      </p>
                      <p className="mt-0.5 font-mono text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
                        Java (Beginner) · HTML · CSS · React · TypeScript · JavaScript
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                      <FolderGit2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Featured Work
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                        StudyLedger Task Planner · SOS Risk Management Plan
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 pt-4 border-t border-slate-200/80 dark:border-indigo-950/80 flex items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                  <span>{PROFILE.location}</span>
                </span>
                <span className="font-mono tabular-nums font-medium text-violet-600 dark:text-violet-400">
                  Class of {PROFILE.expectedGraduation}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width summary strip below hero split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-200 dark:border-indigo-950/80 pt-8">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Institution</p>
            <p className="mt-1 font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
              BVRIT Hyderabad
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Program &amp; Year</p>
            <p className="mt-1 font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
              B.Tech CSE · 2nd Year
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">First-Year CGPA</p>
            <p className="mt-1 font-mono text-sm sm:text-base font-semibold tabular-nums text-violet-600 dark:text-violet-400">
              {PROFILE.firstYearCgpa}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Expected Graduation</p>
            <p className="mt-1 font-mono text-sm sm:text-base font-semibold tabular-nums text-blue-600 dark:text-blue-400">
              {PROFILE.expectedGraduation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
