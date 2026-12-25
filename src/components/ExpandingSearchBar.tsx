import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBranch } from '../context/BranchContext'
import { buildSearchIndex, filterSearchItems } from '../utils/searchIndex'

export function ExpandingSearchBar() {
  const { openEventModal, openLightbox, pushToast } = useBranch()
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo(
    () => buildSearchIndex({ navigate, openEventModal, openLightbox }),
    [navigate, openEventModal, openLightbox],
  )

  const filtered = useMemo(
    () => filterSearchItems(items, query, pushToast, 8),
    [items, query, pushToast],
  )

  useEffect(() => {
    if (!expanded) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setExpanded(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false)
        setQuery('')
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  const closeAndReset = () => {
    setExpanded(false)
    setQuery('')
  }

  return (
    <div ref={containerRef} className="relative hidden sm:inline-flex">
      <motion.div
        initial={false}
        animate={{ width: expanded ? 248 : 36 }}
        transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.72 }}
        className={`flex h-9 items-center overflow-hidden rounded-full border transition-colors ${
          expanded
            ? 'border-[#00b5e2]/65 bg-white/95 shadow-[0_8px_24px_-12px_rgba(0,140,180,0.4)] dark:bg-[#0d1520]/95'
            : 'border-[var(--border)] bg-white/80 hover:border-[#00b5e2]/50 dark:bg-white/[0.04]'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (expanded) inputRef.current?.focus()
            else setExpanded(true)
          }}
          aria-label="Open quick search"
          aria-expanded={expanded}
          className="inline-flex size-9 shrink-0 items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[#007aa6] dark:hover:text-[#5cd8f5]"
        >
          <Search className={`size-4 ${expanded ? 'text-[#00b5e2]' : ''}`} />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="search-input-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex min-w-0 flex-1 items-center pr-1.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search members, events…"
                className="w-full min-w-0 bg-transparent text-[13px] font-medium text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none focus:outline-none focus-visible:outline-none"
              />
              <button
                type="button"
                onClick={closeAndReset}
                aria-label="Close search"
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
              >
                <X className="size-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Dropdown results panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute right-0 top-[calc(100%+10px)] w-80 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/98 p-1.5 shadow-[0_20px_50px_-16px_rgba(0,95,128,0.34)] backdrop-blur-xl"
            style={{ zIndex: 'var(--z-palette)' }}
          >
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-xs text-[var(--ink-muted)]">
                No matches for “{query}”.
              </p>
            ) : (
              <ul className="max-h-80 overflow-y-auto">
                {filtered.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          closeAndReset()
                          item.action()
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[#00b5e2]/12"
                      >
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#00b5e2]/12 text-[#00629b] dark:text-[#5cd8f5]">
                          <Icon className="size-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-bold text-[var(--ink)]">
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-[var(--ink-muted)]">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-muted)]">
                          {item.group}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
            <p className="border-t border-[var(--border)] px-3 py-1.5 text-[10.5px] font-medium text-[var(--ink-muted)]">
              Searching {items.length} items · Press <span className="font-bold">Ctrl+K</span> for full view
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
