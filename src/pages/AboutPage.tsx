import { ArrowRight, ArrowUpRight, Compass, Globe2, Quote, Shield, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ChapterIcon } from '../components/ChapterIcon'
import { ImagePlaceholder } from '../components/ImagePlaceholder'
import { PageShell, Reveal } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/SectionHeader'
import {
  BRANCH_INFO,
  CHAPTERS_DATA,
  IEEE_RESOURCES,
  LEADERSHIP_MESSAGES,
  MILESTONES,
} from '../data/branchData'
import { getBrandTone } from '../utils/uiTokens'

const HIERARCHY = [
  {
    level: 'LEVEL 01',
    title: 'IEEE Global',
    detail: 'World’s largest technical professional organization advancing technology for humanity.',
    code: 'GLOBAL',
  },
  {
    level: 'LEVEL 02',
    title: 'Region 10 (Asia-Pacific)',
    detail: 'Connects engineering communities, student congresses & awards across Asia-Pacific.',
    code: 'R10',
  },
  {
    level: 'LEVEL 03',
    title: 'India Council',
    detail: 'Umbrella council coordinating IEEE Sections, councils & student branches across India.',
    code: 'INDIA',
  },
  {
    level: 'LEVEL 04',
    title: 'IEEE MP Section',
    detail: 'Madhya Pradesh Section supporting conferences (ICMICPS-2026), chapters & student activities.',
    code: 'MP SECTION',
  },
  {
    level: 'LEVEL 05',
    title: 'IEEE SDBC Student Branch',
    detail: 'Sushila Devi Bansal College (SDBCT & SDBCE), Umaria, A.B. Road, Near Rau, Indore – 453331.',
    code: BRANCH_INFO.branchCode,
    active: true,
  },
]

const DEPARTMENTS = [
  'Computer Science (CSE)',
  'AI / ML',
  'Data Science (DS)',
  'Information Technology (IT)',
  'Electronics & Communication (ECE)',
  'Electrical & Electronics',
  'Mechanical Engineering',
  'Civil Engineering',
]

export function AboutPage() {
  return (
    <PageShell>
      {/* Page Hero */}
      <PageHero
        kicker={`About Branch · ${BRANCH_INFO.branchCode}`}
        title="Engineering community rooted at SDBC Indore."
        description={`Operating out of ${BRANCH_INFO.institution}, connecting engineering and technology students with the global IEEE network under Region 10 (Asia-Pacific), the India Council, and the IEEE Madhya Pradesh Section.`}
      >
        <div className="flex flex-wrap gap-2">
          {DEPARTMENTS.map((dept) => (
            <span
              key={dept}
              className="rounded-full border border-[#00b5e2]/35 bg-white/80 px-3 py-1 text-xs font-semibold text-[#0b0f14] backdrop-blur-sm dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
            >
              {dept}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Message from Directors & Counsellors */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-16 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Leadership Messages"
          title="Message from Directors & Counsellors."
          description={`Guided by our branch ethos: “${BRANCH_INFO.ethos}”`}
        />
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LEADERSHIP_MESSAGES.map((msg) => (
            <article key={msg.id} className="surface-card grid grid-cols-1 overflow-hidden rounded-2xl sm:grid-cols-12">
              <div className="sm:col-span-5">
                <ImagePlaceholder
                  pillar="People"
                  title={msg.imageTitle}
                  caption={msg.imageCaption}
                  dimensions="3:4 Portrait"
                  variant="dark"
                  className="h-full min-h-[220px] w-full"
                  showCaption={false}
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                    {msg.heading}
                  </h3>
                  <Quote className="mt-3 size-5 text-[#00b5e2]" aria-hidden="true" />
                  <p className="mt-2 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
                    {msg.quote}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border)] pt-3">
                  <p className="text-sm font-bold text-[var(--ink)]">{msg.namePlaceholder}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{msg.designationPlaceholder}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Organizational Hierarchy */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeader
          kicker="Organizational Structure & Affiliation"
          title="IEEE Global → Region 10 → India Council → MP Section."
          description="Membership connects students across both SDBCT and SDBCE campuses with IEEE’s global engineering standards, research publications, and regional activities."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HIERARCHY.map((node, i) => (
            <Reveal key={node.code} delay={i * 0.06}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-2xl border p-5 ${
                  node.active
                    ? 'obsidian-spotlight border-[#00b5e2]/55 text-white shadow-lg'
                    : 'surface-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] tabular-nums ${
                        node.active ? 'text-[#5cd8f5]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {node.level}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tabular-nums ${
                        node.active
                          ? 'bg-[#00b5e2] text-[#070b10]'
                          : 'bg-[#00b5e2]/14 text-[#00557d] dark:text-[#7ce1f8]'
                      }`}
                    >
                      {node.code}
                    </span>
                  </div>
                  <h3
                    className={`mt-4 text-lg font-extrabold tracking-[-0.02em] ${
                      node.active ? 'text-white' : 'text-[var(--ink)]'
                    }`}
                  >
                    {node.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      node.active ? 'text-slate-300' : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    {node.detail}
                  </p>
                </div>
                {i < HIERARCHY.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mt-4 hidden text-xs font-bold text-[#007aa6] lg:inline-block dark:text-[#5cd8f5]"
                  >
                    → Feeds into next tier
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="cyan-white-band border-y border-[var(--border)] py-16 lg:py-20">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            {
              icon: Target,
              title: 'Mission',
              body: 'Deliver accessible hands-on engineering workshops, peer mentorship, and research clinics that equip students for industry and higher studies.',
            },
            {
              icon: Globe2,
              title: 'Vision',
              body: 'Be a benchmark IEEE Student Branch in the Madhya Pradesh Section known for technical rigor, impactful prototypes, and collaborative spirit.',
            },
            {
              icon: Shield,
              title: 'Core Values',
              body: 'Curiosity, reproducibility, ethical engineering, open knowledge sharing, and welcoming participation across all departments and years.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="surface-card rounded-2xl p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#00b5e2]/15 text-[#00629b] dark:text-[#5cd8f5]">
                  <Icon className="size-5" />
                </span>
                <h2 className="mt-5 text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Milestone Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Branch Journey"
              title="Key chapters in our growth."
              description="From chartering STB02821A to aligning technical tracks with ICMICPS conferences and hands-on lab bootcamps."
            />
            <figure className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
              <img
                src="./images/events/icmicps-2026-auditorium.jpg"
                alt="Guests, faculty members, and students applauding during the inaugural session of ICMICPS 2026 in the SDBC auditorium"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-[50%_22%]"
              />
              <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
                Guests, faculty members, and students applauding during the inaugural session of
                ICMICPS 2026 in the SDBC auditorium.
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-7">
            <ol className="space-y-6 border-l-2 border-[#00b5e2]/45 pl-6">
              {MILESTONES.map((m, idx) => (
                <Reveal key={m.title} delay={idx * 0.05}>
                  <li className="surface-card relative rounded-2xl p-5">
                    <span className="absolute -left-[31px] top-6 size-3 rounded-full border-2 border-[var(--bg)] bg-[#00b5e2]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums text-[#007aa6] dark:text-[#5cd8f5]">
                      {m.year}
                    </span>
                    <h3 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {m.detail}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/position-holders"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b0f14] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
              >
                Meet Position Holders <ArrowRight className="size-4" />
              </Link>
              <a
                href={BRANCH_INFO.vtoolsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-bold text-[var(--ink)] hover:border-[#00b5e2]"
              >
                <Compass className="size-4 text-[#00b5e2]" /> IEEE vTools Portal
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Tracks & Societies */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Technical Tracks"
            title="Societies, affinity & interest groups."
            description="Active focus cells connecting SDBC students across software, robotics, hardware, WIE mentorship, and AI / cyber-physical research."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CHAPTERS_DATA.map((ch, idx) => (
              <div
                key={ch.id}
                className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex size-10 items-center justify-center rounded-xl ${getBrandTone(idx)}`}
                    >
                      <ChapterIcon name={ch.iconName} className="size-5" />
                    </span>
                    <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10.5px] font-bold tabular-nums text-[var(--ink-muted)]">
                      {ch.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                    {ch.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {ch.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] font-bold text-[#007aa6] dark:text-[#5cd8f5]">
                  {ch.cadence}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <SectionHeader kicker="Official Portals" title="Connected IEEE & SDBC links." />
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {IEEE_RESOURCES.map((res) => (
                <a
                  key={res.code}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card surface-card-interactive flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-sm font-bold text-[var(--ink)] hover:text-[#007aa6] dark:hover:text-[#5cd8f5]"
                >
                  <span className="truncate">{res.title}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-[var(--ink-muted)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
