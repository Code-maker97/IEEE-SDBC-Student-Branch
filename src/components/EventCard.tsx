import { ArrowUpRight, Bookmark, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { useBranch } from '../context/BranchContext'
import type { BranchEvent } from '../types'
import { ImagePlaceholder } from './ImagePlaceholder'

const CATEGORY_STYLES: Record<BranchEvent['category'], string> = {
  Flagship: 'bg-[#0b0f14] text-white dark:bg-[#00b5e2] dark:text-[#070b10]',
  Workshop: 'bg-[#00b5e2]/16 text-[#00557d] dark:bg-[#00b5e2]/20 dark:text-[#7ce1f8]',
  Hackathon: 'bg-[#00629b]/14 text-[#004e7c] dark:bg-white/14 dark:text-slate-100',
  Seminar: 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] border border-[var(--border)]',
  Competition: 'bg-[#00b5e2]/12 text-[#00557d] dark:bg-[#00b5e2]/16 dark:text-[#7ce1f8]',
}

interface EventCardProps {
  event: BranchEvent
  layout?: 'grid' | 'row'
}

export function EventCard({ event, layout = 'grid' }: EventCardProps) {
  const { openEventModal, bookmarks, toggleBookmark, rsvps } = useBranch()
  const isSaved = bookmarks.includes(event.id)
  const isRegistered = Boolean(rsvps[event.id])

  if (layout === 'row') {
    return (
      <article className="surface-card surface-card-interactive flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="hidden h-20 w-28 shrink-0 overflow-hidden rounded-xl sm:block">
            {event.imageSrc ? (
              <img
                src={event.imageSrc}
                alt={event.imageCaption}
                loading="lazy"
                className="size-full object-cover object-[50%_20%]"
              />
            ) : (
              <ImagePlaceholder
                pillar={event.imagePillar}
                title={event.imageTitle}
                caption={event.imageCaption}
                variant="compact"
                className="size-full"
              />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${CATEGORY_STYLES[event.category]}`}
              >
                {event.category}
              </span>
              {event.status === 'past' && (
                <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                  Completed
                </span>
              )}
              {isRegistered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#00843d]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#006341] dark:text-[#78be20]">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" /> Registered
                </span>
              )}
            </div>
            <h3 className="mt-1.5 text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
              <button
                type="button"
                onClick={() => openEventModal(event)}
                className="text-left transition-colors hover:text-[#007aa6] dark:hover:text-[#5cd8f5]"
              >
                {event.title}
              </button>
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="size-3.5 text-[#00b5e2]" aria-hidden="true" />
                {event.displayDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {event.venue}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
          <button
            type="button"
            onClick={() => toggleBookmark(event.id, event.title)}
            aria-label={isSaved ? `Remove bookmark for ${event.title}` : `Save ${event.title}`}
            className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors ${
              isSaved
                ? 'border-[#00b5e2] bg-[#00b5e2]/14 text-[#00557d] dark:text-[#7ce1f8]'
                : 'border-[var(--border)] text-[var(--ink-muted)] hover:border-[#00b5e2]/60 hover:text-[var(--ink)]'
            }`}
          >
            <Bookmark className="size-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => openEventModal(event)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#0b0f14] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
          >
            {event.status === 'upcoming' ? 'Details & RSVP' : 'View Recap'}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>
    )
  }

  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative bg-[var(--bg-subtle)]">
        {event.imageSrc ? (
          <figure>
            <img
              src={event.imageSrc}
              alt={event.imageCaption}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-[50%_20%]"
            />
            <figcaption className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs leading-snug text-[var(--ink-muted)]">
              {event.imageCaption}
            </figcaption>
          </figure>
        ) : (
          <ImagePlaceholder
            pillar={event.imagePillar}
            title={event.imageTitle}
            caption={event.imageCaption}
            variant="light"
            className="aspect-[16/10] w-full border-b border-[var(--border)]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${CATEGORY_STYLES[event.category]}`}
            >
              {event.category}
            </span>
            {isRegistered && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#006341] dark:text-[#78be20]">
                <CheckCircle2 className="size-3.5" aria-hidden="true" /> Saved RSVP
              </span>
            )}
          </div>
          <span className="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
            {event.displayDate}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-[-0.02em] text-[var(--ink)]">
          <button
            type="button"
            onClick={() => openEventModal(event)}
            className="text-left transition-colors hover:text-[#007aa6] dark:hover:text-[#5cd8f5]"
          >
            {event.title}
          </button>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
          {event.summary}
        </p>

        <div className="mt-4 flex items-center gap-2 text-[13px] text-[var(--ink-muted)]">
          <MapPin className="size-3.5 shrink-0 text-[#00b5e2]" aria-hidden="true" />
          <span className="truncate">{event.venue}</span>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => openEventModal(event)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0b0f14] px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
          >
            {isRegistered
              ? 'View Pass & Agenda'
              : event.status === 'upcoming'
                ? 'Details & RSVP'
                : 'View Highlights'}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleBookmark(event.id, event.title)}
            aria-label={isSaved ? `Remove bookmark for ${event.title}` : `Save ${event.title}`}
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
              isSaved
                ? 'border-[#00b5e2] bg-[#00b5e2]/14 text-[#00557d] dark:text-[#7ce1f8]'
                : 'border-[var(--border)] text-[var(--ink-muted)] hover:border-[#00b5e2]/60 hover:text-[var(--ink)]'
            }`}
          >
            <Bookmark className="size-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
