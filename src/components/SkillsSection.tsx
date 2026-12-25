import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Braces,
  Brain,
  Code2,
  Cpu,
  FileCode2,
  Layers,
  Palette,
} from 'lucide-react';
import { SKILLS, TOOLKIT_GROUPS, type SkillItem } from '../data/portfolioData';

function SkillIcon({ id, className }: { id: string; className: string }) {
  switch (id) {
    case 'python':
      return <Code2 className={className} />;
    case 'cpp':
      return <Cpu className={className} />;
    case 'html':
      return <FileCode2 className={className} />;
    case 'css':
      return <Palette className={className} />;
    case 'javascript':
      return <Braces className={className} />;
    case 'react':
      return <Layers className={className} />;
    default:
      return <Brain className={className} />;
  }
}

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-mono text-sm font-semibold text-white tabular-nums">
      {display}%
    </span>
  );
}

const ACCENT_MAP: Record<SkillItem['accent'], { bar: string; icon: string; hover: string }> = {
  cyan: {
    bar: 'from-cyan-400 via-sky-400 to-blue-500',
    icon: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
    hover: 'hover:border-cyan-400/45',
  },
  purple: {
    bar: 'from-purple-400 via-violet-500 to-pink-500',
    icon: 'text-purple-300 border-purple-400/30 bg-purple-500/10',
    hover: 'hover:border-purple-400/45',
  },
  blue: {
    bar: 'from-blue-400 via-indigo-400 to-cyan-400',
    icon: 'text-blue-300 border-blue-400/30 bg-blue-500/10',
    hover: 'hover:border-blue-400/45',
  },
  pink: {
    bar: 'from-pink-400 via-fuchsia-400 to-purple-500',
    icon: 'text-pink-300 border-pink-400/30 bg-pink-500/10',
    hover: 'hover:border-pink-400/45',
  },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">My Skills</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Languages, web technologies &amp; AI/ML fundamentals
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-xs sm:text-right">
            Editable placeholder self-assessment levels reflecting a first-year engineering learner.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKILLS.map((skill, idx) => {
            const style = ACCENT_MAP[skill.accent];
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`glass-panel rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 ${style.hover}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${style.icon}`}
                  >
                    <SkillIcon id={skill.id} className="h-5 w-5" />
                  </div>
                  <AnimatedCounter value={skill.level} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-white">{skill.name}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{skill.category}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300/85">{skill.note}</p>

                {/* Compositor-only transform progress bar */}
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: skill.level / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.95, delay: 0.1 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className={`h-full w-full rounded-full bg-gradient-to-r ${style.bar}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Complementary Toolkit Row from Resume */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 border-t border-slate-200/10 pt-8"
        >
          {TOOLKIT_GROUPS.map((group) => (
            <div key={group.label} className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-100">{group.label}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{group.items.join(' · ')}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
