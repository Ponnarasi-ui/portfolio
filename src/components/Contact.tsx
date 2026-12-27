import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, FileDown, Copy, Check, Send, CheckCircle2 } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { PROFILE } from '../data/portfolio'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const [sent, setSent] = useState(false)

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value).catch(() => {})
    setCopiedField(field)
    window.setTimeout(() => setCopiedField(null), 1800)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          05 / Contact Me
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
          Get In Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Direct Contact Links & Resume */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="card-surface flex flex-col justify-between gap-6 p-6 sm:p-7 lg:col-span-5"
        >
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold text-[var(--fg)]">Direct Contact</h3>

            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'phone')}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition hover:border-[var(--accent)]"
            >
              <span className="flex min-w-0 items-center gap-3 text-sm text-[var(--fg)]">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="tabular-nums">{PROFILE.phone}</span>
              </span>
              {copiedField === 'phone' ? (
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--accent)]">
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--fg-dim)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition hover:border-[var(--accent)]"
            >
              <span className="flex min-w-0 items-center gap-3 text-sm text-[var(--fg)]">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              {copiedField === 'email' ? (
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--accent)]">
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--fg-dim)]" />
              )}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>GitHub Profile</span>
            </a>
          </div>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-ink)] transition hover:brightness-110"
          >
            <FileDown className="h-4 w-4" />
            Download Resume PDF
          </a>
        </motion.div>

        {/* Right: Simple Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="card-surface p-6 sm:p-7 lg:col-span-7"
        >
          {sent ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-6 text-center">
              <CheckCircle2 className="h-12 w-12 text-[var(--accent)]" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[var(--fg)]">
                Thanks for reaching out, {name.split(' ')[0]}!
              </h3>
              <p className="mt-2 max-w-sm text-sm text-[var(--fg-muted)]">
                Your message was submitted in this demo form. You can also email me directly at{' '}
                <span className="text-[var(--accent)]">{PROFILE.email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setName('')
                  setEmail('')
                  setMessage('')
                }}
                className="mt-5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--accent)]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[10px] text-[var(--fg-dim)]">
                  Connect to Formspree or EmailJS when deploying.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-ink)] transition hover:brightness-110"
                >
                  Send Message
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
