import { Info, Mail, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { CampusBadge } from '../components/CampusBadge'
import { HolderCardModal } from '../components/HolderCardModal'
import { PageShell, SlidingPill } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { useBranch } from '../context/BranchContext'
import { BRANCH_INFO, TEAM_DATA } from '../data/branchData'
import type { CampusCode, TeamGroup, TeamMember } from '../types'
import { getBrandTone } from '../utils/uiTokens'

const GROUPS: ('All' | TeamGroup)[] = [
  'All',
  'Faculty Advisors',
  'Core ExeCom',
  'Technical Leads',
]

const TENURES: ('2027' | '2026')[] = ['2027', '2026']
const CAMPUSES: ('All' | CampusCode)[] = ['All', 'SDBCT', 'SDBCE']

export function PositionHoldersPage() {
  const [tenure, setTenure] = useState<'2027' | '2026'>('2027')
  const [campus, setCampus] = useState<'All' | CampusCode>('All')
  const [group, setGroup] = useState<'All' | TeamGroup>('All')
  const [selectedHolder, setSelectedHolder] = useState<TeamMember | null>(null)
  const { pushToast } = useBranch()

  const openStudentCard = (member: TeamMember) => {
    if (!member.cardProfile) return
    setSelectedHolder(member)
  }

  const filtered = TEAM_DATA.filter((m) => {
    if (m.tenure !== tenure) return false
    if (campus !== 'All' && m.campus !== campus && m.campus !== 'Joint') return false
    if (group !== 'All' && m.group !== group) return false
    return true
  })

  return (
    <PageShell>
      <PageHero
        kicker={`Position holders · ${tenure} · SDBCT & SDBCE`}
        title="Office bearers across both campus buildings."
        description={`Leadership teams sharing one campus — SDBCT (Technology · T) and SDBCE (Engineering · E) — guiding ${BRANCH_INFO.shortName}. Click any student card to reveal their interactive profile.`}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Roster Note */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#00b5e2]/30 bg-[#00b5e2]/8 p-4 text-sm text-[var(--ink-secondary)]">
          <Info className="mt-0.5 size-4 shrink-0 text-[#007aa6] dark:text-[#5cd8f5]" />
          <p>
            <strong className="text-[var(--ink)]">Interactive Student Cards:</strong> Tap any
            student officer card (across 2027 &amp; 2026) to reveal a unique animated card with
            links, flip hints, and hidden easter eggs. Update{' '}
            <code className="text-xs font-semibold">cardProfile.socials</code> in{' '}
            <code className="text-xs font-semibold">src/data/branchData.ts</code> with real
            LinkedIn, Instagram, and email handles.
          </p>
        </div>

        {/* Tenure + Campus + Group Switchers */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
              {TENURES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTenure(t)}
                  className={`relative isolate rounded-full px-4 py-1.5 text-xs font-bold tabular-nums transition-colors ${
                    tenure === t
                      ? 'text-white dark:text-[#070b10]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tenure === t && (
                    <SlidingPill
                      layoutId="holders-tenure-pill"
                      className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                    />
                  )}
                  <span className="relative z-10">
                    {t} {t === '2027' ? '(Current)' : '(Past)'}
                  </span>
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
              {CAMPUSES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCampus(c)}
                  className={`relative isolate rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    campus === c
                      ? 'text-[#00557d] dark:text-[#7ce1f8]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {campus === c && (
                    <SlidingPill
                      layoutId="holders-campus-pill"
                      className="bg-[#00b5e2]/18 dark:bg-[#00b5e2]/22"
                    />
                  )}
                  <span className="relative z-10">{c === 'All' ? 'All Campuses' : c}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`relative isolate rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  group === g
                    ? 'border-transparent text-[#00557d] dark:text-[#7ce1f8]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[#00b5e2]/60'
                }`}
              >
                {group === g && (
                  <SlidingPill
                    layoutId="holders-group-pill"
                    className="bg-[#00b5e2]/18 dark:bg-[#00b5e2]/22"
                  />
                )}
                <span className="relative z-10">{g}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member, idx) => {
            const isStudent = Boolean(member.cardProfile)

            return (
              <article
                key={member.id}
                role={isStudent ? 'button' : undefined}
                tabIndex={isStudent ? 0 : undefined}
                aria-label={
                  isStudent
                    ? `Open interactive card for ${member.name} (${member.role})`
                    : undefined
                }
                onClick={isStudent ? () => openStudentCard(member) : undefined}
                onKeyDown={
                  isStudent
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          openStudentCard(member)
                        }
                      }
                    : undefined
                }
                className={`surface-card group flex h-full flex-col justify-between rounded-2xl p-6 ${
                  isStudent
                    ? 'surface-card-interactive cursor-pointer hover:-translate-y-1 hover:border-[#00b5e2]/70 focus-visible:outline-2'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex size-12 shrink-0 items-center justify-center rounded-full text-base font-extrabold ${getBrandTone(idx)}`}
                      >
                        {member.initials}
                      </div>
                      <div>
                        <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                          {member.name}
                        </h2>
                        <p className="text-xs font-bold text-[#007aa6] dark:text-[#5cd8f5]">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    <CampusBadge campus={member.campus} />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {member.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <span className="text-[11.5px] font-semibold tabular-nums text-[var(--ink-muted)]">
                    {member.campus === 'SDBCT'
                      ? 'Technology Building'
                      : member.campus === 'SDBCE'
                        ? 'Engineering Building'
                        : 'Joint Branch'}{' '}
                    · {member.year}
                  </span>

                  <div className="flex items-center gap-2">
                    {isStudent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[10.5px] font-bold text-[var(--ink-muted)] transition-colors group-hover:bg-[#00b5e2]/16 group-hover:text-[#00557d] dark:group-hover:text-[#7ce1f8]">
                        <Sparkles className="size-3" /> Reveal
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        const mail = member.cardProfile?.socials?.email ?? BRANCH_INFO.generalEmail
                        navigator.clipboard?.writeText(mail).catch(() => {})
                        pushToast('Email copied', mail, 'info')
                      }}
                      aria-label={`Copy contact email for ${member.role}`}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] transition-colors hover:border-[#00b5e2] hover:text-[#007aa6] dark:hover:text-[#5cd8f5]"
                    >
                      <Mail className="size-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <HolderCardModal member={selectedHolder} onClose={() => setSelectedHolder(null)} />
    </PageShell>
  )
}
