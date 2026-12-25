import {
  ArrowRight,
  BookOpen,
  Calendar,
  Cpu,
  Image,
  Newspaper,
  Search,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react'
import {
  ANNUAL_PLAN_2027,
  CHAPTERS_DATA,
  EVENTS_DATA,
  GALLERY_ITEMS,
  IEEE_RESOURCES,
  LEADERSHIP_MESSAGES,
  MEMBERS_DATA,
  NEWSLETTERS_DATA,
  TEAM_DATA,
} from '../data/branchData'
import type { BranchEvent, GalleryItem, ToastMessage } from '../types'

export interface SearchItem {
  id: string
  group: string
  title: string
  subtitle: string
  keywords?: string
  action: () => void
  icon: typeof Search
}

interface SearchDeps {
  navigate: (path: string) => void
  openEventModal: (event: BranchEvent) => void
  openLightbox: (items: GalleryItem[], index: number) => void
  pushToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void
}

const EASTER_EGG_KEYWORDS = ['secret', 'easter', 'egg', 'piyush', 'stb02821a']

export function buildSearchIndex({
  navigate,
  openEventModal,
  openLightbox,
}: Omit<SearchDeps, 'pushToast'>): SearchItem[] {
  const pages: SearchItem[] = [
    { id: 'p-home', group: 'Pages', title: 'Home', subtitle: 'Overview, hero gallery & 2027 roadmap', action: () => navigate('/'), icon: ArrowRight },
    { id: 'p-event', group: 'Pages', title: 'Event', subtitle: '2027 plan, 2026 highlights & RSVPs', action: () => navigate('/event'), icon: Calendar },
    { id: 'p-news', group: 'Pages', title: 'Newsletter', subtitle: 'Editions 27.1, 27.2 & 27.3', action: () => navigate('/newsletter'), icon: Newspaper },
    { id: 'p-members', group: 'Pages', title: 'Members', subtitle: 'SDBCT & SDBCE student roster (52)', action: () => navigate('/members'), icon: Users },
    { id: 'p-holders', group: 'Pages', title: 'Position holders', subtitle: '2026 & 2027 office bearers', action: () => navigate('/position-holders'), icon: UserCheck },
    { id: 'p-contact', group: 'Pages', title: 'Contact', subtitle: 'Address, emails & feedback form', action: () => navigate('/contact'), icon: ArrowRight },
    { id: 'p-about', group: 'Pages', title: 'About Branch', subtitle: 'STB02821A, hierarchy & messages', action: () => navigate('/about-branch'), icon: ArrowRight },
    { id: 'p-join', group: 'Pages', title: 'Join IEEE', subtitle: 'Benefits, tracks & membership FAQ', action: () => navigate('/join-ieee'), icon: ArrowRight },
  ]

  const events: SearchItem[] = EVENTS_DATA.map((ev) => ({
    id: `e-${ev.id}`,
    group: 'Events',
    title: ev.title,
    subtitle: `${ev.displayDate} · ${ev.category} · ${ev.venue}`,
    keywords: `${ev.code} ${ev.chapter} ${ev.tags.join(' ')}`,
    action: () => openEventModal(ev),
    icon: Calendar,
  }))

  const planTitlesCovered = new Set(EVENTS_DATA.map((e) => e.title.toLowerCase()))
  const planActivities: SearchItem[] = ANNUAL_PLAN_2027.filter(
    (row) => !planTitlesCovered.has(row.title.toLowerCase()),
  ).map((row) => ({
    id: `ap-${row.sno}`,
    group: '2027 Plan',
    title: row.title,
    subtitle: `${row.month} · ${row.proposedDate} · ${row.category}`,
    keywords: `act-${row.sno} ${row.scheduleStatus}`,
    action: () => navigate('/event'),
    icon: Calendar,
  }))

  const holders: SearchItem[] = TEAM_DATA.map((h) => ({
    id: `h-${h.id}`,
    group: 'Leaders',
    title: `${h.name} (${h.tenure})`,
    subtitle: `${h.role} · ${h.campus === 'Joint' ? 'SDBCT & SDBCE' : h.campus} · ${h.year}`,
    keywords: `${h.group} ${h.focus.join(' ')} ${h.cardProfile?.archetype ?? ''}`,
    action: () => navigate('/position-holders'),
    icon: UserCheck,
  }))

  const members: SearchItem[] = MEMBERS_DATA.map((m) => ({
    id: `m-${m.id}`,
    group: 'Members',
    title: m.name,
    subtitle: `${m.campus} · ${m.year} · ${m.roleLabel}`,
    keywords: `${m.campusLabel} ${m.officeHistory ?? ''}`,
    action: () => navigate('/members'),
    icon: Users,
  }))

  const issues: SearchItem[] = NEWSLETTERS_DATA.map((n) => ({
    id: `n-${n.id}`,
    group: 'Newsletter',
    title: n.title,
    subtitle: `${n.publishedDate} · ${n.pages} pages`,
    keywords: `${n.editionCode} ${n.tags.join(' ')}`,
    action: () => navigate('/newsletter'),
    icon: Newspaper,
  }))

  const tracks: SearchItem[] = CHAPTERS_DATA.map((ch) => ({
    id: `ch-${ch.id}`,
    group: 'Tracks',
    title: ch.name,
    subtitle: ch.tagline,
    keywords: `${ch.code} ${ch.shortName} ${ch.focusAreas.join(' ')}`,
    action: () => navigate('/about-branch'),
    icon: Cpu,
  }))

  const gallery: SearchItem[] = GALLERY_ITEMS.map((g, idx) => ({
    id: `g-${g.id}`,
    group: 'Gallery',
    title: g.title,
    subtitle: `${g.tag} · ${g.pillar}`,
    keywords: g.caption,
    action: () => openLightbox(GALLERY_ITEMS, idx),
    icon: Image,
  }))

  const messages: SearchItem[] = LEADERSHIP_MESSAGES.map((lm) => ({
    id: `lm-${lm.id}`,
    group: 'About',
    title: lm.heading,
    subtitle: lm.roleLabel,
    action: () => navigate('/about-branch'),
    icon: BookOpen,
  }))

  const resources: SearchItem[] = IEEE_RESOURCES.map((r) => ({
    id: `r-${r.code}`,
    group: 'IEEE Links',
    title: r.title,
    subtitle: r.description,
    keywords: `${r.category} ${r.code}`,
    action: () => window.open(r.url, '_blank', 'noopener,noreferrer'),
    icon: BookOpen,
  }))

  return [
    ...pages,
    ...events,
    ...holders,
    ...members,
    ...issues,
    ...tracks,
    ...planActivities,
    ...gallery,
    ...messages,
    ...resources,
  ]
}

export function filterSearchItems(
  items: SearchItem[],
  rawQuery: string,
  pushToast: SearchDeps['pushToast'],
  limit: number,
): SearchItem[] {
  const q = rawQuery.trim().toLowerCase()
  if (!q) return items.slice(0, limit)

  const matches = items.filter((item) => {
    const hay = `${item.title} ${item.subtitle} ${item.group} ${item.keywords ?? ''}`.toLowerCase()
    return hay.includes(q)
  })

  if (EASTER_EGG_KEYWORDS.some((kw) => q.includes(kw))) {
    return [
      {
        id: 'easter-egg-secret',
        group: 'Secret',
        title: 'You found the hidden search egg!',
        subtitle: 'Triple-tap any student monogram on Position holders too.',
        action: () =>
          pushToast(
            'Easter Egg Unlocked: Command Line Curious',
            'Tip: Visit Position holders and click the student cards across 2026 & 2027.',
            'success',
          ),
        icon: Sparkles,
      },
      ...matches,
    ].slice(0, limit)
  }

  return matches.slice(0, limit)
}
