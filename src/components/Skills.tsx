import { motion } from 'framer-motion'
import { Code2, Wrench, Users } from 'lucide-react'
import { SKILLS } from '../data/portfolio'

const CATEGORY_ICONS = [Code2, Wrench, Users]

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          01 / Skills
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
          Skills &amp; Tools
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SKILLS.map((group, idx) => {
          const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length]
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="card-surface p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[var(--fg)]">{group.title}</h3>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-sm text-[var(--fg)] transition hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
