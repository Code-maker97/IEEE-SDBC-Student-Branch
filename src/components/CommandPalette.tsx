import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBranch } from '../context/BranchContext'
import { buildSearchIndex, filterSearchItems } from '../utils/searchIndex'
import { SlidingPill } from './MotionPrimitives'

function CommandPaletteBody({ onClose }: { onClose: () => void }) {
  const { openEventModal, openLightbox, pushToast } = useBranch()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const id = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => {
      document.body.style.overflow = prevOverflow
      window.clearTimeout(id)
    }
  }, [])

  const items = useMemo(
    () => buildSearchIndex({ navigate, openEventModal, openLightbox }),
    [navigate, openEventModal, openLightbox],
  )

  const filtered = useMemo(
    () => filterSearchItems(items, query, pushToast, 20),
    [items, query, pushToast],
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      className="fixed inset-0 flex items-start justify-center p-4 pt-20 sm:pt-28"
      style={{ zIndex: 'var(--z-palette)' }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={onClose}
        className="absolute inset-0 bg-[#05080c]/70 backdrop-blur-xs"
      />
      <motion.div
        initial={{ opacity: 0, y: -28, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -18, scale: 0.96, transition: { duration: 0.16, ease: 'easeIn' } }}
        transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.72 }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_28px_80px_-20px_rgba(0,115,150,0.38)]"
      >
        <div className="relative flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <motion.span
            initial={{ rotate: -20, scale: 0.85, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="inline-flex shrink-0"
          >
            <Search className="size-4 text-[#00b5e2]" />
          </motion.span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members, leaders, events, 2027 plan, newsletters…"
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none focus:outline-none focus-visible:outline-none"
          />
          <AnimatePresence mode="wait" initial={false}>
            {query ? (
              <motion.button
                key="clear"
                type="button"
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.14 }}
                onClick={() => {
                  setQuery('')
                  inputRef.current?.focus()
                }}
                aria-label="Clear search query"
                className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                Clear
              </motion.button>
            ) : (
              <motion.kbd
                key="esc"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.14 }}
                className="hidden shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-sans text-[10.5px] font-bold text-[var(--ink-muted)] sm:inline-block"
              >
                Esc
              </motion.kbd>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
          >
            <X className="size-4" />
          </button>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#00b5e2] to-transparent"
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.05 }}
          onMouseLeave={() => setHoveredId(null)}
          className="max-h-96 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-10 text-center text-sm text-[var(--ink-muted)]"
            >
              No matches for “{query}”.
            </motion.p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const isHovered = hoveredId === item.id
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.18,
                    delay: Math.min(idx * 0.02, 0.16),
                    ease: 'easeOut',
                  }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onClick={() => {
                    onClose()
                    item.action()
                  }}
                  className="relative isolate flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left"
                >
                  {isHovered && (
                    <SlidingPill
                      layoutId="search-hover-pill"
                      borderRadius={12}
                      className="bg-[#00b5e2]/12 dark:bg-[#00b5e2]/16"
                    />
                  )}
                  <span className="relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-[#00b5e2]/25 bg-[#00b5e2]/10 text-[#00629b] dark:text-[#5cd8f5]">
                    <Icon className="size-4" />
                  </span>
                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[var(--ink)]">{item.title}</p>
                    <p className="truncate text-xs text-[var(--ink-muted)]">{item.subtitle}</p>
                  </div>
                  <span className="relative z-10 hidden shrink-0 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--ink-muted)] sm:inline-block">
                    {item.group}
                  </span>
                </motion.button>
              )
            })
          )}
        </motion.div>
        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 text-[11px] font-medium text-[var(--ink-muted)]">
          <span className="tabular-nums">{items.length} searchable items indexed</span>
          <span>Members · Leaders · 2027 Plan · Events · Gallery</span>
        </div>
      </motion.div>
    </div>
  )
}

export function CommandPalette() {
  const { isCommandOpen, setCommandOpen } = useBranch()
  return (
    <AnimatePresence>
      {isCommandOpen && <CommandPaletteBody onClose={() => setCommandOpen(false)} />}
    </AnimatePresence>
  )
}
