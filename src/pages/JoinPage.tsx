import { ArrowUpRight, CheckCircle2, ChevronDown, Sparkles, Ticket } from 'lucide-react'
import { useState } from 'react'
import { PageShell } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/SectionHeader'
import SpecularButton from '../components/SpecularButton'
import { useBranch } from '../context/BranchContext'
import { BRANCH_INFO, CHAPTERS_DATA, MEMBERSHIP_FAQ } from '../data/branchData'
import type { MembershipRecord } from '../types'

const ORIENTATION_PILLARS = [
  {
    title: 'Strong Resume Building',
    detail: 'Enhancing technical skill sets through workshops, certification courses, and practical project mentorship.',
  },
  {
    title: 'Global Opportunities & Networking',
    detail: 'Unlocking access to international student conferences, leadership roles, and collaborative projects worldwide.',
  },
  {
    title: 'Industry Exposure & Resources',
    detail: 'Direct insight from industry experts alongside access to the vast IEEE Xplore digital library research repository.',
  },
]

const BENEFITS = [
  {
    title: 'Technical Resources & Research',
    detail:
      'Access to IEEE publications, digital learning platforms, standards, and discounted registration rates for IEEE conferences such as ICMICPS-2026.',
  },
  {
    title: 'Leadership & Networking',
    detail:
      'Serve as student organizers, content coordinators, or branch officers, and connect with faculty advisors, industry leaders, and MP Section student branches.',
  },
  {
    title: 'Events & Workshops',
    detail:
      'Early access to hackathons, coding competitions, technical auctions, workshops, and IEEE Day celebrations across SDBCT & SDBCE.',
  },
  {
    title: 'Cost-Effective Dues',
    detail:
      'Student memberships are offered at a fraction of full professional membership dues, giving maximum technical value throughout your degree.',
  },
]

const TRACKS = [
  {
    id: 'student',
    badge: 'Most Popular',
    title: 'IEEE Student Member',
    subtitle: 'Full-time undergraduate students at SDBC',
    points: [
      'Affiliate with branch code STB02821A',
      'IEEE Spectrum & Student member portal access',
      'Priority seats for hands-on PCB & AI bootcamps',
      'Eligible for IEEEXtreme & Region 10 contests',
    ],
  },
  {
    id: 'wie',
    badge: 'Affinity Add-On',
    title: 'WIE Affinity Member',
    subtitle: 'Inclusive mentoring & STEM leadership circle',
    points: [
      'Peer portfolio & internship mentorship roundtables',
      'Travel grant & scholarship guidance workshops',
      'Outreach leadership & speaker opportunities',
      'Open to all IEEE members supporting inclusion',
    ],
  },
  {
    id: 'society',
    badge: 'Deep-Dive',
    title: 'Society Track Affiliate',
    subtitle: 'Computer Society, Robotics, Embedded & AI SIGs',
    points: [
      'Weekly project sprints & hardware checkout bank',
      'Co-author opportunities for ICMICPS tracks',
      'Pathway to Executive Committee volunteer roles',
      'Hands-on repo & LaTeX paper review clinics',
    ],
  },
]

export function JoinPage() {
  const { submitMembershipInterest, memberships, pushToast } = useBranch()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('CSE')
  const [year, setYear] = useState('1st Year')
  const [track, setTrack] = useState('IEEE Student Member')
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Computer Society'])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [latestRecord, setLatestRecord] = useState<MembershipRecord | null>(
    memberships[0] ?? null,
  )

  const toggleInterest = (name: string) => {
    setSelectedInterests((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (fullName.trim().length < 2) {
      pushToast('Please enter your full name', undefined, 'warning')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      pushToast('Please enter a valid email address', undefined, 'warning')
      return
    }
    const created = submitMembershipInterest({
      fullName: fullName.trim(),
      email: email.trim(),
      department,
      year,
      track,
      interests: selectedInterests,
    })
    setLatestRecord(created)
    setFullName('')
    setEmail('')
  }

  return (
    <PageShell>
      <PageHero
        kicker={`Join IEEE · ${BRANCH_INFO.branchCode}`}
        title="Join the engineers building what comes next."
        description="Choose a pathway below and submit your interest ticket (saved locally in this frontend preview). Official global enrollment happens on ieee.org."
      />

      {/* Membership Benefits */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Student Membership Benefits"
          title="Why join IEEE Student Branch SDBC."
          description="Connecting SDBCT & SDBCE students with campus-level opportunities and global IEEE resources."
        />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.title} className="surface-card surface-card-interactive rounded-2xl p-5">
              <h2 className="text-base font-extrabold tracking-[-0.015em] text-[var(--ink)]">
                {b.title}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
                {b.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Orientation Core Membership Pillars + Real Photo */}
        <div className="surface-card mt-10 grid grid-cols-1 overflow-hidden rounded-[24px] lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007aa6] dark:text-[#5cd8f5]">
              From Orientation 2026
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] text-[var(--ink)]">
              Three Core Pillars of IEEE Student Membership
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ORIENTATION_PILLARS.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
                >
                  <h3 className="text-sm font-extrabold text-[var(--ink)]">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <figure className="flex flex-col border-t border-[var(--border)] bg-[var(--bg-subtle)] lg:col-span-5 lg:border-l lg:border-t-0">
            <img
              src="./images/events/onboarding-2026-pillars.jpg"
              alt="The three pillars of IEEE student membership presentation at SDBC"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-[50%_22%] lg:aspect-auto lg:h-full lg:min-h-[260px]"
            />
            <figcaption className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--ink-muted)]">
              The three pillars of IEEE student membership—Strong Resume, Opportunities, and
              Exposure.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Tracks */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRACKS.map((t, idx) => (
            <div
              key={t.id}
              className={`flex flex-col justify-between rounded-[24px] border p-6 ${
                idx === 0
                  ? 'obsidian-spotlight border-[#00b5e2]/50 text-white shadow-xl'
                  : 'surface-card'
              }`}
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em] ${
                    idx === 0
                      ? 'bg-[#00b5e2] text-[#070b10]'
                      : 'bg-[#00b5e2]/14 text-[#00557d] dark:text-[#7ce1f8]'
                  }`}
                >
                  <Sparkles className="size-3" /> {t.badge}
                </span>
                <h2
                  className={`mt-4 text-2xl font-extrabold tracking-[-0.025em] ${
                    idx === 0 ? 'text-white' : 'text-[var(--ink)]'
                  }`}
                >
                  {t.title}
                </h2>
                <p
                  className={`mt-1 text-xs ${
                    idx === 0 ? 'text-slate-300' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {t.subtitle}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {t.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`mt-0.5 size-4 shrink-0 ${
                          idx === 0 ? 'text-[#5cd8f5]' : 'text-[#00b5e2]'
                        }`}
                      />
                      <span className={idx === 0 ? 'text-slate-200' : 'text-[var(--ink-secondary)]'}>
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              {idx === 0 ? (
                <SpecularButton
                  size="sm"
                  radius={999}
                  tint="#121a24"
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
                  className="mt-6 w-full"
                  onClick={() => {
                    setTrack(t.title)
                    document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Select {t.title}
                </SpecularButton>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTrack(t.title)
                    document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="mt-6 w-full rounded-full bg-[#0b0f14] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                >
                  Select {t.title}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Form + FAQ */}
      <section
        id="interest-form"
        className="cyan-white-band border-t border-[var(--border)] py-16 lg:py-20"
      >
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeader
              kicker="Branch Interest Form"
              title="Reserve your onboarding slot."
              description="Frontend-only submission stored locally in your browser so you can preview the full ticket workflow."
            />

            <form
              onSubmit={handleSubmit}
              className="surface-card mt-7 space-y-4 rounded-[24px] p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="join-name" className="block text-xs font-bold text-[var(--ink)]">
                    Full Name *
                  </label>
                  <input
                    id="join-name"
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="join-email" className="block text-xs font-bold text-[var(--ink)]">
                    Email Address *
                  </label>
                  <input
                    id="join-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="join-dept" className="block text-xs font-bold text-[var(--ink)]">
                    Department
                  </label>
                  <select
                    id="join-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                  >
                    <option value="CSE">CSE / AI / Data Science</option>
                    <option value="IT">Information Technology</option>
                    <option value="ECE">Electronics &amp; Communication</option>
                    <option value="EE">Electrical Engineering</option>
                    <option value="ME">Mechanical Engineering</option>
                    <option value="CE">Civil Engineering</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="join-year" className="block text-xs font-bold text-[var(--ink)]">
                    Current Year
                  </label>
                  <select
                    id="join-year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>Final Year</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="join-track" className="block text-xs font-bold text-[var(--ink)]">
                  Preferred Track
                </label>
                <select
                  id="join-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                >
                  {TRACKS.map((t) => (
                    <option key={t.id} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs font-bold text-[var(--ink)]">Technical Cells of Interest</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CHAPTERS_DATA.map((c) => {
                    const active = selectedInterests.includes(c.shortName)
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleInterest(c.shortName)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                          active
                            ? 'border-[#0b0f14] bg-[#0b0f14] text-white dark:border-[#00b5e2] dark:bg-[#00b5e2] dark:text-[#070b10]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:border-[#00b5e2]/60'
                        }`}
                      >
                        {c.shortName}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <a
                  href="https://www.ieee.org/membership/join/index.html"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                >
                  Official IEEE Global Portal <ArrowUpRight className="size-3.5" />
                </a>
                <button
                  type="submit"
                  className="rounded-full bg-[#0b0f14] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                >
                  Generate Preview Ticket
                </button>
              </div>
            </form>

            {latestRecord && (
              <div className="mt-5 rounded-2xl border border-[#00843d]/35 bg-[#00843d]/10 p-5">
                <div className="flex items-start gap-3">
                  <Ticket className="mt-0.5 size-5 shrink-0 text-[#00843d] dark:text-[#78be20]" />
                  <div>
                    <p className="text-base font-extrabold tabular-nums text-[var(--ink)]">
                      Interest Ticket Ready · {latestRecord.refId}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {latestRecord.fullName} · {latestRecord.department} ({latestRecord.year}) ·{' '}
                      {latestRecord.track}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                      Interests: {latestRecord.interests.join(', ') || 'General Branch'} · Stored
                      only in your browser localStorage.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <SectionHeader kicker="Questions" title="Membership FAQ." />
            <div className="mt-7 space-y-2.5">
              {MEMBERSHIP_FAQ.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={faq.q} className="surface-card overflow-hidden rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-[var(--ink)]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-[#00b5e2] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="border-t border-[var(--border)] px-5 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
