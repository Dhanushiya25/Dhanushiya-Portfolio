import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import {
  PLACEHOLDER_ARTICLES,
  type ArticlePlaceholder,
} from '../data/portfolioData';

export default function ArticlesSection() {
  const [selected, setSelected] = useState<ArticlePlaceholder | null>(null);

  return (
    <section id="articles" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">Featured Articles</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Notes &amp; learning write-ups (upcoming)
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-xs sm:text-right">
            Placeholder article slots reserved for future technical posts — no fabricated publications.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
          {PLACEHOLDER_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group flex flex-col glass-panel rounded-2xl p-6 transition-all duration-200 hover:border-purple-400/45 hover:shadow-[0_22px_50px_-28px_rgba(168,85,247,0.45)]"
            >
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>{article.topic}</span>
                <span aria-hidden="true">·</span>
                <span className="text-purple-300/95">{article.status}</span>
              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug text-white group-hover:text-cyan-100 transition-colors">
                {article.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300/85 flex-1">
                {article.description}
              </p>

              <div className="mt-6 pt-4 border-t border-slate-200/10">
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
                >
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Placeholder Outline Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-modal-title"
              className="w-full max-w-lg glass-panel-solid rounded-2xl p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-purple-300">
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {selected.topic} · {selected.status}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close article preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/15 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 id="article-modal-title" className="mt-3 text-xl font-bold text-white">
                {selected.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selected.description}
              </p>

              <div className="mt-5 rounded-xl border border-slate-200/10 bg-[#060914]/70 p-4">
                <p className="text-xs font-medium text-slate-400">Planned Outline</p>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-200 list-disc list-inside">
                  {selected.plannedOutline.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-slate-200/18 bg-slate-900/75 px-5 py-2 text-xs font-semibold text-white hover:border-cyan-400/50"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
