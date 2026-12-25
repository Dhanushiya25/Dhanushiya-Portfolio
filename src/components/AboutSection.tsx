import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, GraduationCap, Rocket } from 'lucide-react';
import {
  PROFILE,
  TIMELINE_ENTRIES,
  type TimelineCategory,
} from '../data/portfolioData';

type FilterOption = 'All' | TimelineCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Education', 'Hackathons', 'Awards'];

const PROFILE_ROWS = [
  { label: 'Name', value: PROFILE.fullName },
  { label: 'College', value: PROFILE.college },
  { label: 'Department', value: PROFILE.department },
  { label: 'Current Year', value: `${PROFILE.currentYear} (${PROFILE.batch})` },
  { label: 'Profession', value: PROFILE.profession },
];

function CategoryIcon({ category }: { category: TimelineCategory }) {
  if (category === 'Education') return <GraduationCap className="h-4 w-4 text-cyan-300" />;
  if (category === 'Hackathons') return <Rocket className="h-4 w-4 text-purple-300" />;
  return <Award className="h-4 w-4 text-pink-300" />;
}

export default function AboutSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');

  const visibleEntries =
    selectedFilter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === selectedFilter);

  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-cyan-300">About Me</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Building a strong foundation in AI, software, and connected systems
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Bio & Structured Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 transition-colors hover:border-purple-400/35"
          >
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-200/92">
              {PROFILE.aboutDescription}
            </p>

            <div className="mt-7 h-px w-full bg-gradient-to-r from-cyan-400/35 via-purple-400/25 to-transparent" />

            <dl className="mt-6 space-y-4">
              {PROFILE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-slate-200/8 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <dt className="text-xs font-medium tracking-wide text-slate-400">{row.label}</dt>
                  <dd className="text-sm font-medium text-slate-100 sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right: Interactive Filterable Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-white">Journey &amp; Milestones</h3>
              <div
                role="tablist"
                aria-label="Filter timeline milestones"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/10 bg-[#060914]/80 p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = selectedFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedFilter(option)}
                      className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="timeline-filter-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/25 via-purple-500/25 to-pink-500/20 border border-cyan-400/35"
                        />
                      )}
                      <span className="relative z-10">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 relative">
              <div
                aria-hidden="true"
                className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/45 via-purple-400/35 to-pink-400/10"
              />

              <ul className="space-y-6">
                <AnimatePresence mode="popLayout">
                  {visibleEntries.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="relative pl-11"
                    >
                      <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/15 bg-[#090e1f]">
                        <CategoryIcon category={item.category} />
                      </span>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                        <span className="font-mono tabular-nums text-cyan-300/95">{item.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                      <h4 className="mt-1 text-base font-semibold text-white">{item.title}</h4>
                      <p className="text-sm text-purple-200/85">{item.organization}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300/85">
                        {item.description}
                      </p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
