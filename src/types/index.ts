export type ImagePillar =
  | 'People'
  | 'Technology'
  | 'Knowledge'
  | 'Connections'
  | 'Global'
  | 'Historical'

export type EventCategory =
  | 'Workshop'
  | 'Flagship'
  | 'Hackathon'
  | 'Seminar'
  | 'Competition'

export type EventStatus = 'upcoming' | 'past'

export interface EventAgendaItem {
  time: string
  title: string
  detail: string
}

export interface EventPhoto {
  src: string
  caption: string
  alt: string
}

export interface BranchEvent {
  id: string
  code: string
  title: string
  subtitle: string
  category: EventCategory
  status: EventStatus
  featured?: boolean
  date: string // ISO YYYY-MM-DD
  startTime: string // 24h HH:mm
  endTime: string // 24h HH:mm
  displayDate: string
  displayTime: string
  venue: string
  format: 'On-Campus' | 'Hybrid' | 'Online'
  chapter: string
  seats: number
  registeredCount: number
  imageSrc?: string
  imagePillar: ImagePillar
  imageTitle: string
  imageCaption: string
  gallery?: EventPhoto[]
  summary: string
  description: string
  highlights: string[]
  agenda: EventAgendaItem[]
  facilitator: string
  tags: string[]
}

export interface ChapterUnit {
  id: string
  code: string
  name: string
  shortName: string
  kind: 'Technical Society' | 'Affinity Group' | 'Interest Group'
  tagline: string
  description: string
  iconName: 'cpu' | 'bot' | 'sparkles' | 'circuit' | 'shield'
  cadence: string
  focusAreas: string[]
  activeProjects: { title: string; stage: 'Active' | 'Recruiting' | 'Published' }[]
  leadRole: string
}

export type CampusCode = 'SDBCT' | 'SDBCE'
export type TeamGroup = 'Faculty Advisors' | 'Core ExeCom' | 'Technical Leads'

export type CardFxType =
  | 'crown'
  | 'prism'
  | 'blueprint'
  | 'pulse'
  | 'chrono'
  | 'mystery'
  | 'matrix'
  | 'aurora'
  | 'orbit'

export interface MemberSocials {
  linkedin?: string
  instagram?: string
  email?: string
}

export interface CardProfile {
  archetype: string
  cardNo: string
  tagline: string
  superpower: string
  fx: CardFxType
  secretHint: string
  easterEggLine: string
  /** Add verified personal handles/emails here — unset values fall back safely with a toast */
  socials?: MemberSocials
}

export interface TeamMember {
  id: string
  name: string
  initials: string
  role: string
  group: TeamGroup
  campus: CampusCode | 'Joint'
  year: string
  tenure: '2027' | '2026'
  bio: string
  focus: string[]
  cardProfile?: CardProfile
}

export interface BranchMember {
  id: string
  srNo: number
  name: string
  initials: string
  campus: CampusCode
  campusLabel: 'Technology (SDBCT)' | 'Engineering (SDBCE)'
  year: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Year TBA'
  roleLabel: string
  officeHistory?: string
}

export interface NewsletterSection {
  heading: string
  body: string
}

export interface NewsletterIssue {
  id: string
  editionCode: string
  volume: string
  issueNumber: string
  academicYear: '2026–27' | '2027' | '2025–26' | '2024–25'
  title: string
  subtitle: string
  publishedDate: string
  pages: number
  statusLabel: 'Planned' | 'Draft' | 'Published'
  featured?: boolean
  imagePillar: ImagePillar
  imageTitle: string
  imageCaption: string
  editorNote: string
  highlights: string[]
  sections: NewsletterSection[]
  tags: string[]
}

export interface ResearchHighlight {
  id: string
  index: string
  title: string
  domain: 'AI / ML' | 'Cyber-Physical Systems' | 'IoT & Embedded' | 'Cybersecurity'
  year: string
  venue: string
  authorsLabel: string
  abstract: string
  tags: string[]
}

export interface GalleryItem {
  id: string
  src?: string
  alt?: string
  pillar: ImagePillar
  title: string
  caption: string
  dimensions: string
  tag: string
  aspect: 'wide' | 'standard' | 'tall'
}

export interface RsvpRecord {
  eventId: string
  fullName: string
  email: string
  department: string
  year: string
  ieeeMemberId?: string
  ticketId: string
  createdAt: string
}

export interface MembershipRecord {
  refId: string
  fullName: string
  email: string
  department: string
  year: string
  track: string
  interests: string[]
  createdAt: string
}

export type AnnualPlanCategory =
  | 'Talk Series'
  | 'Competition'
  | 'Workshop'
  | 'Outreach'
  | 'Flagship'
  | 'Newsletter'
  | 'Hackathon'
  | 'Industry Visit'
  | 'Conference'

export interface AnnualPlanItem {
  sno: number
  month: string
  proposedDate: string
  title: string
  category: AnnualPlanCategory
  scheduleStatus: 'Scheduled' | 'Proposed' | 'To be scheduled'
}

export interface LeadershipMessage {
  id: string
  heading: string
  roleLabel: string
  namePlaceholder: string
  designationPlaceholder: string
  quote: string
  imageTitle: string
  imageCaption: string
}

export interface FeedbackRecord {
  id: string
  name: string
  rating: number
  category: string
  comment: string
  createdAt: string
}

export interface ToastMessage {
  id: string
  title: string
  description?: string
  tone: 'success' | 'info' | 'warning'
}
