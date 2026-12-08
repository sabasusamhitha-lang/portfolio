import {
  Blocks,
  Braces,
  Code2,
  Compass,
  Cpu,
  FileCode2,
  Lightbulb,
  MessageSquare,
  Palette,
  Terminal,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  AREAS_OF_INTEREST,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
  type SkillItem,
} from '../data/portfolioData';

type SkillFilter = 'All' | 'Programming' | 'Web Technologies' | 'Project Technologies';

const FILTER_OPTIONS: SkillFilter[] = [
  'All',
  'Programming',
  'Web Technologies',
  'Project Technologies',
];

const SKILL_ICONS: Record<string, typeof Code2> = {
  java: Terminal,
  html: FileCode2,
  css: Palette,
  react: Blocks,
  typescript: Braces,
  javascript: Code2,
};

const SOFT_SKILL_ICONS: Record<string, typeof Users> = {
  teamwork: Users,
  communication: MessageSquare,
  'problem-solving': Lightbulb,
};

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('All');
  const [selectedInterestId, setSelectedInterestId] = useState<string>(AREAS_OF_INTEREST[0].id);

  const filteredSkills: SkillItem[] =
    filter === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === filter);

  const selectedInterest =
    AREAS_OF_INTEREST.find((item) => item.id === selectedInterestId) ?? AREAS_OF_INTEREST[0];

  const jumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-indigo-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Technical Skills Header & Interactive Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
              Capabilities &amp; Foundations
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              Technical Skills
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Programming foundations, core web technologies, and technologies applied in the StudyLedger project.
            </p>
          </motion.div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-slate-100/80 dark:bg-[#0B1024] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical Skills Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] ?? Cpu;
            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 glass-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-violet-400/70 dark:hover:border-violet-500/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/15 to-blue-600/15 border border-violet-500/25 text-violet-600 dark:text-violet-400 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {skill.category}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    {skill.name}
                  </h3>
                  <span
                    className={`text-xs font-medium ${
                      skill.category === 'Programming'
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-violet-600 dark:text-violet-400'
                    }`}
                  >
                    {skill.note}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.context}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Soft Skills & Areas of Interest */}
        <div className="mt-16 pt-14 border-t border-slate-200 dark:border-indigo-950/80 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Soft Skills */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Soft Skills
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Interpersonal strengths supporting collaborative engineering and learning.
            </p>

            <div className="mt-6 space-y-4">
              {SOFT_SKILLS.map((soft, idx) => {
                const Icon = SOFT_SKILL_ICONS[soft.id] ?? Users;
                return (
                  <motion.div
                    key={soft.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-white/85 dark:bg-[#0B1024]/90 p-5 transition-colors duration-200 hover:border-blue-400/70 dark:hover:border-blue-500/60"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                          {soft.name}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {soft.summary}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Areas of Interest */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Areas of Interest
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Select any focus area to view how I pursue it across my studies and projects.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AREAS_OF_INTEREST.map((interest) => {
                  const isSelected = interest.id === selectedInterestId;
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => setSelectedInterestId(interest.id)}
                      className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 cursor-pointer ${
                        isSelected
                          ? 'border-violet-500 bg-violet-600/10 dark:bg-violet-500/15 text-slate-950 dark:text-white'
                          : 'border-slate-200 dark:border-indigo-900/70 bg-white/80 dark:bg-[#0B1024]/80 text-slate-700 dark:text-slate-300 hover:border-violet-400/60 dark:hover:border-violet-500/50'
                      }`}
                    >
                      <Compass
                        className={`h-4 w-4 shrink-0 ${
                          isSelected
                            ? 'text-violet-600 dark:text-violet-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      />
                      <span className="text-sm font-medium">{interest.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-slate-100/70 dark:bg-[#0D132B]/90 p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
                  {selectedInterest.label}
                </p>
                <button
                  type="button"
                  onClick={() => jumpToSection(selectedInterest.relatedSection)}
                  className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View related section
                </button>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedInterest.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
