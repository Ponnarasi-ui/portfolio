import { useState } from 'react'
import { FileDown, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0A0B0E]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#about"
          className="flex items-center gap-2.5 text-sm font-semibold text-[var(--fg)] transition hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] font-display text-xs font-extrabold text-[var(--accent-ink)]">
            {PROFILE.initials}
          </span>
          <span className="font-display font-bold tracking-tight">{PROFILE.name}</span>
        </a>

        {/* Desktop links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-[var(--fg-muted)] transition hover:bg-white/[0.06] hover:text-[var(--fg)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Resume button & mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--accent-ink)] transition hover:brightness-110 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[var(--fg)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0A0B0E]/96 px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm text-[var(--fg-muted)] transition hover:bg-white/[0.06] hover:text-[var(--fg)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent-ink)]"
            >
              <FileDown className="h-3.5 w-3.5" />
              Download Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
