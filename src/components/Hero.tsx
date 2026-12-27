import { motion } from 'framer-motion'
import { Mail, FileDown, GraduationCap, Sparkles } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { PROFILE } from '../data/portfolio'
import { Hero3DBackground } from './Hero3DBackground'

export function Hero() {
  return (
    <section
      id="about"
      className="relative flex min-h-[86vh] items-center overflow-hidden bg-subtle-grid pb-16 pt-24 sm:pt-28"
    >
      {/* Smooth 3D wave + rotating geometry background */}
      <Hero3DBackground />

      {/* Readability overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_45%,rgba(10,11,14,0.72),rgba(10,11,14,0.3)_60%,rgba(10,11,14,0.8))]"
        aria-hidden="true"
      />

      {/* Rounded profile photo pinned cleanly to the top-right corner on desktop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="z-20 hidden md:block md:absolute md:right-8 md:top-24 lg:right-12 lg:top-24"
      >
        <div className="relative h-32 w-32 rounded-full p-1 lg:h-40 lg:w-40">
          <div
            className="absolute inset-0 rounded-full bg-[conic-gradient(from_120deg,var(--accent),var(--secondary),rgba(255,255,255,0.22),var(--accent))] opacity-90"
            aria-hidden="true"
          />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#0A0B0E] bg-white shadow-[0_18px_45px_-12px_rgba(var(--accent-rgb),0.3)]">
            <img
              src={PROFILE.profilePhoto}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Mobile rounded profile photo aligned cleanly at top-right corner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="mb-6 flex justify-end md:hidden"
        >
          <div className="relative h-28 w-28 rounded-full p-1">
            <div
              className="absolute inset-0 rounded-full bg-[conic-gradient(from_120deg,var(--accent),var(--secondary),rgba(255,255,255,0.22),var(--accent))] opacity-90"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#0A0B0E] bg-white">
              <img
                src={PROFILE.profilePhoto}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Left: Name, Course, College, Year, Objective & Links */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl md:pr-24 lg:pr-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-3.5 py-1.5 font-mono text-xs text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" />
            {PROFILE.year} · {PROFILE.targetRole}
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--fg)] sm:text-6xl">
            {PROFILE.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-medium text-[var(--fg)]/90 sm:text-lg">
            <GraduationCap className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>{PROFILE.course}</span>
            <span className="text-[var(--fg-dim)]">•</span>
            <span>{PROFILE.college}</span>
          </div>

          {/* 2–3 line introduction / career objective */}
          <p className="mt-5 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            {PROFILE.intro}
          </p>

          {/* Quick Links: Resume PDF, Email, LinkedIn, GitHub */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-[var(--accent-ink)] transition hover:brightness-110"
            >
              <FileDown className="h-4 w-4" />
              Resume PDF
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-[var(--fg)] backdrop-blur-md transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-[var(--fg)] backdrop-blur-md transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-[var(--fg)] backdrop-blur-md transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
