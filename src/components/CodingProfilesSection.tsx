import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CODING_PROFILES, type CodingProfile } from '../data/portfolioData';
import { SocialBrandIcon } from './BrandIcons';

const CARD_ACCENTS: Record<CodingProfile['accent'], { ring: string; icon: string }> = {
  blue: {
    ring: 'hover:border-blue-400/50 hover:shadow-[0_20px_50px_-24px_rgba(59,130,246,0.5)]',
    icon: 'text-blue-300 border-blue-400/30 bg-blue-500/10',
  },
  purple: {
    ring: 'hover:border-purple-400/50 hover:shadow-[0_20px_50px_-24px_rgba(168,85,247,0.5)]',
    icon: 'text-purple-300 border-purple-400/30 bg-purple-500/10',
  },
  cyan: {
    ring: 'hover:border-cyan-400/50 hover:shadow-[0_20px_50px_-24px_rgba(34,211,238,0.5)]',
    icon: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
  },
  pink: {
    ring: 'hover:border-pink-400/50 hover:shadow-[0_20px_50px_-24px_rgba(244,114,182,0.5)]',
    icon: 'text-pink-300 border-pink-400/30 bg-pink-500/10',
  },
};

export default function CodingProfilesSection() {
  return (
    <section id="coding-profiles" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-purple-300">Coding Profiles</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Where I practice, collaborate &amp; ship code
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {CODING_PROFILES.map((profile, idx) => {
            const accent = CARD_ACCENTS[profile.accent];
            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                className={`group flex flex-col glass-panel rounded-2xl p-6 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${accent.ring}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${accent.icon}`}
                  >
                    <SocialBrandIcon id={profile.id} className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">{profile.name}</h3>
                <p className="mt-0.5 text-xs font-mono text-slate-400">{profile.handle}</p>

                <p className="mt-3 text-xs font-semibold text-cyan-300">{profile.stat}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85 flex-1">
                  {profile.description}
                </p>

                <span className="mt-5 pt-3 border-t border-slate-200/10 inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 group-hover:text-cyan-200">
                  Visit Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
