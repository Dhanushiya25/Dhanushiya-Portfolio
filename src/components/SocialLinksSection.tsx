import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { SocialBrandIcon } from './BrandIcons';

export default function SocialLinksSection() {
  return (
    <section id="connect" className="relative z-10 pt-20 pb-14 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Connect With Me
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-300/90">
            Let&apos;s connect and build something amazing together.
          </p>
        </motion.div>

        {/* Exactly 5 requested profiles: LinkedIn, GitHub, Instagram, LeetCode, SkillRack */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SOCIAL_LINKS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative rounded-2xl p-[1px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {/* Subtle neon gradient border visible strongly on hover */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.accent} opacity-35 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative flex h-full flex-col justify-between rounded-[15px] bg-[#080d1d]/92 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/15 bg-slate-900/80 text-white transition-colors group-hover:border-cyan-300/50 group-hover:text-cyan-200">
                    <SocialBrandIcon id={item.id} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>

                <div className="mt-5">
                  <p className="text-base font-semibold text-white">{item.name}</p>
                  <p className="mt-0.5 truncate text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                    {item.handle}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
