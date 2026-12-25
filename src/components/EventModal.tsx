import { AnimatePresence, motion } from 'framer-motion'
import {
  Bookmark,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  MapPin,
  Ticket,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useBranch } from '../context/BranchContext'
import type { BranchEvent } from '../types'
import { downloadEventIcs } from '../utils/calendar'
import { ImagePlaceholder } from './ImagePlaceholder'

function EventModalBody({
  event,
  onClose,
}: {
  event: BranchEvent
  onClose: () => void
}) {
  const { rsvps, registerRsvp, cancelRsvp, bookmarks, toggleBookmark, openLightbox, pushToast } =
    useBranch()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('CSE')
  const [year, setYear] = useState('2nd Year')
  const [ieeeMemberId, setIeeeMemberId] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const existingRsvp = rsvps[event.id]
  const isSaved = bookmarks.includes(event.id)

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (fullName.trim().length < 2) {
      pushToast('Please enter your full name', undefined, 'warning')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      pushToast('Please enter a valid email address', undefined, 'warning')
      return
    }
    registerRsvp({
      eventId: event.id,
      fullName: fullName.trim(),
      email: email.trim(),
      department,
      year,
      ieeeMemberId: ieeeMemberId.trim() || undefined,
    })
    setShowForm(false)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      className="fixed inset-0 flex items-center justify-center p-3 sm:p-6"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/72 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="relative shrink-0 bg-[#0b0f14]">
          {event.imageSrc ? (
            <figure>
              <img
                src={event.imageSrc}
                alt={event.imageCaption}
                className="h-56 w-full object-cover object-[50%_20%] sm:h-64"
              />
              <figcaption className="border-t border-white/12 bg-[#0b0f14] px-5 py-2.5 text-xs text-slate-200">
                {event.imageCaption}
              </figcaption>
            </figure>
          ) : (
            <ImagePlaceholder
              pillar={event.imagePillar}
              title={event.imageTitle}
              caption={event.imageCaption}
              dimensions="1600 × 600 px · Banner"
              variant="dark"
              className="min-h-[180px]"
            />
          )}
          <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
            <button
              type="button"
              onClick={() => toggleBookmark(event.id, event.title)}
              aria-label={isSaved ? 'Remove bookmark' : 'Save event'}
              className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors backdrop-blur-sm ${
                isSaved
                  ? 'border-[#00b5e2] bg-[#00b5e2] text-[#070b10]'
                  : 'border-white/25 bg-[#0b0f14]/75 text-white hover:bg-[#0b0f14]'
              }`}
            >
              <Bookmark className="size-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close event dialog"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-[#0b0f14]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#0b0f14]"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#0b0f14] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white dark:bg-[#00b5e2] dark:text-[#070b10]">
              {event.category}
            </span>
            <span className="text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
              {event.code}
            </span>
            <span className="text-[11px] font-semibold text-[#007aa6] dark:text-[#5cd8f5]">
              · {event.chapter}
            </span>
          </div>
          <h2
            id="event-modal-title"
            className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-3xl"
          >
            {event.title}
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 size-4 shrink-0 text-[#00b5e2]" />
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Date</p>
                <p className="mt-0.5 font-bold tabular-nums text-[var(--ink)]">{event.displayDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-[#00b5e2]" />
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Time</p>
                <p className="mt-0.5 font-bold tabular-nums text-[var(--ink)]">{event.displayTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#00b5e2]" />
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Venue</p>
                <p className="mt-0.5 font-bold text-[var(--ink)]">{event.venue}</p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            {event.description}
          </p>

          {event.gallery && event.gallery.length > 0 && (
            <div className="mt-6">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#007aa6] dark:text-[#5cd8f5]">
                Event Photo Gallery ({event.gallery.length})
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {event.gallery.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() =>
                      openLightbox(
                        event.gallery!.map((g, gi) => ({
                          id: `${event.id}-p-${gi}`,
                          src: g.src,
                          alt: g.alt,
                          pillar: event.imagePillar,
                          title: event.title,
                          caption: g.caption,
                          dimensions: 'Event Photo',
                          tag: event.code,
                          aspect: 'standard',
                        })),
                        idx,
                      )
                    }
                    className="group overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-left transition-colors hover:border-[#00629B]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-[50%_20%] transition-opacity duration-150 group-hover:opacity-90"
                    />
                    <p className="line-clamp-2 p-2.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
                      {photo.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#007aa6] dark:text-[#5cd8f5]">
                Key Highlights
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] text-[var(--ink-secondary)]">
                {event.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#00b5e2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#007aa6] dark:text-[#5cd8f5]">
                Session Agenda
              </h3>
              <ol className="mt-3 space-y-2.5 border-l border-[var(--border)] pl-4">
                {event.agenda.map((slot) => (
                  <li key={slot.time + slot.title} className="relative">
                    <span className="absolute -left-[21px] top-1.5 size-2 rounded-full bg-[#00b5e2]" />
                    <p className="text-[11px] font-bold tabular-nums text-[#007aa6] dark:text-[#5cd8f5]">
                      {slot.time} IST
                    </p>
                    <p className="text-sm font-bold text-[var(--ink)]">{slot.title}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{slot.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {existingRsvp && (
            <div className="mt-6 rounded-2xl border border-[#00843d]/35 bg-[#00843d]/10 p-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Ticket className="mt-0.5 size-5 shrink-0 text-[#00843d] dark:text-[#78be20]" />
                  <div>
                    <p className="text-sm font-bold text-[var(--ink)]">
                      RSVP Saved Locally · {existingRsvp.fullName}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold tabular-nums text-[#006341] dark:text-[#98dc46]">
                      Pass ID: {existingRsvp.ticketId} · {existingRsvp.department} ({existingRsvp.year})
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                      Frontend-only preview stored in your browser.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => cancelRsvp(event.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#ba0c2f]/35 px-3.5 py-1.5 text-xs font-semibold text-[#ba0c2f] transition-colors hover:bg-[#ba0c2f]/10 dark:text-red-300"
                >
                  <Trash2 className="size-3.5" /> Cancel
                </button>
              </div>
            </div>
          )}

          {showForm && !existingRsvp && event.status === 'upcoming' && (
            <form
              onSubmit={handleRsvpSubmit}
              className="mt-6 space-y-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-base font-extrabold text-[var(--ink)]">
                  Quick RSVP (Frontend Preview)
                </h4>
                <span className="text-[11px] font-semibold text-[var(--ink-muted)]">
                  Saved in localStorage
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name *"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address *"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                />
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                >
                  <option value="CSE">CSE / CS-DS / AI</option>
                  <option value="IT">Information Technology</option>
                  <option value="ECE">Electronics &amp; Comm.</option>
                  <option value="EE">Electrical Engg.</option>
                  <option value="ME">Mechanical Engg.</option>
                  <option value="CE">Civil Engg.</option>
                </select>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>Final Year</option>
                </select>
              </div>
              <input
                type="text"
                value={ieeeMemberId}
                onChange={(e) => setIeeeMemberId(e.target.value)}
                placeholder="IEEE Member Number (optional)"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
              />
              <div className="flex flex-wrap justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--surface)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f14] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                >
                  <UserCheck className="size-3.5" /> Confirm Local RSVP
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
            <p className="text-xs text-[var(--ink-muted)]">
              Facilitated by <strong className="text-[var(--ink)]">{event.facilitator}</strong>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadEventIcs(event)
                  pushToast('Calendar file exported (.ics)', event.title, 'success')
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-bold text-[var(--ink)] transition-colors hover:border-[#00b5e2]/60"
              >
                <CalendarPlus className="size-3.5" /> Add to Calendar
              </button>
              {event.status === 'upcoming' && !existingRsvp && !showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f14] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                >
                  Reserve Seat
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function EventModal() {
  const { selectedEvent, closeEventModal } = useBranch()
  return (
    <AnimatePresence>
      {selectedEvent && (
        <EventModalBody
          key={selectedEvent.id}
          event={selectedEvent}
          onClose={closeEventModal}
        />
      )}
    </AnimatePresence>
  )
}
