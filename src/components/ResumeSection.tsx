import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';

export default function ResumeSection() {
  const [previewUnavailable, setPreviewUnavailable] = useState(false);

  return (
    <section id="resume" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-pink-300">Resume</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Academic record, hackathons &amp; technical snapshot
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 transition-colors hover:border-cyan-400/35"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Left Summary & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <FileText className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">{PROFILE.fullName} — Resume</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                    One-page overview covering Sri Eshwar College of Engineering coursework,
                    MineGuard AI hardware stack, coding milestones, and 2026 hackathon experience.
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-200/10">
                  <div className="flex items-start gap-2.5 text-sm text-slate-300">
                    <GraduationCap className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" />
                    <span>
                      {PROFILE.degree} · {PROFILE.college} ({PROFILE.batch})
                    </span>
                  </div>
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-medium text-slate-400">Certifications &amp; Events</p>
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.title} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <ShieldCheck className="h-4 w-4 text-purple-300 shrink-0 mt-0.5" />
                        <span>
                          {cert.title}{' '}
                          <span className="text-slate-400">
                            · {cert.issuer} ({cert.year})
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href={RESUME_PDF_PATH}
                    download="Dhanushiya_P_Resume.pdf"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full neon-glow-btn px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </motion.a>
                  <a
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-slate-200/18 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors whitespace-nowrap"
                  >
                    Open PDF
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <p className="text-xs text-slate-400">
                  Direct PDF download included from the attached resume file.
                </p>
              </div>
            </div>

            {/* Right Embedded PDF Preview */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative h-[420px] sm:h-[480px] lg:h-full lg:min-h-[440px] w-full overflow-hidden rounded-2xl border border-slate-200/14 bg-[#070b18]">
                {!previewUnavailable ? (
                  <object
                    data={`${RESUME_PDF_PATH}#view=FitH`}
                    type="application/pdf"
                    aria-label="Preview of Dhanushiya P Resume PDF"
                    onError={() => setPreviewUnavailable(true)}
                    className="h-full w-full"
                  >
                    <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                      <FileText className="h-12 w-12 text-cyan-300/80" />
                      <p className="mt-4 text-base font-semibold text-white">
                        Resume PDF preview isn&apos;t supported inside this browser view
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-slate-400">
                        Use the Download Resume button or open the PDF directly in a new tab.
                      </p>
                      <a
                        href={RESUME_PDF_PATH}
                        download="Dhanushiya_P_Resume.pdf"
                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-200 hover:bg-cyan-500/20"
                      >
                        <Download className="h-4 w-4" />
                        Download Resume
                      </a>
                    </div>
                  </object>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                    <FileText className="h-12 w-12 text-slate-500" />
                    <p className="mt-4 text-base font-semibold text-white">
                      Resume file placeholder
                    </p>
                    <p className="mt-2 max-w-sm text-sm text-slate-400">
                      Place your latest PDF at <span className="font-mono text-cyan-300">public/resume.pdf</span> to enable downloading.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
