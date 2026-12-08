import { BookOpen, Code, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  const icons = [BookOpen, Code, MapPin];

  return (
    <section
      id="about"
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
            Introduction
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            About Me
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Narrative prose */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300"
          >
            <p className="text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
              {ABOUT_CONTENT.lead}
            </p>
            {ABOUT_CONTENT.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </motion.div>

          {/* Right column: Clean icon-based information cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {ABOUT_CONTENT.highlights.map((item, idx) => {
              const Icon = icons[idx] ?? BookOpen;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 glass-surface p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-violet-400/70 dark:hover:border-violet-500/60"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/15 to-blue-600/15 border border-violet-500/25 text-violet-600 dark:text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                        {item.label}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-slate-950 dark:text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
