import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useBranch } from '../context/BranchContext'
import { BrandMark } from './BrandMark'
import { ExpandingSearchBar } from './ExpandingSearchBar'
import { SlidingPill } from './MotionPrimitives'

const IEEE_META_LINKS = [
  { label: 'IEEE.org', href: 'https://www.ieee.org' },
  { label: 'IEEE Xplore Digital Library', href: 'https://ieeexplore.ieee.org' },
  { label: 'IEEE Standards', href: 'https://standards.ieee.org' },
  { label: 'IEEE Spectrum', href: 'https://spectrum.ieee.org' },
  { label: 'More Sites', href: 'https://www.ieee.org/sitemap.html' },
]

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/event', label: 'Event' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/members', label: 'Members' },
  { to: '/position-holders', label: 'Position holders' },
  { to: '/contact', label: 'Contact' },
  { to: '/about-branch', label: 'About Branch' },
]

export function Navbar() {
  const { theme, toggleTheme, setCommandOpen, rsvps } = useBranch()
  const [mobileOpen, setMobileOpen] = useState(false)
  const rsvpCount = Object.keys(rsvps).length

  return (
    <>
      <div className="fixed inset-x-0 top-0" style={{ zIndex: 'var(--z-nav)' }}>
        {/* Official IEEE Global Meta-Navigation Bar */}
        <div
          role="navigation"
          aria-label="IEEE Global Sites"
          className="border-b border-white/10 bg-[#070b10] text-slate-200"
        >
          <div className="mx-auto flex h-8 max-w-[1400px] items-center justify-between gap-4 overflow-x-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 whitespace-nowrap text-[11.5px] font-medium">
              {IEEE_META_LINKS.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      |
                    </span>
                  )}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 transition-colors hover:text-[#00b5e2]"
                  >
                    {item.label}
                  </a>
                </span>
              ))}
            </div>
            <span className="hidden whitespace-nowrap text-[11px] font-semibold tracking-[0.04em] text-slate-400 md:inline">
              Region 10 · MP Section
            </span>
          </div>
        </div>

        {/* Frosted Optical Main Header */}
        <header className="border-b border-[var(--border)] bg-white/82 backdrop-blur-xl dark:bg-[#070b10]/82">
          <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <Link to="/" aria-label="IEEE Student Branch SDBC Home" className="shrink-0">
              <BrandMark />
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative isolate whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#00557d] dark:text-[#7ce1f8]'
                        : 'text-[var(--ink-secondary)] hover:bg-black/[0.04] hover:text-[var(--ink)] dark:hover:bg-white/[0.06] dark:hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <SlidingPill
                          layoutId="nav-pill-xl"
                          className="bg-[#00b5e2]/16 dark:bg-[#00b5e2]/22"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center">
                        {item.label}
                        {item.to === '/event' && rsvpCount > 0 && (
                          <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#00b5e2] px-1 text-[10.5px] font-bold tabular-nums text-[#070b10]">
                            {rsvpCount}
                          </span>
                        )}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <nav
              aria-label="Compact navigation"
              className="hidden items-center gap-0.5 lg:flex xl:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative isolate whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#00557d] dark:text-[#7ce1f8]'
                        : 'text-[var(--ink-secondary)] hover:bg-black/[0.04] hover:text-[var(--ink)] dark:hover:bg-white/[0.06]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <SlidingPill
                          layoutId="nav-pill-lg"
                          className="bg-[#00b5e2]/16 dark:bg-[#00b5e2]/22"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <ExpandingSearchBar />

              <button
                type="button"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  toggleTheme({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  })
                }}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-white/80 text-[var(--ink-secondary)] transition-colors hover:border-[#00b5e2]/50 hover:text-[var(--ink)] dark:bg-white/[0.04]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'light' ? (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, rotate: -65, scale: 0.6 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 65, scale: 0.6 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="inline-flex"
                    >
                      <Moon className="size-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, rotate: 65, scale: 0.6 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -65, scale: 0.6 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="inline-flex"
                    >
                      <Sun className="size-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <Link
                to="/join-ieee"
                className="hidden whitespace-nowrap rounded-full bg-[#0b0f14] px-4 py-2 text-[13px] font-bold text-white shadow-xs transition-colors hover:bg-[#00629b] sm:inline-flex dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
              >
                Join IEEE
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--border)] bg-white/80 text-[var(--ink)] lg:hidden dark:bg-white/[0.04]"
              >
                {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[100px] border-b border-[var(--border)] bg-[var(--surface)]/98 p-4 shadow-xl backdrop-blur-xl lg:hidden"
            style={{ zIndex: 'var(--z-drawer)' }}
          >
            <div className="mb-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  setCommandOpen(true)
                }}
                className="flex flex-1 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-left text-sm text-[var(--ink-muted)]"
              >
                <Search className="size-4" />
                <span>Search pages, events, newsletters…</span>
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `relative isolate flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#00557d] dark:text-[#7ce1f8]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <SlidingPill
                          layoutId="nav-pill-mobile"
                          borderRadius={12}
                          className="bg-[#00b5e2]/16 dark:bg-[#00b5e2]/22"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      {item.to === '/event' && rsvpCount > 0 && (
                        <span className="relative z-10 rounded-full bg-[#00b5e2] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#070b10]">
                          {rsvpCount} RSVP
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <Link
                to="/join-ieee"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#0b0f14] px-4 py-2.5 text-[15px] font-bold text-white hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10]"
              >
                Join IEEE
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
