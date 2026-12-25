import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  MessageSquareHeart,
  Send,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { PageShell, SlidingPill } from '../components/MotionPrimitives'
import { PageHero } from '../components/PageHero'
import { InstagramIcon, LinkedinIcon } from '../components/SocialIcons'
import { useBranch } from '../context/BranchContext'
import { BRANCH_INFO } from '../data/branchData'

export function ContactPage() {
  const { pushToast, submitFeedback, feedbackList } = useBranch()
  const [tab, setTab] = useState<'inquiry' | 'feedback'>('inquiry')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('Workshop / Collaboration')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const [fbName, setFbName] = useState('')
  const [fbRating, setFbRating] = useState(5)
  const [fbCategory, setFbCategory] = useState('Talk Series / Events')
  const [fbComment, setFbComment] = useState('')
  const [fbSent, setFbSent] = useState(false)

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      message.trim().length < 10
    ) {
      pushToast('Please complete all fields (min. 10 char message)', undefined, 'warning')
      return
    }
    setSent(true)
    pushToast('Message validated (frontend preview)', 'No server email was transmitted.', 'success')
    setName('')
    setEmail('')
    setMessage('')
  }

  const handleFeedback = (e: React.FormEvent) => {
    e.preventDefault()
    if (fbName.trim().length < 2 || fbComment.trim().length < 6) {
      pushToast('Please enter your name and comment', undefined, 'warning')
      return
    }
    submitFeedback({
      name: fbName.trim(),
      rating: fbRating,
      category: fbCategory,
      comment: fbComment.trim(),
    })
    setFbSent(true)
    setFbName('')
    setFbComment('')
  }

  return (
    <PageShell>
      <PageHero
        kicker="Contact Us & Feedback · Indore Campus"
        title="Reach IEEE Student Branch SDBC."
        description="Connect with us on LinkedIn and Instagram, send a collaboration inquiry, or share feedback on our Talk Series, workshops, and website experience."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            {/* Social Links */}
            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                Follow Us Online
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Update URLs inside <code className="font-semibold">src/data/branchData.ts</code>{' '}
                with your official branch handles.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={BRANCH_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:border-[#00b5e2] hover:text-[#00629b] dark:hover:text-[#5cd8f5]"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedinIcon className="size-4 text-[#007aa6] dark:text-[#5cd8f5]" /> LinkedIn
                  </span>
                  <ArrowUpRight className="size-3.5 text-[var(--ink-muted)]" />
                </a>
                <a
                  href={BRANCH_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:border-[#00b5e2] hover:text-[#00629b] dark:hover:text-[#5cd8f5]"
                >
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="size-4 text-[#007aa6] dark:text-[#5cd8f5]" /> Instagram
                  </span>
                  <ArrowUpRight className="size-3.5 text-[var(--ink-muted)]" />
                </a>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00b5e2]/15 text-[#00629b] dark:text-[#5cd8f5]">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                    Campus Address
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
                    {BRANCH_INFO.institution}
                    <br />
                    {BRANCH_INFO.addressLine1}
                    <br />
                    {BRANCH_INFO.addressLine2}
                  </p>
                  <a
                    href={BRANCH_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                  >
                    Open in Google Maps <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00b5e2]/15 text-[#00629b] dark:text-[#5cd8f5]">
                  <Clock className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                    Office Hours &amp; Branch Code
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    {BRANCH_INFO.officeHours}
                  </p>
                  <p className="mt-2 text-xs font-bold tabular-nums text-[#007aa6] dark:text-[#5cd8f5]">
                    IEEE vTools Code: {BRANCH_INFO.branchCode}
                  </p>
                  <div className="mt-3 space-y-1 text-xs">
                    <p>
                      <span className="font-bold text-[var(--ink)]">General:</span>{' '}
                      <a
                        href={`mailto:${BRANCH_INFO.generalEmail}`}
                        className="font-semibold text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                      >
                        {BRANCH_INFO.generalEmail}
                      </a>
                    </p>
                    <p>
                      <span className="font-bold text-[var(--ink)]">Conferences:</span>{' '}
                      <a
                        href={`mailto:${BRANCH_INFO.conferenceEmail}`}
                        className="font-semibold text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                      >
                        {BRANCH_INFO.conferenceEmail}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00b5e2]/15 text-[#00629b] dark:text-[#5cd8f5]">
                  <Globe className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                    Official Portals
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs font-bold">
                    <a
                      href={BRANCH_INFO.collegeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                    >
                      sdbc.ac.in <ArrowUpRight className="size-3" />
                    </a>
                    <a
                      href="https://ieeemp.org"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                    >
                      IEEE MP Section <ArrowUpRight className="size-3" />
                    </a>
                    <a
                      href="https://r10.ieee.org"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#007aa6] hover:underline dark:text-[#5cd8f5]"
                    >
                      Region 10 <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card rounded-[24px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
                  <button
                    type="button"
                    onClick={() => setTab('inquiry')}
                    className={`relative isolate inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                      tab === 'inquiry'
                        ? 'text-white dark:text-[#070b10]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab === 'inquiry' && (
                      <SlidingPill
                        layoutId="contact-tab-pill"
                        className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                      />
                    )}
                    <Send className="relative z-10 size-3.5" />
                    <span className="relative z-10">Contact Us</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('feedback')}
                    className={`relative isolate inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                      tab === 'feedback'
                        ? 'text-white dark:text-[#070b10]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab === 'feedback' && (
                      <SlidingPill
                        layoutId="contact-tab-pill"
                        className="bg-[#0b0f14] dark:bg-[#00b5e2]"
                      />
                    )}
                    <MessageSquareHeart className="relative z-10 size-3.5" />
                    <span className="relative z-10">Feedback ({feedbackList.length})</span>
                  </button>
                </div>
                <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                  Frontend Preview
                </span>
              </div>

              {tab === 'inquiry' ? (
                <form onSubmit={handleInquiry} className="mt-6 space-y-4">
                  <p className="text-xs text-[var(--ink-muted)]">
                    Connect this form to Formspree, EmailJS, or your college SMTP backend when
                    deploying.
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-bold text-[var(--ink)]">
                        Name *
                      </label>
                      <input
                        id="c-name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-bold text-[var(--ink)]">
                        Email *
                      </label>
                      <input
                        id="c-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-topic" className="block text-xs font-bold text-[var(--ink)]">
                      Topic
                    </label>
                    <select
                      id="c-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                    >
                      <option>Workshop / Collaboration</option>
                      <option>Become a Member / Onboarding</option>
                      <option>Talk Series Speaker Proposal</option>
                      <option>Industry Visit / Sponsorship</option>
                      <option>2027 Conference Query</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-bold text-[var(--ink)]">
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your question, workshop idea, or collaboration…"
                      className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                    />
                  </div>
                  {sent && (
                    <div className="flex items-center gap-2 rounded-xl border border-[#00843d]/35 bg-[#00843d]/10 p-3 text-xs font-semibold text-[#006341] dark:text-[#98dc46]">
                      <CheckCircle2 className="size-4 shrink-0" />
                      Form validated successfully! This frontend-only preview does not transmit
                      external messages.
                    </div>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0b0f14] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                  >
                    <Send className="size-4" /> Submit Message
                  </button>
                </form>
              ) : (
                <div className="mt-6">
                  <form onSubmit={handleFeedback} className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-bold text-[var(--ink)]">Your Rating:</span>
                      <div className="flex items-center gap-1" role="group" aria-label="Rating out of 5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setFbRating(n)}
                            aria-label={`Rate ${n} stars`}
                            className="rounded-full p-1 hover:bg-[var(--bg-subtle)]"
                          >
                            <Star
                              className={`size-5 ${
                                n <= fbRating ? 'text-[#00b5e2]' : 'text-[var(--border-strong)]'
                              }`}
                              fill={n <= fbRating ? 'currentColor' : 'none'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="fb-name" className="block text-xs font-bold text-[var(--ink)]">
                          Name *
                        </label>
                        <input
                          id="fb-name"
                          required
                          type="text"
                          value={fbName}
                          onChange={(e) => setFbName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="fb-cat" className="block text-xs font-bold text-[var(--ink)]">
                          Area
                        </label>
                        <select
                          id="fb-cat"
                          value={fbCategory}
                          onChange={(e) => setFbCategory(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                        >
                          <option>Talk Series / Events</option>
                          <option>Workshops (Drone / Robotics / Canva)</option>
                          <option>Newsletter (27.1–27.3)</option>
                          <option>STEM Outreach</option>
                          <option>Website Experience</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="fb-comment" className="block text-xs font-bold text-[var(--ink)]">
                        Feedback / Suggestion *
                      </label>
                      <textarea
                        id="fb-comment"
                        required
                        rows={4}
                        value={fbComment}
                        onChange={(e) => setFbComment(e.target.value)}
                        placeholder="Tell us what went well or what you'd like to see in the 2027 plan…"
                        className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[#00b5e2] focus:outline-none"
                      />
                    </div>
                    {fbSent && (
                      <div className="flex items-center gap-2 rounded-xl border border-[#00843d]/35 bg-[#00843d]/10 p-3 text-xs font-semibold text-[#006341] dark:text-[#98dc46]">
                        <CheckCircle2 className="size-4 shrink-0" />
                        Feedback saved locally in your browser!
                      </div>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0b0f14] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]"
                    >
                      <MessageSquareHeart className="size-4" /> Submit Feedback
                    </button>
                  </form>

                  {feedbackList.length > 0 && (
                    <div className="mt-8 border-t border-[var(--border)] pt-5">
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007aa6] dark:text-[#5cd8f5]">
                        Your Recent Feedback (Local Storage)
                      </h3>
                      <div className="mt-3 space-y-2.5">
                        {feedbackList.slice(0, 4).map((f) => (
                          <div
                            key={f.id}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <strong className="text-[var(--ink)]">{f.name}</strong>
                              <span className="font-semibold tabular-nums text-[var(--ink-muted)]">
                                {f.rating}/5 · {f.category}
                              </span>
                            </div>
                            <p className="mt-1 text-[var(--ink-secondary)]">{f.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
