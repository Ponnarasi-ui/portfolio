import { PROFILE } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 bg-[#08090C]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-7 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-mono text-xs text-[var(--fg-muted)]">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.course}
        </p>
        <div className="flex items-center gap-5 font-mono text-xs text-[var(--fg-dim)]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition hover:text-[var(--accent)]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
