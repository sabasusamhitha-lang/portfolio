import {
  AlertTriangle,
  BatteryCharging,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  Github,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { SOS_RISK_PROJECT, STUDY_LEDGER_PROJECT } from '../data/portfolioData';

type TaskStatusFilter = 'All' | 'Pending' | 'Completed' | 'Overdue';

interface SampleTask {
  id: string;
  title: string;
  subject: string;
  priority: 'High' | 'Medium';
  status: 'Pending' | 'Completed' | 'Overdue';
  deadline: string;
}

const SAMPLE_TASKS: SampleTask[] = [
  {
    id: 't1',
    title: 'Java OOP Lab Assignment',
    subject: 'Core Java',
    priority: 'High',
    status: 'Pending',
    deadline: '06:30 PM',
  },
  {
    id: 't2',
    title: 'Responsive CSS Grid Practice',
    subject: 'Web Tech',
    priority: 'Medium',
    status: 'Completed',
    deadline: '11:00 AM',
  },
  {
    id: 't3',
    title: 'Discrete Math Problem Set',
    subject: 'Mathematics',
    priority: 'High',
    status: 'Overdue',
    deadline: '09:00 AM',
  },
];

const RISK_ICONS: Record<string, typeof ShieldAlert> = {
  'alert-delivery': AlertTriangle,
  'gps-accuracy': MapPin,
  'data-privacy': ShieldCheck,
  'services-integration': ShieldAlert,
  'false-alarms': FileCheck2,
  'offline-battery': WifiOff,
};

export function ProjectsSection() {
  // Interactive StudyLedger preview state
  const [taskFilter, setTaskFilter] = useState<TaskStatusFilter>('All');
  const [sampleTasks, setSampleTasks] = useState<SampleTask[]>(SAMPLE_TASKS);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Interactive SOS Risk Management Plan preview state
  const [selectedRiskId, setSelectedRiskId] = useState<string>(SOS_RISK_PROJECT.majorRisks[0].id);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const toggleSampleTask = (id: string) => {
    setSampleTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' }
          : task
      )
    );
  };

  const visibleTasks =
    taskFilter === 'All'
      ? sampleTasks
      : sampleTasks.filter((task) => task.status === taskFilter);

  const activeRisk =
    SOS_RISK_PROJECT.majorRisks.find((r) => r.id === selectedRiskId) ??
    SOS_RISK_PROJECT.majorRisks[0];

  return (
    <section
      id="projects"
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
            Featured Work
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Practical software development and structured software risk management work.
          </p>
        </motion.div>

        <div className="mt-12 space-y-12">
          {/* PROJECT 01: StudyLedger – Student Task Planner */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/90 dark:bg-[#0B1024]/90 glass-surface p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Project details */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-violet-600 dark:text-violet-400">
                    Project {STUDY_LEDGER_PROJECT.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{STUDY_LEDGER_PROJECT.category}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white text-balance">
                  {STUDY_LEDGER_PROJECT.name}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {STUDY_LEDGER_PROJECT.description}
                </p>

                <h4 className="mt-6 font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Key Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {STUDY_LEDGER_PROJECT.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-indigo-950/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400 mr-2">Technologies:</span>
                    <span>{STUDY_LEDGER_PROJECT.technologies.join(' · ')}</span>
                  </div>

                  <a
                    href={STUDY_LEDGER_PROJECT.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:from-violet-500 hover:to-blue-500 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <Github className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right: Interactive Dashboard-Style Preview */}
              <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-slate-50 dark:bg-[#070B1A] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-indigo-950/80 pb-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Interactive StudyLedger Preview
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Filter tasks, toggle status, or test the study timer
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                    <CalendarDays className="h-4 w-4" />
                    <span>12h AM/PM Deadlines</span>
                  </div>
                </div>

                {/* Task Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter sample StudyLedger tasks"
                  className="mt-4 flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-[#0D132B] p-1"
                >
                  {(['All', 'Pending', 'Completed', 'Overdue'] as TaskStatusFilter[]).map(
                    (status) => {
                      const active = taskFilter === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setTaskFilter(status)}
                          className={`flex-1 min-h-8 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            active
                              ? 'bg-white dark:bg-violet-600 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {status}
                        </button>
                      );
                    }
                  )}
                </div>

                {/* Interactive Task List */}
                <div className="mt-4 space-y-2.5">
                  {visibleTasks.length === 0 ? (
                    <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                      No tasks in {taskFilter} view.
                    </p>
                  ) : (
                    visibleTasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleSampleTask(task.id)}
                        className="w-full flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-indigo-950 bg-white dark:bg-[#0C1226] px-3.5 py-2.5 text-left hover:border-violet-400 dark:hover:border-violet-500/60 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium truncate ${
                              task.status === 'Completed'
                                ? 'line-through text-slate-400 dark:text-slate-500'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {task.subject} · {task.priority} Priority · {task.status}
                          </p>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">
                          {task.deadline}
                        </span>
                      </button>
                    ))
                  )}
                </div>

                {/* Interactive Study Timer Widget */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 dark:border-indigo-950 bg-white dark:bg-[#0C1226] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600/10 text-violet-600 dark:text-violet-400">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Focused Study Timer
                      </p>
                      <p className="font-mono text-lg font-semibold tabular-nums text-slate-950 dark:text-white">
                        {formatTimer(timerSeconds)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTimerRunning((prev) => !prev)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer"
                    >
                      {timerRunning ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          <span>Start</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Reset study timer"
                      onClick={() => {
                        setTimerRunning(false);
                        setTimerSeconds(25 * 60);
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-indigo-900 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* PROJECT 02: SOS Emergency Management System */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200 dark:border-indigo-900/70 bg-white/90 dark:bg-[#0B1024]/90 glass-surface p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Risk Management Plan overview */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                    Project {SOS_RISK_PROJECT.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{SOS_RISK_PROJECT.category}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white text-balance">
                  {SOS_RISK_PROJECT.name}
                </h3>

                <p className="mt-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                  Deliverable: {SOS_RISK_PROJECT.deliverable} · Planning &amp; Risk Analysis Project
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {SOS_RISK_PROJECT.description}
                </p>

                <div className="mt-5 rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-slate-50 dark:bg-[#080D20] p-4">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    6 Major Risks Evaluated
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Six major technical and operational risks were systematically identified and evaluated based on probability, impact, and mitigation strategies, alongside monitoring and contingency planning.
                  </p>
                </div>

                <h4 className="mt-6 font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Key Risk &amp; Planning Areas Covered
                </h4>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {SOS_RISK_PROJECT.keyAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Interactive Risk Assessment Matrix */}
              <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-indigo-900/70 bg-slate-50 dark:bg-[#070B1A] p-5">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-indigo-950/80 pb-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Risk Assessment Matrix
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select one of the 6 evaluated risks to inspect mitigation &amp; contingency
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
                    <MapPin className="h-4 w-4 text-blue-500" />
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <ShieldAlert className="h-4 w-4 text-violet-500" />
                    <BatteryCharging className="h-4 w-4 text-emerald-500" />
                  </div>
                </div>

                {/* 6 Risk Selector Buttons */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SOS_RISK_PROJECT.majorRisks.map((risk, index) => {
                    const Icon = RISK_ICONS[risk.id] ?? ShieldAlert;
                    const isSelected = risk.id === activeRisk.id;
                    return (
                      <button
                        key={risk.id}
                        type="button"
                        onClick={() => setSelectedRiskId(risk.id)}
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-blue-500 bg-blue-600/10 dark:bg-blue-500/15 text-slate-950 dark:text-white'
                            : 'border-slate-200 dark:border-indigo-950 bg-white dark:bg-[#0C1226] text-slate-700 dark:text-slate-300 hover:border-blue-400/60'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-blue-500' : 'text-slate-400'
                          }`}
                        />
                        <span className="text-xs font-medium truncate">
                          0{index + 1}. {risk.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Risk Breakdown */}
                <div className="mt-4 rounded-lg border border-slate-200 dark:border-indigo-950 bg-white dark:bg-[#0C1226] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                      {activeRisk.title}
                    </h4>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-amber-600 dark:text-amber-400">
                        Probability: {activeRisk.probability}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      <span className="text-rose-600 dark:text-rose-400">
                        Impact: {activeRisk.impact}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                      Mitigation Strategy
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeRisk.mitigation}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-indigo-950/70">
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      Monitoring &amp; Contingency Plan
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeRisk.contingency}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
