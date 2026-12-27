import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          03 / Education
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
          Education &amp; Academic Marks
        </h2>
      </div>

      <div className="space-y-4">
        {EDUCATION.map((item, idx) => (
          <motion.div
            key={item.level}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="card-surface flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[var(--accent)]">
                <GraduationCap className="h-5 w-5" />
              </span>

              <div>
                {item.duration && (
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-dim)]">
                    {item.duration}
                  </div>
                )}
                <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                  {item.level}
                </h3>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">{item.institution}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:justify-end">
              {item.scores.map((score) => (
                <div
                  key={score.label}
                  className="min-w-[140px] rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-4 py-2.5 text-left sm:text-right"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {score.label}
                  </div>
                  <div className="mt-0.5 font-display text-xl font-extrabold tabular-nums text-[var(--fg)]">
                    {score.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
