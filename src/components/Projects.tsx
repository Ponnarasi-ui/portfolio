import { motion } from 'framer-motion'
import { FolderGit2 } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          02 / Projects
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="card-surface flex flex-col justify-between p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  PROJECT {project.number}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[var(--accent)]">
                  <FolderGit2 className="h-5 w-5" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--fg)]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {project.description}
              </p>

              {(project.problem || project.myPart || project.result) && (
                <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                  {project.problem && (
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        Problem
                      </div>
                      <p className="mt-1 text-sm text-[var(--fg-muted)]">{project.problem}</p>
                    </div>
                  )}
                  {project.myPart && (
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B4ACFF]">
                        My Part
                      </div>
                      <p className="mt-1 text-sm text-[var(--fg-muted)]">{project.myPart}</p>
                    </div>
                  )}
                  {project.result && (
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg)]">
                        Result
                      </div>
                      <p className="mt-1 text-sm text-[var(--fg-muted)]">{project.result}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {project.tools && project.tools.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-dim)]">
                  Tools:
                </span>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[var(--fg)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
