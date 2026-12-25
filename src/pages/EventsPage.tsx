import { Bookmark, Download, LayoutGrid, List, Search, Ticket, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EventCard } from '../components/EventCard'
import { PageShell, SlidingPill } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/SectionHeader'
import { useBranch } from '../context/BranchContext'
import { ANNUAL_PLAN_2027, BRANCH_INFO, EVENTS_DATA } from '../data/branchData'
import type { AnnualPlanCategory, EventCategory } from '../types'

type StatusTab = 'all' | 'upcoming' | 'past' | 'saved' | 'rsvps'

const CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Flagship',
  'Workshop',
  'Hackathon',
  'Seminar',
  'Competition',
]

const PLAN_MONTHS = [
  'All',
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
  'To be decided',
] as const

const PLAN_CATEGORIES: ('All' | AnnualPlanCategory)[] = [
  'All',
  'Talk Series',
  'Competition',
  'Workshop',
  'Outreach',
  'Flagship',
  'Newsletter',
  'Hackathon',
  'Industry Visit',
  'Conference',
]

/* Harmonized Process Cyan C × White × Obsidian badge palette */
const PLAN_BADGE: Record<AnnualPlanCategory, string> = {
  Flagship: 'bg-[#0b0f14] text-white dark:bg-[#00b5e2] dark:text-[#070b10]',
  Conference: 'bg-[#0b0f14] text-white dark:bg-[#00b5e2] dark:text-[#070b10]',
  Hackathon: 'bg-[#00629b]/14 text-[#004e7c] dark:bg-white/14 dark:text-slate-100',
  Workshop: 'bg-[#00b5e2]/16 text-[#00557d] dark:bg-[#00b5e2]/20 dark:text-[#7ce1f8]',
  Competition: 'bg-[#00b5e2]/12 text-[#00557d] dark:bg-[#00b5e2]/16 dark:text-[#7ce1f8]',
  Outreach: 'bg-[#009ca6]/14 text-[#005f63] dark:bg-[#00b5e2]/14 dark:text-[#7ce1f8]',
  'Talk Series': 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]',
  'Industry Visit': 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]',
  Newsletter: 'border border-[#00b5e2]/30 bg-white text-[#00557d] dark:bg-white/8 dark:text-slate-200',
}

function downloadPlanCsv(): void {
  const header = ['S. No.', 'Month', 'Proposed Date / Duration', 'Planned Event / Activity', 'Category']
  const rows = ANNUAL_PLAN_2027.map((item) => [
    String(item.sno),
    item.month,
    item.proposedDate,
    item.title,
    item.category,
  ])
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(','))
    .join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'ieee-sdbc-annual-activity-plan-2027.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function EventsPage() {
  const { bookmarks, rsvps, pushToast } = useBranch()
  const [query, setQuery] = useState('')
  const [statusTab, setStatusTab] = useState<StatusTab>('all')
  const [category, setCategory] = useState<'All' | EventCategory>('All')
  const [viewMode, setViewMode] = useState<'grid' | 'row'>('grid')

  const [planQuery, setPlanQuery] = useState('')
  const [planMonth, setPlanMonth] = useState<string>('All')
  const [planCat, setPlanCat] = useState<'All' | AnnualPlanCategory>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EVENTS_DATA.filter((ev) => {
      if (statusTab === 'upcoming' && ev.status !== 'upcoming') return false
      if (statusTab === 'past' && ev.status !== 'past') return false
      if (statusTab === 'saved' && !bookmarks.includes(ev.id)) return false
      if (statusTab === 'rsvps' && !rsvps[ev.id]) return false
      if (category !== 'All' && ev.category !== category) return false
      if (q) {
        const hay = `${ev.title} ${ev.summary} ${ev.venue} ${ev.chapter} ${ev.tags.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [query, statusTab, category, bookmarks, rsvps])

  const filteredPlan = useMemo(() => {
    const q = planQuery.trim().toLowerCase()
    return ANNUAL_PLAN_2027.filter((item) => {
      if (planMonth !== 'All' && item.month !== planMonth) return false
      if (planCat !== 'All' && item.category !== planCat) return false
      if (q) {
        const hay = `${item.sno} ${item.month} ${item.proposedDate} ${item.title} ${item.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [planQuery, planMonth, planCat])

  const rsvpCount = Object.keys(rsvps).length

  return (
    <PageShell>
      <PageHero
        kicker={`Event · Annual Activity Plan – 2027 · ${BRANCH_INFO.branchCode}`}
        title="Upcoming events, 2026 highlights & full 2027 plan."
        description="Browse real 2026 recaps with photos, inspect 2027 event agendas with local RSVP & .ics exports, or search all 46 planned activities below."
      />

      {/* Featured Events with RSVP */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <SectionHeader
          kicker="Featured Upcoming Events"
          title="Open agendas, RSVP passes & calendar invites."
        />

        <div className="surface-card mt-6 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `All (${EVENTS_DATA.length})` },
                  {
                    id: 'upcoming',
                    label: `Upcoming 2027 (${EVENTS_DATA.filter((e) => e.status === 'upcoming').length})`,
                  },
                  {
                    id: 'past',
                    label: `2026 Highlights (${EVENTS_DATA.filter((e) => e.status === 'past').length})`,
                  },
                  { id: 'saved', label: `Saved (${bookmarks.length})`, icon: Bookmark },
                  { id: 'rsvps', label: `My RSVPs (${rsvpCount})`, icon: Ticket },
                ] as { id: StatusTab; label: string; icon?: typeof Bookmark }[]
              ).map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusTab(tab.id)}
                    className={`relative isolate inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      statusTab === tab.id
                        ? 'text-white dark:text-[#070b10]'
                        : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {statusTab === tab.id && (
                      <SlidingPill
                        layoutId="events-status-pill"
                        className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                      />
                    )}
                    {Icon && <Icon className="relative z-10 size-3.5" />}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 lg:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search featured events…"
                  className="w-full rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] py-2 pl-10 pr-8 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`relative isolate rounded-full p-1.5 transition-colors ${
                    viewMode === 'grid'
                      ? 'text-[#007aa6] dark:text-[#5cd8f5]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {viewMode === 'grid' && (
                    <SlidingPill
                      layoutId="events-view-pill"
                      className="bg-[var(--surface)] shadow-xs"
                    />
                  )}
                  <LayoutGrid className="relative z-10 size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('row')}
                  aria-label="Agenda list view"
                  className={`relative isolate rounded-full p-1.5 transition-colors ${
                    viewMode === 'row'
                      ? 'text-[#007aa6] dark:text-[#5cd8f5]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {viewMode === 'row' && (
                    <SlidingPill
                      layoutId="events-view-pill"
                      className="bg-[var(--surface)] shadow-xs"
                    />
                  )}
                  <List className="relative z-10 size-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-3.5">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Track:
            </span>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`relative isolate rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  category === c
                    ? 'text-[#00557d] dark:text-[#7ce1f8]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {category === c && (
                  <SlidingPill
                    layoutId="events-track-pill"
                    className="bg-[#00b5e2]/18 dark:bg-[#00b5e2]/22"
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card mt-8 rounded-2xl p-10 text-center text-sm text-[var(--ink-muted)]">
            No matching featured events.{' '}
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setStatusTab('all')
                setCategory('All')
              }}
              className="font-bold text-[#007aa6] underline dark:text-[#5cd8f5]"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} layout="grid" />
            ))}
          </div>
        ) : (
          <div className="mt-8 space-y-3.5">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} layout="row" />
            ))}
          </div>
        )}
      </section>

      {/* Complete 46-Row Annual Activity Plan – 2027 */}
      <section className="cyan-white-band border-t border-[var(--border)] py-16 lg:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Official Calendar · 46 Entries"
            title="Annual Activity Plan – 2027"
            description="Complete schedule of all 46 planned IEEE Student Branch SDBC activities from January through December 2027."
            action={
              <button
                type="button"
                onClick={() => {
                  downloadPlanCsv()
                  pushToast('2027 Activity Plan exported (.csv)', '46 rows downloaded', 'success')
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#0b0f14] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
              >
                <Download className="size-4" /> Export CSV
              </button>
            }
          />

          <div className="surface-card mt-6 flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="text"
                value={planQuery}
                onChange={(e) => setPlanQuery(e.target.value)}
                placeholder="Search any of the 46 activities (e.g. Drone, Talk Series, Newsletter, STEM)…"
                className="w-full rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] py-2 pl-10 pr-4 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                aria-label="Filter plan by month"
                value={planMonth}
                onChange={(e) => setPlanMonth(e.target.value)}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
              >
                {PLAN_MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m === 'All' ? 'All Months' : m}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter plan by category"
                value={planCat}
                onChange={(e) => setPlanCat(e.target.value as 'All' | AnnualPlanCategory)}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
              >
                {PLAN_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-3 text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
            Showing {filteredPlan.length} of {ANNUAL_PLAN_2027.length} planned activities
          </p>

          <div className="surface-card mt-3 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead className="bg-[#0b0f14] text-white">
                <tr className="text-[11px] font-bold uppercase tracking-[0.1em]">
                  <th className="w-16 px-4 py-3.5 text-center">S. No.</th>
                  <th className="w-36 px-4 py-3.5">Month</th>
                  <th className="w-56 px-4 py-3.5">Proposed Date / Duration</th>
                  <th className="px-4 py-3.5">Planned Event / Activity</th>
                  <th className="w-36 px-4 py-3.5">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filteredPlan.map((row, idx) => (
                  <tr
                    key={row.sno}
                    className={
                      idx % 2 === 1
                        ? 'bg-[var(--bg-subtle)]/55 hover:bg-[#00b5e2]/8'
                        : 'bg-[var(--surface)] hover:bg-[#00b5e2]/8'
                    }
                  >
                    <td className="px-4 py-3 text-center text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                      {row.sno}
                    </td>
                    <td className="px-4 py-3 text-xs font-bold text-[var(--ink)]">
                      {row.month}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
                      {row.proposedDate}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[var(--ink)]">{row.title}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${PLAN_BADGE[row.category]}`}
                      >
                        {row.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
