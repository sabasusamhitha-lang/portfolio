import { Award, BookMarked, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_MILESTONES, PROFILE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-indigo-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
            Academic Background
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Education
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Academic Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 glass-surface p-6 sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/15 to-blue-600/15 border border-violet-500/25 text-violet-600 dark:text-violet-400">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                  2025 – 2029
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white text-balance">
                {PROFILE.college}
              </h3>

              <p className="mt-2 text-base font-medium text-violet-700 dark:text-violet-300">
                {PROFILE.degree}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {PROFILE.branch}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 dark:border-indigo-950/80 pt-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <BookMarked className="h-3.5 w-3.5 text-violet-500" />
                  <span>Current Year</span>
                </div>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {PROFILE.currentYear}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Award className="h-3.5 w-3.5 text-blue-500" />
                  <span>First-Year CGPA</span>
                </div>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-white">
                  {PROFILE.firstYearCgpa}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-violet-500" />
                  <span>Graduation</span>
                </div>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-white">
                  {PROFILE.expectedGraduation}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>

          {/* Academic Progression Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 glass-surface p-6 sm:p-8 flex flex-col justify-center"
          >
            <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              Degree Progression
            </h3>
            <div className="mt-6 space-y-6">
              {EDUCATION_MILESTONES.map((item, idx) => (
                <div
                  key={item.stage}
                  className={`relative pl-7 ${
                    idx < EDUCATION_MILESTONES.length - 1 ? 'pb-6' : ''
                  }`}
                >
                  {idx < EDUCATION_MILESTONES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[7px] top-3 bottom-0 w-px bg-slate-200 dark:bg-indigo-900"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                      item.status === 'In Progress'
                        ? 'border-violet-500 bg-violet-500/30'
                        : item.status === 'Completed'
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-slate-400 dark:border-slate-600 bg-transparent'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
                      {item.period}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        item.status === 'In Progress'
                          ? 'font-medium text-violet-600 dark:text-violet-400'
                          : item.status === 'Completed'
                          ? 'font-medium text-blue-600 dark:text-blue-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {item.stage}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
