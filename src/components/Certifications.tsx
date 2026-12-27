import { motion } from 'framer-motion'
import { Award, Calendar, ExternalLink } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolio'

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          04 / Certifications &amp; Achievements
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
          Certifications &amp; Achievements
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={`${cert.event}-${cert.title}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="card-surface flex flex-col justify-between gap-4 p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[var(--accent)]">
                  <Award className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
                  <Calendar className="h-3 w-3 text-[var(--accent)]" />
                  {cert.date}
                </span>
              </div>

              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                {cert.event} · {cert.type}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--fg)]">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                {cert.issuer}
              </p>
              {cert.certificateNo && (
                <p className="mt-2 font-mono text-xs text-[var(--fg-dim)]">
                  Certificate No: {cert.certificateNo}
                </p>
              )}
            </div>

            {cert.link && (
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] transition hover:underline"
              >
                View Certificate
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
