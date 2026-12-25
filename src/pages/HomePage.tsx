import { ArrowRight, ArrowUpRight, Calendar, Quote } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageShell, Reveal, SlidingPill } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { InstagramIcon, LinkedinIcon } from '../components/SocialIcons'
import SpecularButton from '../components/SpecularButton'
import { useBranch } from '../context/BranchContext'
import {
  BRANCH_INFO,
  EVENTS_DATA,
  GALLERY_ITEMS,
  LEADERSHIP_MESSAGES,
  NEWSLETTERS_DATA,
} from '../data/branchData'
import { EDITION_COVER_CLASSES } from '../utils/uiTokens'

const TICKER_ITEMS = [
  'ICMICPS-2026 · 8 Technical Tracks',
  'AI & Machine Intelligence',
  'Cyber-Physical Systems',
  'Drone Workshop · 3 Days',
  'BGI Hackathon · 16–17 May',
  'Robotics Workshop',
  'IEEE Xtreme',
  '4 STEM Outreach Drives',
  'IEEE Day Tech Auction · 25 Teams',
  'Newsletters 27.1 · 27.2 · 27.3',
]

const GALLERY_FILTERS = ['All', 'ICMICPS 2026', 'Onboarding 2026', 'Tech Auction 2026'] as const
type GalleryFilter = (typeof GALLERY_FILTERS)[number]

const FLAGSHIP_IDS = [
  'drone-workshop-2027',
  'bgi-hackathon-2027',
  'robotics-workshop-2027',
  'conference-2027',
]

const SHORT_DATES: Record<string, string> = {
  'drone-workshop-2027': '10–12 APR',
  'bgi-hackathon-2027': '16–17 MAY',
  'robotics-workshop-2027': 'AUG 2027',
  'conference-2027': '17–18 NOV',
}

function matchesFilter(tag: string, filter: GalleryFilter): boolean {
  if (filter === 'All') return true
  if (filter === 'Tech Auction 2026') {
    return tag === 'Tech Auction 2026' || tag === 'Leadership 2026'
  }
  return tag === filter
}

export function HomePage() {
  const { openEventModal, openLightbox } = useBranch()
  const navigate = useNavigate()
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All')

  // Curated hero showcase photos: packed "What is IEEE?" auditorium leads cleanly
  const heroMain = GALLERY_ITEMS[3]
  const heroSideTop = GALLERY_ITEMS[2]
  const heroSideBottom = GALLERY_ITEMS[5]

  // Bento "All" shows only the 4 remaining photos so zero Hero photos repeat on this scroll
  const allBentoOrder = [
    GALLERY_ITEMS[0], // Souvenir unveiling (7 cols)
    GALLERY_ITEMS[6], // Organizing committee (5 cols)
    GALLERY_ITEMS[1], // ICMICPS volunteers (6 cols)
    GALLERY_ITEMS[4], // Onboarding pillars (6 cols)
  ]

  const displayedGallery =
    galleryFilter === 'All'
      ? allBentoOrder
      : GALLERY_ITEMS.filter((item) => matchesFilter(item.tag, galleryFilter))

  const flagshipEvents = FLAGSHIP_IDS.map((id) => EVENTS_DATA.find((e) => e.id === id)).filter(
    (e): e is (typeof EVENTS_DATA)[number] => Boolean(e),
  )

  return (
    <PageShell>
      {/* 1. Optical Process Cyan C × White Mesh Hero */}
      <section className="cyan-white-hero overflow-hidden border-b border-[var(--border)] pt-[100px]">
        <div aria-hidden="true" className="optical-dots pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
          {/* Editorial Centerpiece Header */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#00b5e2]/40 bg-white/80 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#00557d] shadow-xs backdrop-blur-sm dark:border-[#00b5e2]/40 dark:bg-[#00b5e2]/12 dark:text-[#7ce1f8]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#00b5e2]" />
              {BRANCH_INFO.branchCode} · Region 10 · IEEE MP Section
            </p>

            <h1 className="mt-6 text-[2.45rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-[var(--ink)] sm:text-[3.7rem] lg:text-[4.65rem]">
              IEEE Student Branch{' '}
              <span className="text-cyan-gradient">SDBC</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {BRANCH_INFO.ethos}{' '}
              <span className="text-[var(--ink-muted)]">
                Sushila Devi Bansal College — SDBCT &amp; SDBCE, Indore.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <SpecularButton
                size="md"
                radius={999}
                tint="#0b0f14"
                tintOpacity={1}
                textColor="#ffffff"
                lineColor="#67e8f9"
                baseColor="#334155"
                intensity={1.1}
                idleIntensity={0.42}
                shineSize={12}
                shineFade={36}
                thickness={1.4}
                glow={1.2}
                followMouse
                proximity={240}
                onClick={() => navigate('/join-ieee')}
              >
                Become a member
                <ArrowRight className="size-4" aria-hidden="true" />
              </SpecularButton>

              <Link
                to="/event"
                className="inline-flex items-center gap-2 rounded-full border border-[#0b0f14]/15 bg-white/85 px-6 py-3 text-[15px] font-bold text-[#0b0f14] shadow-xs backdrop-blur-sm transition-colors hover:border-[#00b5e2] hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
              >
                2027 Activity Plan
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Architectural Frosted-Glass Photo Stage */}
          <Reveal delay={0.08} className="glass-frame mx-auto mt-12 rounded-[26px] p-3 sm:p-4 lg:mt-14">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4">
              <button
                type="button"
                onClick={() => openLightbox(GALLERY_ITEMS, 3)}
                aria-label={`Open photo: ${heroMain.title}`}
                className="group relative h-full w-full overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] lg:col-span-8 dark:bg-[#0f1620] dark:ring-white/10"
              >
                <img
                  src={heroMain.src}
                  alt={heroMain.alt ?? heroMain.caption}
                  className="aspect-[16/10] w-full object-cover object-[50%_38%] transition-opacity duration-150 group-hover:opacity-92 lg:aspect-auto lg:h-full"
                />
              </button>

              <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1 lg:gap-4">
                <button
                  type="button"
                  onClick={() => openLightbox(GALLERY_ITEMS, 2)}
                  aria-label={`Open photo: ${heroSideTop.title}`}
                  className="group overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] dark:bg-[#0f1620] dark:ring-white/10"
                >
                  <img
                    src={heroSideTop.src}
                    alt={heroSideTop.alt ?? heroSideTop.caption}
                    className="aspect-[16/10] w-full object-cover object-[50%_22%] transition-opacity duration-150 group-hover:opacity-92"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openLightbox(GALLERY_ITEMS, 5)}
                  aria-label={`Open photo: ${heroSideBottom.title}`}
                  className="group overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] dark:bg-[#0f1620] dark:ring-white/10"
                >
                  <img
                    src={heroSideBottom.src}
                    alt={heroSideBottom.alt ?? heroSideBottom.caption}
                    className="aspect-[16/10] w-full object-cover object-[50%_35%] transition-opacity duration-150 group-hover:opacity-92"
                  />
                </button>
              </div>
            </div>

            {/* Clean Numeric Strip Inside Frame (Zero Face Overlap) */}
            <div className="mt-3 grid grid-cols-2 divide-x divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.05] bg-white/85 sm:grid-cols-4 sm:divide-y-0 dark:divide-white/10 dark:border-white/10 dark:bg-[#0b121b]/85">
              {[
                { value: '46', label: '2027 Activities' },
                { value: '24', label: 'Talk Series' },
                { value: '25', label: 'Tech Auction Teams' },
                { value: '08', label: 'ICMICPS Tracks' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-3.5 text-center sm:py-4">
                  <p className="text-2xl font-extrabold leading-none tracking-[-0.03em] tabular-nums text-[#0b0f14] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11.5px] font-semibold text-[#525d6b] dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Subtle Signal Marquee Strip */}
      <div
        aria-label="Branch initiatives"
        className="ticker-shell overflow-hidden border-b border-[var(--border)] bg-[#f4fbfe] py-3.5 dark:bg-[#0a121a]"
      >
        <div className="ticker-track flex items-center gap-8 text-[12px] font-bold uppercase tracking-[0.14em] text-[#00557d] dark:text-[#7ce1f8]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex shrink-0 items-center gap-8">
              <span>{item}</span>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#00b5e2]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Asymmetric Editorial Bento Gallery */}
      <section className="cyan-white-band py-20 lg:py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Highlights of events"
            title="Real moments from SDBC."
            description="Snapshots from ICMICPS 2026, IEEE Onboarding, and Tech Auction 2026."
            action={
              <Link
                to="/event"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00629b] hover:underline dark:text-[#5cd8f5]"
              >
                All events <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />

          {/* Interactive Filter Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {GALLERY_FILTERS.map((filter) => {
              const active = galleryFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setGalleryFilter(filter)}
                  className={`relative isolate rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-transparent text-white dark:text-[#070b10]'
                      : 'border-[var(--border)] bg-white/90 text-[var(--ink-secondary)] hover:border-[#00b5e2]/60 dark:bg-white/[0.04]'
                  }`}
                >
                  {active && (
                    <SlidingPill
                      layoutId="home-gallery-pill"
                      className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>

          <div
            className={`mt-8 grid grid-cols-1 gap-5 ${
              galleryFilter === 'All'
                ? 'md:grid-cols-12'
                : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {displayedGallery.map((item, idx) => {
              const realIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id)
              const bentoSpan =
                galleryFilter !== 'All'
                  ? ''
                  : idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                      ? 'md:col-span-5'
                      : 'md:col-span-6'

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(GALLERY_ITEMS, realIndex >= 0 ? realIndex : 0)}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00b5e2]/60 hover:shadow-[0_14px_34px_-18px_rgba(0,140,178,0.34)] ${bentoSpan}`}
                >
                  <div className="overflow-hidden bg-[var(--bg-subtle)]">
                    <img
                      src={item.src}
                      alt={item.alt ?? item.caption}
                      loading="lazy"
                      className={`w-full object-cover object-[50%_20%] transition-opacity duration-150 group-hover:opacity-92 ${
                        galleryFilter === 'All' && idx <= 1
                          ? 'aspect-[16/10] md:h-[310px] md:aspect-auto'
                          : 'aspect-[16/10]'
                      }`}
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 px-4 py-3.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#007aa6] dark:text-[#5cd8f5]">
                        {item.tag}
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-bold leading-snug text-[var(--ink)]">
                        {item.title}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[#00b5e2]"
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Framed Obsidian Spotlight — 2027 Flagship Roadmap */}
      <section className="bg-[var(--bg)] py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="obsidian-spotlight overflow-hidden rounded-[28px] border border-white/10 p-7 text-white shadow-[0_30px_80px_-28px_rgba(0,40,60,0.48)] sm:p-10 lg:p-14">
            <SectionHeader
              dark
              kicker="Upcoming events · 2027"
              title="Flagship calendar."
              description="Four anchor builds from our 46-activity Annual Activity Plan — tap any card for details and RSVP."
              action={
                <Link
                  to="/event"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00b5e2] px-5 py-2.5 text-sm font-bold text-[#070b10] transition-colors hover:bg-[#5cd8f5]"
                >
                  Full 46-activity plan
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="relative mt-10">
              {/* Subtle connecting cyan timeline guide on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-[29px] hidden h-px bg-gradient-to-r from-[#00b5e2]/20 via-[#00b5e2]/65 to-[#00b5e2]/20 lg:block"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {flagshipEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => openEventModal(ev)}
                    className="group relative flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.045] p-5 text-left backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00b5e2]/70 hover:bg-white/[0.08]"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00b5e2]/45 bg-[#00b5e2]/16 px-3 py-1 text-[11px] font-bold tracking-[0.06em] tabular-nums text-[#7ce1f8]">
                        <Calendar className="size-3" aria-hidden="true" />
                        {SHORT_DATES[ev.id] ?? ev.displayDate}
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold leading-snug text-white">
                        {ev.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-slate-300">
                        {ev.subtitle}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold text-slate-300">
                      <span>{ev.format}</span>
                      <span className="inline-flex items-center gap-1 text-[#5cd8f5] transition-colors group-hover:text-white">
                        Details <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Tactile Newsletter Covers (27.1–27.3) & Leadership Messages */}
      <section className="cyan-white-band py-20 lg:py-24">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Newsletter Magazine Covers */}
          <div className="lg:col-span-7">
            <SectionHeader
              kicker="Newsletter"
              title="2027 Editions."
              action={
                <Link
                  to="/newsletter"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00629b] hover:underline dark:text-[#5cd8f5]"
                >
                  Open reader <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {NEWSLETTERS_DATA.map((issue, idx) => {
                const darkCover = idx === 1
                return (
                  <Link
                    key={issue.id}
                    to="/newsletter"
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(0,110,148,0.4)] ${
                      EDITION_COVER_CLASSES[idx % EDITION_COVER_CLASSES.length]
                    } ${
                      darkCover
                        ? 'border-white/15 text-white'
                        : 'border-black/[0.07] text-[#0b0f14]'
                    }`}
                    style={{ minHeight: '238px' }}
                  >
                    <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em]">
                      <span className={darkCover ? 'text-[#7ce1f8]' : 'text-[#004e7c]'}>
                        IEEE SDBC
                      </span>
                      <span className={`tabular-nums ${darkCover ? 'text-slate-300' : 'text-[#1e293b]'}`}>
                        {issue.publishedDate}
                      </span>
                    </div>

                    <div className="mt-8">
                      <p
                        className={`text-5xl font-extrabold leading-none tracking-[-0.045em] tabular-nums ${
                          darkCover ? 'text-white' : 'text-[#0b0f14]'
                        }`}
                      >
                        {issue.editionCode}
                      </p>
                      <p
                        className={`mt-3 line-clamp-2 text-[13px] font-bold leading-snug ${
                          darkCover ? 'text-slate-200' : 'text-[#1e293b]'
                        }`}
                      >
                        {issue.title}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Leadership Messages */}
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Leadership"
              title="Messages."
              action={
                <Link
                  to="/about-branch"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00629b] hover:underline dark:text-[#5cd8f5]"
                >
                  About Branch <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="mt-8 space-y-3.5">
              {LEADERSHIP_MESSAGES.map((msg) => (
                <Link
                  key={msg.id}
                  to="/about-branch"
                  className="surface-card surface-card-interactive group flex items-start gap-4 rounded-2xl p-5"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00b5e2]/15 text-[#00629b] dark:text-[#5cd8f5]">
                    <Quote className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-extrabold text-[var(--ink)]">{msg.heading}</p>
                    <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">
                      {msg.designationPlaceholder}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[#00b5e2]"
                  />
                </Link>
              ))}

              <Link
                to="/position-holders"
                className="group flex items-center justify-between rounded-2xl bg-[#0b0f14] px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-[#00629b] dark:border dark:border-white/15 dark:bg-white/[0.06] dark:hover:bg-[#00b5e2] dark:hover:text-[#070b10]"
              >
                <span>Position holders &amp; past tenure</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sculptural Process Cyan C × White Signal Closing Band */}
      <section className="bg-[var(--bg)] pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="cyan-white-cta overflow-hidden rounded-[28px] border border-[#00b5e2]/35 px-7 py-12 text-[#0b0f14] shadow-[0_24px_60px_-28px_rgba(0,140,178,0.38)] sm:px-12 sm:py-14 dark:border-[#00b5e2]/30 dark:text-white">
            {/* Subtle geometric signal arcs motif */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="pointer-events-none absolute -right-24 -top-24 size-[380px] text-[#00b5e2]/30 dark:text-[#00b5e2]/25"
              fill="none"
            >
              <circle cx="210" cy="210" r="78" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="210" cy="210" r="126" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="210" cy="210" r="174" stroke="currentColor" strokeWidth="1.5" />
            </svg>

            <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#004e7c] dark:text-[#7ce1f8]">
                  IEEE Region 10 · India Council · MP Section · {BRANCH_INFO.branchCode}
                </p>
                <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                  {BRANCH_INFO.ethos}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/join-ieee"
                  className="rounded-full bg-[#0b0f14] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#00629b] dark:bg-white dark:text-[#070b10] dark:hover:bg-[#d8f4fb]"
                >
                  Become a member
                </Link>
                <Link
                  to="/contact"
                  className="rounded-full border border-[#0b0f14]/20 bg-white/80 px-5 py-3 text-sm font-bold text-[#0b0f14] backdrop-blur-sm transition-colors hover:bg-white dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                >
                  Contact &amp; Feedback
                </Link>
                <a
                  href={BRANCH_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-[#0b0f14]/20 bg-white/80 text-[#0b0f14] backdrop-blur-sm transition-colors hover:bg-white dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                >
                  <LinkedinIcon className="size-4" />
                </a>
                <a
                  href={BRANCH_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-[#0b0f14]/20 bg-white/80 text-[#0b0f14] backdrop-blur-sm transition-colors hover:bg-white dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                >
                  <InstagramIcon className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
