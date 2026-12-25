import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmittedName(null);
      return;
    }

    setErrors({});
    setSubmittedName(values.name.trim());
    setValues(INITIAL_VALUES);
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200/15 bg-[#060a16]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/20';

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-pink-300">Contact</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Start a conversation or collaborate on a build
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">Reach out directly</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                Open to student hackathon teams, AI/ML study collaborations, and beginner-friendly
                open-source engineering projects.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200/10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#070b18]/65 p-4 transition-colors hover:border-cyan-400/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100 break-all">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href="tel:+916385799904"
                className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#070b18]/65 p-4 transition-colors hover:border-purple-400/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/10 text-purple-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-400">Phone</p>
                  <p className="mt-0.5 text-sm font-mono font-medium text-slate-100 tabular-nums">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#070b18]/65 p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-pink-400/30 bg-pink-500/10 text-pink-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-400">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    {PROFILE.college}
                  </p>
                  <p className="text-xs text-slate-400">{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Validated Demo Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {submittedName && (
                <motion.div
                  key="success-banner"
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="status"
                  className="mb-6 rounded-xl border border-cyan-400/35 bg-cyan-500/10 p-4 text-sm text-cyan-100"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-cyan-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        Thanks, {submittedName}! Form validated (Demo Mode).
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-cyan-100/85">
                        No email was transmitted because an email delivery service is not connected yet. Please use the direct email link beside this form to reach Dhanushiya.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-pink-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-pink-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Hackathon collaboration, project inquiry..."
                  className={inputClass}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-pink-300">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-y min-h-[120px]`}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-pink-300">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Demo form preview · no external email backend configured.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full neon-glow-btn px-7 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
