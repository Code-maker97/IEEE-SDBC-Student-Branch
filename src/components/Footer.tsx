import { ArrowUp, ArrowUpRight, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useBranch } from '../context/BranchContext'
import { BRANCH_INFO } from '../data/branchData'
import { BrandMark } from './BrandMark'
import { InstagramIcon, LinkedinIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { subscribeNewsletter, pushToast } = useBranch()
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      pushToast('Please enter a valid email address', undefined, 'warning')
      return
    }
    const ok = subscribeNewsletter(email)
    if (ok) setEmail('')
  }

  return (
    <footer className="relative bg-[#070b10] text-slate-200">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#00b5e2] to-transparent opacity-90"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark inverted />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-slate-300">
              Student engineering portal for {BRANCH_INFO.shortName} at {BRANCH_INFO.institution},
              under {BRANCH_INFO.region}, {BRANCH_INFO.council}, and {BRANCH_INFO.section}.
            </p>
            <div className="mt-5 space-y-2.5 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#00b5e2]" />
                <span>
                  {BRANCH_INFO.addressLine1}, {BRANCH_INFO.addressLine2}
                </span>
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#5cd8f5]">
                <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                <a href={`mailto:${BRANCH_INFO.generalEmail}`} className="hover:underline">
                  {BRANCH_INFO.generalEmail}
                </a>
                <span className="text-white/25">|</span>
                <a href={`mailto:${BRANCH_INFO.conferenceEmail}`} className="hover:underline">
                  {BRANCH_INFO.conferenceEmail}
                </a>
              </p>
              <p className="text-xs font-medium tabular-nums text-slate-400">
                Branch Code: {BRANCH_INFO.branchCode}
              </p>
              <div className="flex items-center gap-2 pt-2">
                <a
                  href={BRANCH_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#00b5e2] hover:text-[#5cd8f5]"
                >
                  <LinkedinIcon className="size-3.5" /> LinkedIn
                </a>
                <a
                  href={BRANCH_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#00b5e2] hover:text-[#5cd8f5]"
                >
                  <InstagramIcon className="size-3.5" /> Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5cd8f5]">
                Site Pages
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/event', label: 'Event' },
                  { to: '/newsletter', label: 'Newsletter' },
                  { to: '/members', label: 'Members' },
                  { to: '/position-holders', label: 'Position holders' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-slate-300 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5cd8f5]">
                Branch
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/about-branch" className="text-slate-300 transition-colors hover:text-white">
                    About Branch
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-300 transition-colors hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/join-ieee" className="text-slate-300 transition-colors hover:text-white">
                    Join IEEE
                  </Link>
                </li>
                <li>
                  <a
                    href={BRANCH_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                  >
                    Campus Map <ArrowUpRight className="size-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRANCH_INFO.collegeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                  >
                    sdbc.ac.in <ArrowUpRight className="size-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5cd8f5]">
                IEEE Network
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: 'https://www.ieee.org', label: 'IEEE Global' },
                  { href: 'https://r10.ieee.org', label: 'Region 10' },
                  { href: 'https://ieeemp.org', label: 'MP Section' },
                  { href: 'https://ieeexplore.ieee.org', label: 'IEEE Xplore' },
                  { href: 'https://vtools.ieee.org', label: 'IEEE vTools' },
                ].map((ext) => (
                  <li key={ext.href}>
                    <a
                      href={ext.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                    >
                      {ext.label} <ArrowUpRight className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5cd8f5]">
              Newsletter Alerts
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              Preview subscription for upcoming editions, workshops, and ICMICPS calls.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#00b5e2] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#00b5e2] text-[#070b10] transition-colors hover:bg-[#5cd8f5]"
              >
                <Send className="size-4" />
              </button>
            </form>
            <p className="mt-2.5 text-xs text-slate-400">Saved locally in your browser.</p>
          </div>
        </div>

        {/* Official IEEE Footer Utility / Compliance Links */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-300">
            <Link to="/" className="hover:text-[#00b5e2]">
              Home
            </Link>
            <span className="text-white/25">|</span>
            <Link to="/about-branch" className="hover:text-[#00b5e2]">
              Sitemap
            </Link>
            <span className="text-white/25">|</span>
            <Link to="/contact" className="hover:text-[#00b5e2]">
              Contact
            </Link>
            <span className="text-white/25">|</span>
            <a
              href="https://www.ieee.org/accessibility-statement.html"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00b5e2]"
            >
              Accessibility
            </a>
            <span className="text-white/25">|</span>
            <a
              href="https://www.ieee.org/about/corporate/governance/p9-26.html"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00b5e2]"
            >
              Nondiscrimination Policy
            </a>
            <span className="text-white/25">|</span>
            <a
              href="https://secure.ethicspoint.com/domain/media/en/gui/20410/index.html"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00b5e2]"
            >
              IEEE Ethics Reporting
            </a>
            <span className="text-white/25">|</span>
            <a
              href="https://www.ieee.org/security-privacy.html"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00b5e2]"
            >
              IEEE Privacy Policy
            </a>
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © {CURRENT_YEAR} {BRANCH_INFO.shortName} · Indore. All placeholder visuals and sample
              records live in <code className="text-slate-200">src/data/branchData.ts</code>.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#00b5e2]/60 hover:text-[#5cd8f5]"
            >
              Back to top <ArrowUp className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
