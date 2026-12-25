import { Info, LayoutGrid, List, Search, Users, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CampusBadge } from '../components/CampusBadge'
import { PageShell, SlidingPill } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/SectionHeader'
import { BRANCH_INFO, IMPACT_METRICS, MEMBERS_DATA } from '../data/branchData'
import type { BranchMember, CampusCode } from '../types'
import { PRIMARY_PILL_BTN, getBrandTone } from '../utils/uiTokens'

const CAMPUSES: ('All' | CampusCode)[] = ['All', 'SDBCT', 'SDBCE']
const YEARS: ('All' | BranchMember['year'])[] = [
  'All',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Year TBA',
]

export function MembersPage() {
  const [query, setQuery] = useState('')
  const [campus, setCampus] = useState<'All' | CampusCode>('All')
  const [year, setYear] = useState<'All' | BranchMember['year']>('All')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')

  const stats = useMemo(() => {
    const total = MEMBERS_DATA.length
    const sdbct = MEMBERS_DATA.filter((m) => m.campus === 'SDBCT').length
    const sdbce = MEMBERS_DATA.filter((m) => m.campus === 'SDBCE').length
    const yearOrder: BranchMember['year'][] = [
      '1st Year',
      '2nd Year',
      '3rd Year',
      '4th Year',
      'Year TBA',
    ]
    const byYear = yearOrder
      .map((label) => {
        const count = MEMBERS_DATA.filter((m) => m.year === label).length
        return { label, count, pct: Math.round((count / total) * 100) }
      })
      .filter((row) => row.count > 0)

    return {
      total,
      campuses: [
        { code: 'SDBCT', label: 'Technology Building (T)', count: sdbct, pct: Math.round((sdbct / total) * 100) },
        { code: 'SDBCE', label: 'Engineering Building (E)', count: sdbce, pct: Math.round((sdbce / total) * 100) },
      ],
      byYear,
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MEMBERS_DATA.filter((m) => {
      if (campus !== 'All' && m.campus !== campus) return false
      if (year !== 'All' && m.year !== year) return false
      if (q) {
        const hay = `${m.name} ${m.campus} ${m.campusLabel} ${m.year} ${m.roleLabel} ${m.officeHistory ?? ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [query, campus, year])

  return (
    <PageShell>
      <PageHero
        kicker={`Members · ${BRANCH_INFO.branchCode} · SDBCT & SDBCE`}
        title="The students behind both campuses."
        description="Official branch member roster spanning SDBCT (Technology · T) and SDBCE (Engineering · E) sharing the Sushila Devi Bansal College campus in Indore."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#00b5e2]/30 bg-[#00b5e2]/8 p-4 text-sm text-[var(--ink-secondary)]">
          <Info className="mt-0.5 size-4 shrink-0 text-[#007aa6] dark:text-[#5cd8f5]" />
          <p>
            <strong className="text-[var(--ink)]">Live Campus Roster:</strong> Showing{' '}
            <strong className="tabular-nums text-[var(--ink)]">{stats.total}</strong> unique members
            ({stats.campuses[0].count} SDBCT · {stats.campuses[1].count} SDBCE). Four duplicate
            SDBCE entries from the sheet (<span className="italic">Nisha Goud</span>,{' '}
            <span className="italic">Garima Shukla</span>,{' '}
            <span className="italic">Rudra Karariya</span>, and{' '}
            <span className="italic">Manthan Tako/Takol</span>) were deduplicated automatically.
          </p>
        </div>

        {/* Metrics + Live Campus & Year Breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="surface-card flex flex-col justify-between rounded-2xl p-5">
                <p className="text-3xl font-extrabold tracking-[-0.035em] tabular-nums text-[#00629b] dark:text-[#5cd8f5]">
                  {metric.value}
                </p>
                <div className="mt-3">
                  <p className="text-xs font-bold text-[var(--ink)]">{metric.label}</p>
                  <p className="mt-0.5 text-[11px] font-medium tabular-nums text-[var(--ink-muted)]">
                    {metric.note}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="surface-card rounded-2xl p-6 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                Campus &amp; Year Breakdown
              </h2>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                From Sheet
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {stats.campuses.map((c) => (
                <div key={c.code}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink)]">
                      <span className="font-bold text-[#007aa6] dark:text-[#5cd8f5]">{c.code}</span>{' '}
                      · {c.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[var(--ink-muted)]">
                      {c.count} ({c.pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00629b] to-[#00b5e2]"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-5">
              {stats.byYear.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-center"
                >
                  <p className="text-lg font-extrabold leading-none tabular-nums text-[var(--ink)]">
                    {row.count}
                  </p>
                  <p className="mt-1 text-[10.5px] font-semibold text-[var(--ink-muted)]">
                    {row.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search & Filter Directory */}
        <div className="mt-14">
          <SectionHeader
            kicker="Full Directory"
            title="Search branch members."
            action={
              <Link
                to="/join-ieee"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold ${PRIMARY_PILL_BTN}`}
              >
                <Users className="size-3.5" /> Not in the Member list? JOIN NOW
              </Link>
            }
          />

          <div className="surface-card mt-6 rounded-2xl p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:max-w-sm">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name, role, campus, or year…"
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

                <div className="inline-flex self-start rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
                  {CAMPUSES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCampus(c)}
                      className={`relative isolate rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                        campus === c
                          ? 'text-white dark:text-[#070b10]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {campus === c && (
                        <SlidingPill
                          layoutId="members-campus-pill"
                          className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                        />
                      )}
                      <span className="relative z-10">{c}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by academic year"
                  value={year}
                  onChange={(e) => setYear(e.target.value as 'All' | BranchMember['year'])}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y === 'All' ? 'All Years' : y}
                    </option>
                  ))}
                </select>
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
                        layoutId="members-view-pill"
                        className="bg-[var(--surface)] shadow-xs"
                      />
                    )}
                    <LayoutGrid className="relative z-10 size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    aria-label="Table view"
                    className={`relative isolate rounded-full p-1.5 transition-colors ${
                      viewMode === 'table'
                        ? 'text-[#007aa6] dark:text-[#5cd8f5]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {viewMode === 'table' && (
                      <SlidingPill
                        layoutId="members-view-pill"
                        className="bg-[var(--surface)] shadow-xs"
                      />
                    )}
                    <List className="relative z-10 size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
            Showing {filtered.length} of {stats.total} members
          </p>

          {filtered.length === 0 ? (
            <div className="surface-card mt-4 rounded-2xl p-10 text-center text-sm text-[var(--ink-muted)]">
              No members match those filters.
            </div>
          ) : viewMode === 'grid' ? (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m, idx) => (
                <article
                  key={m.id}
                  className="surface-card surface-card-interactive rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${getBrandTone(idx)}`}
                      >
                        {m.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-extrabold tracking-[-0.015em] text-[var(--ink)]">
                          {m.name}
                        </h3>
                        <p className="truncate text-xs font-semibold text-[#007aa6] dark:text-[#5cd8f5]">
                          {m.roleLabel}
                        </p>
                      </div>
                    </div>
                    <CampusBadge campus={m.campus} />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs">
                    <span className="font-semibold tabular-nums text-[var(--ink-muted)]">
                      {m.campus === 'SDBCT' ? 'Technology Building' : 'Engineering Building'} ·{' '}
                      {m.year}
                    </span>
                    <span className="text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
                      #{m.srNo}
                    </span>
                  </div>
                  {m.officeHistory && (
                    <p className="mt-2 text-[11px] font-semibold text-[#007aa6] dark:text-[#5cd8f5]">
                      Past Role: {m.officeHistory}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="surface-card mt-4 overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0b0f14] text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                  <tr>
                    <th className="w-16 px-4 py-3.5 text-center">#</th>
                    <th className="px-4 py-3.5">Member</th>
                    <th className="px-4 py-3.5">College</th>
                    <th className="px-4 py-3.5">Year</th>
                    <th className="px-4 py-3.5">Role / History</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {filtered.map((m) => (
                    <tr key={m.id} className="hover:bg-[#00b5e2]/8">
                      <td className="px-4 py-3 text-center text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                        {m.srNo}
                      </td>
                      <td className="px-4 py-3 font-bold text-[var(--ink)]">{m.name}</td>
                      <td className="px-4 py-3">
                        <CampusBadge campus={m.campus} label={m.campusLabel} className="text-[11px]" />
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold tabular-nums text-[var(--ink-secondary)]">
                        {m.year}
                      </td>
                      <td className="px-4 py-3 text-xs font-bold text-[#007aa6] dark:text-[#5cd8f5]">
                        {m.roleLabel}
                        {m.officeHistory && (
                          <span className="ml-2 font-medium text-[var(--ink-muted)]">
                            (Prev: {m.officeHistory})
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  )
}
