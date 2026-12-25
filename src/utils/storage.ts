import type { FeedbackRecord, MembershipRecord, RsvpRecord } from '../types'

const KEYS = {
  theme: 'ieee-sdbc-theme',
  rsvps: 'ieee-sdbc-rsvps',
  bookmarks: 'ieee-sdbc-bookmarks',
  memberships: 'ieee-sdbc-memberships',
  newsletter: 'ieee-sdbc-newsletter',
  feedback: 'ieee-sdbc-feedback',
} as const

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(KEYS.theme)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // fallback
  }
  return 'light'
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(KEYS.theme, theme)
  } catch {
    // ignore
  }
}

export function loadRsvps(): Record<string, RsvpRecord> {
  return safeRead<Record<string, RsvpRecord>>(KEYS.rsvps, {})
}

export function saveRsvps(rsvps: Record<string, RsvpRecord>): void {
  safeWrite(KEYS.rsvps, rsvps)
}

export function loadBookmarks(): string[] {
  return safeRead<string[]>(KEYS.bookmarks, [])
}

export function saveBookmarks(ids: string[]): void {
  safeWrite(KEYS.bookmarks, ids)
}

export function loadMemberships(): MembershipRecord[] {
  return safeRead<MembershipRecord[]>(KEYS.memberships, [])
}

export function saveMemberships(records: MembershipRecord[]): void {
  safeWrite(KEYS.memberships, records)
}

export function loadNewsletterEmails(): string[] {
  return safeRead<string[]>(KEYS.newsletter, [])
}

export function saveNewsletterEmails(emails: string[]): void {
  safeWrite(KEYS.newsletter, emails)
}

export function loadFeedback(): FeedbackRecord[] {
  return safeRead<FeedbackRecord[]>(KEYS.feedback, [])
}

export function saveFeedback(records: FeedbackRecord[]): void {
  safeWrite(KEYS.feedback, records)
}

export function generateReferenceId(prefix: string): string {
  const token = Math.random().toString(36).slice(2, 6).toUpperCase()
  const num = String(Math.floor(1000 + Math.random() * 9000))
  return `${prefix}-${num}-${token}`
}
