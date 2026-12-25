import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Info,
  Printer,
  Send,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { PageShell, SlidingPill } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/SectionHeader'
import { useBranch } from '../context/BranchContext'
import { BRANCH_INFO, NEWSLETTERS_DATA } from '../data/branchData'
import type { NewsletterIssue } from '../types'
import { EDITION_COVER_CLASSES } from '../utils/uiTokens'

function EditionCover({
  issue,
  index,
  size = 'card',
}: {
  issue: NewsletterIssue
  index: number
  size?: 'featured' | 'card'
}) {
  const darkCover = index % 3 === 1
  const coverClass = EDITION_COVER_CLASSES[index % EDITION_COVER_CLASSES.length]

  return (
    <div
      className={`relative flex h-full flex-col justify-between overflow-hidden ${coverClass} ${
        darkCover ? 'text-white' : 'text-[#0b0f14]'
      } ${size === 'featured' ? 'min-h-[280px] p-7 sm:p-9' : 'aspect-[16/10] p-5'}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        fill="none"
        className={`pointer-events-none absolute -bottom-16 -right-16 size-56 ${
          darkCover ? 'text-[#00b5e2]/30' : 'text-[#00b5e2]/35'
        }`}
      >
        <circle cx="130" cy="130" r="56" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="130" cy="130" r="92" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="130" cy="130" r="124" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em]">
        <span className={darkCover ? 'text-[#7ce1f8]' : 'text-[#004e7c]'}>
          IEEE SDBC · {BRANCH_INFO.branchCode}
        </span>
        <span className={`tabular-nums ${darkCover ? 'text-slate-300' : 'text-[#1e293b]'}`}>
          {issue.publishedDate}
        </span>
      </div>

      <div className="relative mt-auto pt-6">
        <p
          className={`font-extrabold leading-none tracking-[-0.045em] tabular-nums ${
            size === 'featured' ? 'text-6xl sm:text-7xl' : 'text-5xl'
          }`}
        >
          {issue.editionCode}
        </p>
        <p
          className={`mt-2.5 font-bold leading-snug ${
            size === 'featured' ? 'max-w-xs text-sm' : 'line-clamp-1 text-xs'
          } ${darkCover ? 'text-slate-200' : 'text-[#1e293b]'}`}
        >
          {issue.volume} · {issue.pages} Pages
        </p>
      </div>
    </div>
  )
}

export function NewsletterPage() {
  const { subscribeNewsletter, pushToast } = useBranch()
  const [selectedCode, setSelectedCode] = useState<'All' | '27.1' | '27.2' | '27.3'>('All')
  const [activeIssue, setActiveIssue] = useState<NewsletterIssue | null>(null)
  const [email, setEmail] = useState('')

  const featured = NEWSLETTERS_DATA[0]
  // Exclude the Featured edition in "All" view so Edition 27.1 is not rendered twice
  const archive =
    selectedCode === 'All'
      ? NEWSLETTERS_DATA.slice(1)
      : NEWSLETTERS_DATA.filter((n) => n.editionCode === selectedCode)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      pushToast('Please enter a valid email address', undefined, 'warning')
      return
    }
    const ok = subscribeNewsletter(email)
    if (ok) setEmail('')
  }

  return (
    <PageShell>
      <PageHero
        kicker="Newsletter · Editions 27.1, 27.2, 27.3"
        title="Branch dispatches & 2027 editions."
        description="Three scheduled editions for 2027 — 27.1 (April), 27.2 (August), and 27.3 (December) — aligned with the Annual Activity Plan."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#00b5e2]/30 bg-[#00b5e2]/8 p-4 text-sm text-[var(--ink-secondary)]">
          <Info className="mt-0.5 size-4 shrink-0 text-[#007aa6] dark:text-[#5cd8f5]" />
          <p>
            <strong className="text-[var(--ink)]">Planned Editions Template:</strong> Outlines below
            reflect your 2027 Annual Activity Plan. Replace sample copy and attach final PDF links
            inside <code className="text-xs font-semibold">src/data/branchData.ts</code> once each
            issue is published.
          </p>
        </div>

        {/* Featured Edition 27.1 */}
        <article className="surface-card overflow-hidden rounded-[24px]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EditionCover issue={featured} index={0} size="featured" />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="rounded-full bg-[#0b0f14] px-3 py-0.5 text-white dark:bg-[#00b5e2] dark:text-[#070b10]">
                    Edition {featured.editionCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums text-[#007aa6] dark:text-[#5cd8f5]">
                    <Calendar className="size-3.5" /> {featured.publishedDate}
                  </span>
                  <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--ink-muted)]">
                    {featured.statusLabel}
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)]">
                  {featured.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                  {featured.subtitle}
                </p>
                <p className="mt-4 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
                  {featured.editorNote}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {featured.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#00b5e2]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveIssue(featured)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b0f14] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                >
                  <BookOpen className="size-4" /> Preview Edition {featured.editionCode}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIssue(featured)
                    window.setTimeout(() => window.print(), 250)
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-bold text-[var(--ink)] hover:border-[#00b5e2]"
                >
                  <Printer className="size-4" /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* All 3 Editions (27.1, 27.2, 27.3) */}
        <div className="mt-16">
          <SectionHeader
            kicker="2027 Publication Schedule"
            title="All newsletter editions."
            description="Switch between editions 27.1, 27.2, and 27.3 to inspect planned coverage and open the reader view."
          />

          <div className="mt-6 flex flex-wrap gap-2">
            {(['All', '27.1', '27.2', '27.3'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setSelectedCode(code)}
                className={`relative isolate rounded-full border px-4 py-1.5 text-xs font-bold tabular-nums transition-colors ${
                  selectedCode === code
                    ? 'border-transparent text-white dark:text-[#070b10]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[#00b5e2]/60'
                }`}
              >
                {selectedCode === code && (
                  <SlidingPill
                    layoutId="newsletter-edition-pill"
                    className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                  />
                )}
                <span className="relative z-10">
                  {code === 'All' ? 'Upcoming (27.2 & 27.3)' : `Edition ${code}`}
                </span>
              </button>
            ))}
          </div>

          <div
            className={`mt-8 grid grid-cols-1 gap-6 ${
              selectedCode === 'All' ? 'md:grid-cols-2' : 'md:max-w-xl'
            }`}
          >
            {archive.map((issue) => {
              const originalIndex = NEWSLETTERS_DATA.findIndex((n) => n.id === issue.id)
              return (
                <article
                  key={issue.id}
                  className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <EditionCover
                    issue={issue}
                    index={originalIndex >= 0 ? originalIndex : 0}
                    size="card"
                  />

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--ink-muted)]">
                      <span className="rounded-full bg-[#00b5e2]/16 px-2.5 py-0.5 tabular-nums text-[#00557d] dark:text-[#7ce1f8]">
                        {issue.editionCode}
                      </span>
                      <span className="tabular-nums">
                        {issue.publishedDate} · {issue.pages}p
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug tracking-[-0.02em] text-[var(--ink)]">
                      {issue.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
                      {issue.editorNote}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {issue.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveIssue(issue)}
                      className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0b0f14] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                    >
                      <FileText className="size-3.5" /> Open Edition {issue.editionCode}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Obsidian Subscribe Box */}
        <div className="obsidian-spotlight mt-16 overflow-hidden rounded-[28px] border border-white/10 p-7 text-white shadow-[0_24px_60px_-24px_rgba(0,40,60,0.45)] sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5cd8f5]">
                Editorial Mailing List
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em]">
                Get notified when 27.1, 27.2 &amp; 27.3 release.
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Saved locally in browser storage for this frontend-only portal.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="min-w-0 flex-1 rounded-full border border-white/18 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-[#00b5e2] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#00b5e2] px-5 py-2.5 text-sm font-bold text-[#070b10] transition-colors hover:bg-[#5cd8f5]"
              >
                <Send className="size-4" /> Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Reader Modal */}
      <AnimatePresence>
        {activeIssue && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-reader-title"
            className="fixed inset-0 flex items-center justify-center p-3 sm:p-6"
            style={{ zIndex: 'var(--z-modal)' }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIssue(null)}
              className="absolute inset-0 bg-[#05080c]/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 bg-[#0b0f14] p-5 text-white">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5cd8f5]">
                    {BRANCH_INFO.shortName} · Edition {activeIssue.editionCode} ({activeIssue.volume})
                  </p>
                  <h2
                    id="newsletter-reader-title"
                    className="mt-1 text-xl font-extrabold tracking-[-0.02em] sm:text-2xl"
                  >
                    {activeIssue.title}
                  </h2>
                  <p className="mt-0.5 text-xs tabular-nums text-slate-300">
                    {activeIssue.publishedDate} · {activeIssue.pages} Pages · {activeIssue.statusLabel}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    aria-label="Print edition"
                    className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  >
                    <Printer className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIssue(null)}
                    aria-label="Close reader"
                    className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto p-6 sm:p-8">
                <p className="border-l-4 border-[#00b5e2] pl-4 text-[15px] italic leading-[1.6] text-[var(--ink-secondary)]">
                  {activeIssue.editorNote}
                </p>

                <div className="mt-7 space-y-6">
                  {activeIssue.sections.map((sec, idx) => (
                    <section key={sec.heading}>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums text-[#007aa6] dark:text-[#5cd8f5]">
                        Section 0{idx + 1}
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                        {sec.heading}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
                        {sec.body}
                      </p>
                    </section>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
