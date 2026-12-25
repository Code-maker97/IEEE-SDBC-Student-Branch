import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Suspense, lazy, useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CommandPalette } from './components/CommandPalette'
import { EventModal } from './components/EventModal'
import { Footer } from './components/Footer'
import { Lightbox } from './components/Lightbox'
import { Navbar } from './components/Navbar'
import { ToastContainer } from './components/ToastContainer'
import { BranchProvider } from './context/BranchContext'
import { HomePage } from './pages/HomePage'

// Route-level code splitting for faster initial Home load
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })))
const JoinPage = lazy(() => import('./pages/JoinPage').then((m) => ({ default: m.JoinPage })))
const MembersPage = lazy(() => import('./pages/MembersPage').then((m) => ({ default: m.MembersPage })))
const NewsletterPage = lazy(() => import('./pages/NewsletterPage').then((m) => ({ default: m.NewsletterPage })))
const PositionHoldersPage = lazy(() =>
  import('./pages/PositionHoldersPage').then((m) => ({ default: m.PositionHoldersPage })),
)

const ROUTE_TITLES: Record<string, string> = {
  '/': 'IEEE Student Branch SDBC · Sushila Devi Bansal College, Indore',
  '/event': 'Event & 2027 Plan · IEEE Student Branch SDBC',
  '/newsletter': 'Newsletter Editions 27.1–27.3 · IEEE Student Branch SDBC',
  '/members': 'Members · IEEE Student Branch SDBC',
  '/position-holders': 'Position holders · IEEE Student Branch SDBC',
  '/contact': 'Contact & Feedback · IEEE Student Branch SDBC',
  '/about-branch': 'About Branch · IEEE Student Branch SDBC',
  '/join-ieee': 'Join IEEE · IEEE Student Branch SDBC',
}

function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/']
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      className="flex min-h-[60dvh] items-center justify-center pt-[100px] text-sm font-medium text-[var(--ink-muted)]"
    >
      Loading page…
    </div>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/event" element={<EventsPage />} />
          <Route path="/newsletter" element={<NewsletterPage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/position-holders" element={<PositionHoldersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about-branch" element={<AboutPage />} />
          <Route path="/join-ieee" element={<JoinPage />} />

          {/* Friendly redirects for alternate routes */}
          <Route path="/events" element={<Navigate to="/event" replace />} />
          <Route path="/about" element={<Navigate to="/about-branch" replace />} />
          <Route path="/team" element={<Navigate to="/position-holders" replace />} />
          <Route path="/join" element={<Navigate to="/join-ieee" replace />} />
          <Route path="/chapters" element={<Navigate to="/about-branch" replace />} />
          <Route path="/resources" element={<Navigate to="/newsletter" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BranchProvider>
        <HashRouter>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <RouteEffects />
          <div className="flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--ink)]">
            <Navbar />
            <main id="main-content" className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>
          <EventModal />
          <CommandPalette />
          <Lightbox />
          <ToastContainer />
        </HashRouter>
      </BranchProvider>
    </MotionConfig>
  )
}
