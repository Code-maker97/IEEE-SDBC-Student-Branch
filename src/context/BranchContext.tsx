import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { flushSync } from 'react-dom'
import type {
  BranchEvent,
  FeedbackRecord,
  GalleryItem,
  MembershipRecord,
  RsvpRecord,
  ToastMessage,
} from '../types'
import {
  generateReferenceId,
  loadBookmarks,
  loadFeedback,
  loadMemberships,
  loadNewsletterEmails,
  loadRsvps,
  loadTheme,
  saveBookmarks,
  saveFeedback,
  saveMemberships,
  saveNewsletterEmails,
  saveRsvps,
  saveTheme,
} from '../utils/storage'

interface ThemeOrigin {
  x: number
  y: number
}

interface BranchContextValue {
  theme: 'light' | 'dark'
  toggleTheme: (origin?: ThemeOrigin) => void
  rsvps: Record<string, RsvpRecord>
  bookmarks: string[]
  memberships: MembershipRecord[]
  feedbackList: FeedbackRecord[]
  selectedEvent: BranchEvent | null
  openEventModal: (event: BranchEvent) => void
  closeEventModal: () => void
  lightboxIndex: number | null
  lightboxItems: GalleryItem[]
  openLightbox: (items: GalleryItem[], index: number) => void
  closeLightbox: () => void
  setLightboxIndex: (index: number) => void
  isCommandOpen: boolean
  setCommandOpen: (open: boolean) => void
  toggleBookmark: (eventId: string, eventTitle?: string) => void
  registerRsvp: (payload: Omit<RsvpRecord, 'ticketId' | 'createdAt'>) => RsvpRecord
  cancelRsvp: (eventId: string) => void
  submitMembershipInterest: (payload: Omit<MembershipRecord, 'refId' | 'createdAt'>) => MembershipRecord
  submitFeedback: (payload: Omit<FeedbackRecord, 'id' | 'createdAt'>) => FeedbackRecord
  subscribeNewsletter: (email: string) => boolean
  toasts: ToastMessage[]
  dismissToast: (id: string) => void
  pushToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void
}

const BranchContext = createContext<BranchContextValue | null>(null)

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme())
  const [rsvps, setRsvps] = useState<Record<string, RsvpRecord>>(() => loadRsvps())
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks())
  const [memberships, setMemberships] = useState<MembershipRecord[]>(() => loadMemberships())
  const [feedbackList, setFeedbackList] = useState<FeedbackRecord[]>(() => loadFeedback())
  const [selectedEvent, setSelectedEvent] = useState<BranchEvent | null>(null)
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([])
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [isCommandOpen, setCommandOpen] = useState(false)
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const activeThemeTransitionsRef = useRef(0)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    saveTheme(theme)
  }, [theme])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
      if (e.key === 'Escape') {
        setCommandOpen(false)
        setSelectedEvent(null)
        setLightboxIndex(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 4200)
    },
    [],
  )

  const toggleTheme = useCallback((origin?: ThemeOrigin) => {
    const next: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const docWithVT = document as Document & {
      startViewTransition?: (update: () => void) => {
        ready: Promise<void>
        finished: Promise<void>
      }
    }

    if (!docWithVT.startViewTransition || reduceMotion) {
      setTheme(next)
      return
    }

    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? 48
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    activeThemeTransitionsRef.current += 1
    root.classList.add('theme-transition')
    const transition = docWithVT.startViewTransition(() => {
      root.classList.toggle('dark', next === 'dark')
      saveTheme(next)
      flushSync(() => {
        setTheme(next)
      })
    })

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {})

    transition.finished
      .catch(() => {})
      .finally(() => {
        activeThemeTransitionsRef.current = Math.max(0, activeThemeTransitionsRef.current - 1)
        if (activeThemeTransitionsRef.current === 0) {
          root.classList.remove('theme-transition')
        }
      })
  }, [theme])

  const openEventModal = useCallback((event: BranchEvent) => {
    setSelectedEvent(event)
  }, [])

  const closeEventModal = useCallback(() => {
    setSelectedEvent(null)
  }, [])

  const openLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightboxItems(items)
    setLightboxIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const toggleBookmark = useCallback(
    (eventId: string, eventTitle?: string) => {
      setBookmarks((prev) => {
        const exists = prev.includes(eventId)
        const next = exists ? prev.filter((id) => id !== eventId) : [...prev, eventId]
        saveBookmarks(next)
        pushToast(
          exists ? 'Removed from saved events' : 'Event saved locally',
          eventTitle,
          'info',
        )
        return next
      })
    },
    [pushToast],
  )

  const registerRsvp = useCallback(
    (payload: Omit<RsvpRecord, 'ticketId' | 'createdAt'>): RsvpRecord => {
      const record: RsvpRecord = {
        ...payload,
        ticketId: generateReferenceId('SDBC'),
        createdAt: new Date().toISOString(),
      }
      setRsvps((prev) => {
        const next = { ...prev, [payload.eventId]: record }
        saveRsvps(next)
        return next
      })
      pushToast('Seat reserved (local preview)', `Pass ID: ${record.ticketId}`, 'success')
      return record
    },
    [pushToast],
  )

  const cancelRsvp = useCallback(
    (eventId: string) => {
      setRsvps((prev) => {
        const next = { ...prev }
        delete next[eventId]
        saveRsvps(next)
        return next
      })
      pushToast('Reservation cancelled', 'Removed from your local browser schedule.', 'info')
    },
    [pushToast],
  )

  const submitMembershipInterest = useCallback(
    (payload: Omit<MembershipRecord, 'refId' | 'createdAt'>): MembershipRecord => {
      const record: MembershipRecord = {
        ...payload,
        refId: generateReferenceId('STB'),
        createdAt: new Date().toISOString(),
      }
      setMemberships((prev) => {
        const next = [record, ...prev]
        saveMemberships(next)
        return next
      })
      pushToast('Interest ticket saved locally', `Ref: ${record.refId}`, 'success')
      return record
    },
    [pushToast],
  )

  const submitFeedback = useCallback(
    (payload: Omit<FeedbackRecord, 'id' | 'createdAt'>): FeedbackRecord => {
      const record: FeedbackRecord = {
        ...payload,
        id: generateReferenceId('FBK'),
        createdAt: new Date().toISOString(),
      }
      setFeedbackList((prev) => {
        const next = [record, ...prev]
        saveFeedback(next)
        return next
      })
      pushToast('Thank you for your feedback', `Saved locally · Ref ${record.id}`, 'success')
      return record
    },
    [pushToast],
  )

  const subscribeNewsletter = useCallback(
    (email: string): boolean => {
      const clean = email.trim().toLowerCase()
      const existing = loadNewsletterEmails()
      if (existing.includes(clean)) {
        pushToast('Already subscribed on this device', clean, 'info')
        return false
      }
      saveNewsletterEmails([...existing, clean])
      pushToast('Subscribed to branch dispatches', 'Saved locally (frontend preview).', 'success')
      return true
    },
    [pushToast],
  )

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      rsvps,
      bookmarks,
      memberships,
      feedbackList,
      selectedEvent,
      openEventModal,
      closeEventModal,
      lightboxIndex,
      lightboxItems,
      openLightbox,
      closeLightbox,
      setLightboxIndex,
      isCommandOpen,
      setCommandOpen,
      toggleBookmark,
      registerRsvp,
      cancelRsvp,
      submitMembershipInterest,
      submitFeedback,
      subscribeNewsletter,
      toasts,
      dismissToast,
      pushToast,
    }),
    [
      theme,
      toggleTheme,
      rsvps,
      bookmarks,
      memberships,
      feedbackList,
      selectedEvent,
      openEventModal,
      closeEventModal,
      lightboxIndex,
      lightboxItems,
      openLightbox,
      closeLightbox,
      isCommandOpen,
      toggleBookmark,
      registerRsvp,
      cancelRsvp,
      submitMembershipInterest,
      submitFeedback,
      subscribeNewsletter,
      toasts,
      dismissToast,
      pushToast,
    ],
  )

  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>
}

export function useBranch(): BranchContextValue {
  const ctx = useContext(BranchContext)
  if (!ctx) throw new Error('useBranch must be used within BranchProvider')
  return ctx
}
