import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Info, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectItem,
  type ProjectVisualKey,
} from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

function ProjectVisual({ visualKey }: { visualKey: ProjectVisualKey }) {
  if (visualKey === 'poultry') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-cyan-400/20 bg-gradient-to-br from-[#061325] via-[#091c31] to-[#0a1226]">
        <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="poultryLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="poultryArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[36, 76, 116, 152].map((y) => (
            <line key={y} x1="20" y1={y} x2="340" y2={y} stroke="rgba(148,163,184,0.12)" strokeDasharray="4 6" />
          ))}
          <path
            d="M24 128 C64 114, 92 122, 128 94 C162 68, 198 92, 234 62 C272 34, 304 54, 336 42 L336 156 L24 156 Z"
            fill="url(#poultryArea)"
          />
          <motion.path
            d="M24 128 C64 114, 92 122, 128 94 C162 68, 198 92, 234 62 C272 34, 304 54, 336 42"
            fill="none"
            stroke="url(#poultryLine)"
            strokeWidth="2.6"
            strokeLinecap="round"
            initial={{ pathLength: 0.2, opacity: 0.6 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          {[
            [128, 94],
            [234, 62],
            [336, 42],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#05070f" stroke="#67e8f9" strokeWidth="2" />
          ))}
          <rect x="24" y="20" width="92" height="34" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(34,211,238,0.28)" />
          <text x="34" y="34" fill="#94a3b8" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">Flock Health</text>
          <text x="34" y="46" fill="#67e8f9" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">Feed · Temp · H₂O</text>
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/12 to-transparent"
          style={{ animation: 'scan-sweep 6.5s ease-in-out infinite' }}
        />
      </div>
    );
  }

  if (visualKey === 'h2s') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-purple-400/22 bg-gradient-to-br from-[#120826] via-[#171134] to-[#0b1022]">
        <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="h2sHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#6366f1" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="88" r="78" fill="url(#h2sHalo)" />
          <motion.circle
            cx="180"
            cy="88"
            r="58"
            fill="none"
            stroke="rgba(192,132,252,0.28)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '180px', originY: '88px' }}
          />
          <circle cx="180" cy="88" r="40" fill="rgba(15,23,42,0.75)" stroke="rgba(168,85,247,0.55)" strokeWidth="1.6" />
          <path
            d="M180 62 L201 71 L201 89 C201 103 192 112 180 116 C168 112 159 103 159 89 L159 71 Z"
            fill="rgba(168,85,247,0.18)"
            stroke="#c084fc"
            strokeWidth="1.8"
          />
          <text x="180" y="93" textAnchor="middle" fill="#e9d5ff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            H₂S
          </text>
          <path d="M36 92 L92 92 L104 72 L116 112 L126 92 L140 92" fill="none" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M220 92 L236 92 L246 76 L258 108 L268 92 L324 92" fill="none" stroke="#f472b6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="36" y="34" fill="#cbd5e1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MQ-136 · Embedded Alert Node</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-pink-400/22 bg-gradient-to-br from-[#19081d] via-[#130f2b] to-[#081224]">
      <svg viewBox="0 0 360 176" className="h-full w-full" aria-hidden="true">
        <g stroke="rgba(244,114,182,0.14)" strokeWidth="1">
          {[40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
            <line key={x} x1={x} y1="12" x2={x} y2="164" />
          ))}
          {[36, 72, 108, 144].map((y) => (
            <line key={y} x1="16" y1={y} x2="344" y2={y} />
          ))}
        </g>
        <path
          d="M36 144 L96 86 L160 86 L208 58 L268 58 L324 144"
          fill="none"
          stroke="rgba(103,232,249,0.45)"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />
        {[
          { x: 96, y: 86, label: 'RFID', c: '#67e8f9' },
          { x: 180, y: 88, label: 'ESP32', c: '#f472b6' },
          { x: 268, y: 58, label: 'SOLAR', c: '#c084fc' },
          { x: 140, y: 128, label: 'SW-420', c: '#60a5fa' },
          { x: 242, y: 126, label: 'MQ-136', c: '#f472b6' },
        ].map((node, i) => (
          <g key={i}>
            <line x1="180" y1="88" x2={node.x} y2={node.y} stroke="rgba(244,114,182,0.35)" strokeWidth="1.2" />
            <circle cx={node.x} cy={node.y} r="7" fill="#070a17" stroke={node.c} strokeWidth="2" />
            <text x={node.x} y={node.y - 12} textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono, monospace">
              {node.label}
            </text>
          </g>
        ))}
        <text x="24" y="28" fill="#fbcfe8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Underground Sensor Mesh</text>
      </svg>
    </div>
  );
}

interface TiltCardProps {
  project: ProjectItem;
  index: number;
  onPlaceholderClick: (message: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectTiltCard({
  project,
  index,
  onPlaceholderClick,
  onSelectProject,
}: TiltCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const accentBorder =
    project.accent === 'cyan'
      ? 'hover:border-cyan-400/50 hover:shadow-[0_24px_60px_-28px_rgba(34,211,238,0.45)]'
      : project.accent === 'purple'
        ? 'hover:border-purple-400/50 hover:shadow-[0_24px_60px_-28px_rgba(168,85,247,0.45)]'
        : 'hover:border-pink-400/50 hover:shadow-[0_24px_60px_-28px_rgba(244,114,182,0.45)]';

  return (
    <div style={{ perspective: '1000px' }}>
      <motion.article
        ref={cardRef}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group flex h-full flex-col glass-panel rounded-2xl p-5 sm:p-6 transition-[border-color,box-shadow] duration-300 ${accentBorder}`}
      >
        <div
          onClick={() => onSelectProject(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProject(project);
            }
          }}
          aria-label={`Inspect details for ${project.title}`}
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
        >
          <ProjectVisual visualKey={project.visualKey} />
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-cyan-300 hover:text-cyan-200 underline-offset-4 hover:underline"
            >
              Architecture details
            </button>
          </div>

          <h3 className="mt-2 text-xl font-semibold text-white leading-snug">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300/88 flex-1">
            {project.description}
          </p>

          {/* Clean unboxed tech stack metadata */}
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {project.tags.join(' · ')}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/10">
            <button
              type="button"
              onClick={() =>
                onPlaceholderClick(
                  `GitHub link for "${project.shortTitle}" is a placeholder until the public repository URL is added.`
                )
              }
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200/15 bg-slate-900/75 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </button>

            <button
              type="button"
              onClick={() =>
                onPlaceholderClick(
                  `Live demo link for "${project.shortTitle}" is a placeholder until deployed.`
                )
              }
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-purple-400/30 bg-gradient-to-r from-cyan-500/15 via-purple-500/15 to-pink-500/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-300/60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const [notice, setNotice] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handlePlaceholder = (message: string) => {
    setNotice(message);
    window.setTimeout(() => {
      setNotice((prev) => (prev === message ? null : prev));
    }, 4500);
  };

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-purple-300">Projects</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Monitoring systems &amp; applied engineering concepts
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-xs sm:text-right">
            Hover any card for interactive 3D tilt. Repository &amp; live links remain placeholders until published.
          </p>
        </motion.div>

        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              role="status"
              className="mt-6 flex items-start justify-between gap-3 rounded-xl border border-cyan-400/35 bg-[#091529]/90 px-4 py-3 text-sm text-cyan-100"
            >
              <div className="flex items-start gap-2.5">
                <Info className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" />
                <span>{notice}</span>
              </div>
              <button
                type="button"
                aria-label="Dismiss notice"
                onClick={() => setNotice(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {PROJECTS.map((project, index) => (
            <ProjectTiltCard
              key={project.id}
              project={project}
              index={index}
              onPlaceholderClick={handlePlaceholder}
              onSelectProject={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="w-full max-w-xl glass-panel-solid rounded-2xl p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-cyan-300">{activeProject.status}</p>
                  <h3 id="project-modal-title" className="mt-1 text-xl font-bold text-white">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectVisual visualKey={activeProject.visualKey} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-200/90">
                {activeProject.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeProject.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 pt-4 border-t border-slate-200/10 text-xs text-slate-400">
                Stack: {activeProject.tags.join(' · ')}
              </p>

              <div className="mt-5 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handlePlaceholder(
                      `Repository & demo links for "${activeProject.shortTitle}" are placeholders pending release.`
                    );
                    setActiveProject(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full neon-glow-btn px-5 py-2 text-xs font-semibold text-white"
                >
                  Check Link Status
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
