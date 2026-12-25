import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import AboutSection from './components/AboutSection';
import ArticlesSection from './components/ArticlesSection';
import CodingProfilesSection from './components/CodingProfilesSection';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import SkillsSection from './components/SkillsSection';
import SocialLinksSection from './components/SocialLinksSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05070f] text-slate-100 overflow-x-clip">
        {/* Ambient Animated Gradient Blur Mesh */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="animate-aura-a absolute -top-36 -left-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28),rgba(59,130,246,0.14)_48%,transparent_72%)] blur-3xl" />
          <div className="animate-aura-b absolute top-1/4 -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),rgba(168,85,247,0.14)_50%,transparent_74%)] blur-3xl" />
          <div className="animate-aura-a absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.18),rgba(59,130,246,0.1)_52%,transparent_74%)] blur-3xl" />
        </div>

        {/* Interactive Mouse-Reactive Particle Field */}
        <ParticleField />

        {/* Sticky Responsive Glassmorphism Navigation */}
        <Navbar />

        {/* All 9 Portfolio Sections */}
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ResumeSection />
          <CodingProfilesSection />
          <ArticlesSection />
          <ContactSection />
          <SocialLinksSection />
        </main>

        {/* Clean Minimal Footer */}
        <footer className="relative z-10 border-t border-slate-200/10 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.college}
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-cyan-300 transition-colors"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
