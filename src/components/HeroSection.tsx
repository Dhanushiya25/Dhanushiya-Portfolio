import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  Code2,
  Cpu,
  Download,
  Mail,
  Terminal,
} from 'lucide-react';
import { HERO_METRICS, PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';
import HeroOrbCanvas from './HeroOrbCanvas';

const FLOATING_ICONS = [
  {
    id: 'ai',
    label: 'AI / ML',
    Icon: Brain,
    position: 'top-6 left-2 sm:left-6',
    color: 'text-cyan-300 border-cyan-400/35 shadow-cyan-500/20',
    delay: 0,
  },
  {
    id: 'code',
    label: 'Python · C++',
    Icon: Code2,
    position: 'top-14 right-2 sm:right-6',
    color: 'text-purple-300 border-purple-400/35 shadow-purple-500/20',
    delay: 0.9,
  },
  {
    id: 'iot',
    label: 'ESP32 · IoT',
    Icon: Cpu,
    position: 'bottom-16 left-2 sm:left-8',
    color: 'text-pink-300 border-pink-400/35 shadow-pink-500/20',
    delay: 1.6,
  },
  {
    id: 'dev',
    label: 'React · Web',
    Icon: Terminal,
    position: 'bottom-8 right-2 sm:right-10',
    color: 'text-blue-300 border-blue-400/35 shadow-blue-500/20',
    delay: 2.3,
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-sm font-medium tracking-wide text-cyan-300"
            >
              Sri Eshwar College of Engineering · B.E. CSE (AI/ML)
            </motion.p>

            <div className="space-y-4">
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
              >
                Hi, I&apos;m{' '}
                <span className="gradient-text inline-block">{PROFILE.firstName}</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-200/95 tracking-wide">
                {PROFILE.subtitle}
              </p>
            </div>

            <p className="max-w-xl text-[15px] sm:text-base leading-relaxed text-slate-300/90">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary Glowing Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white neon-glow-btn whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={RESUME_PDF_PATH}
                download="Dhanushiya_P_Resume.pdf"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-cyan-400/35 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-cyan-100 backdrop-blur-md transition-colors hover:border-cyan-300/70 hover:bg-cyan-500/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                Download Resume
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-slate-200/18 bg-slate-900/55 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-purple-400/55 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Mail className="h-4 w-4 text-purple-300" />
                Contact Me
              </motion.a>
            </div>
          </motion.div>

          {/* Right Interactive 3D AI Orb Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6 h-[340px] sm:h-[420px] lg:h-[500px] flex items-center justify-center"
          >
            {/* Ambient radial glow strictly behind the WebGL canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.2),rgba(168,85,247,0.16)_42%,rgba(236,72,153,0.08)_64%,transparent_75%)] blur-2xl"
            />

            <HeroOrbCanvas />

            {/* Subtle floating tech icon markers around perimeter (no backdrop-blur over WebGL) */}
            {FLOATING_ICONS.map(({ id, label, Icon, position, color, delay }) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.35 + delay * 0.15 },
                  y: {
                    duration: 4.8 + delay * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay,
                  },
                }}
                className={`pointer-events-none hidden sm:flex absolute ${position} items-center gap-2 rounded-xl border bg-[#070b18]/88 px-3 py-2 text-xs font-medium shadow-lg ${color}`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="text-slate-200 whitespace-nowrap">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Full-Width Key Proof Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 border-t border-slate-200/10 pt-8"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200/10 bg-[#0a0f1f]/65 p-5 transition-colors hover:border-cyan-400/30"
            >
              <div className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-slate-200">{metric.label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </motion.div>

        {/* Animated Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/15 bg-slate-900/50 group-hover:border-cyan-400/40"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
