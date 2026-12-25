import { AnimatePresence, motion } from 'framer-motion'
import { KeyRound, Mail, RotateCw, Sparkles, X, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useBranch } from '../context/BranchContext'
import { BRANCH_INFO } from '../data/branchData'
import type { CardFxType, TeamMember } from '../types'
import { CampusBadge } from './CampusBadge'
import { InstagramIcon, LinkedinIcon } from './SocialIcons'

interface FxTheme {
  shell: string
  border: string
  badge: string
  avatar: string
  glowRgb: string
  accentText: string
}

const FX_THEMES: Record<CardFxType, FxTheme> = {
  crown: {
    shell: 'bg-[linear-gradient(155deg,#070b10_0%,#111923_52%,#1c2017_100%)]',
    border: 'border-[#f5d380]/45',
    badge: 'border-[#f5d380]/45 bg-[#f5d380]/14 text-[#fde6a6]',
    avatar: 'from-[#00b5e2] via-[#7ce1f8] to-[#f5d380] text-[#070b10]',
    glowRgb: '245, 211, 128',
    accentText: 'text-[#fde6a6]',
  },
  prism: {
    shell: 'bg-[linear-gradient(150deg,#06131c_0%,#092638_50%,#070b10_100%)]',
    border: 'border-[#00b5e2]/55',
    badge: 'border-[#7ce1f8]/45 bg-[#00b5e2]/18 text-[#bdf1fc]',
    avatar: 'from-[#e0f7fe] via-[#00b5e2] to-[#00629b] text-[#070b10]',
    glowRgb: '0, 181, 226',
    accentText: 'text-[#7ce1f8]',
  },
  blueprint: {
    shell: 'bg-[linear-gradient(160deg,#071019_0%,#0a1e2e_55%,#070b10_100%)]',
    border: 'border-[#38bdf8]/45',
    badge: 'border-[#38bdf8]/40 bg-[#38bdf8]/14 text-[#a5e7fb]',
    avatar: 'from-[#00629b] via-[#00b5e2] to-[#7ce1f8] text-[#070b10]',
    glowRgb: '56, 189, 248',
    accentText: 'text-[#7ce1f8]',
  },
  pulse: {
    shell: 'bg-[linear-gradient(150deg,#070d14_0%,#08202c_55%,#05090f_100%)]',
    border: 'border-[#22d3ee]/45',
    badge: 'border-[#22d3ee]/40 bg-[#22d3ee]/14 text-[#99f1fb]',
    avatar: 'from-[#22d3ee] to-[#00629b] text-[#070b10]',
    glowRgb: '34, 211, 238',
    accentText: 'text-[#67e8f9]',
  },
  chrono: {
    shell: 'bg-[linear-gradient(155deg,#090d12_0%,#111924_52%,#0c1722_100%)]',
    border: 'border-slate-300/40',
    badge: 'border-slate-300/35 bg-white/10 text-slate-100',
    avatar: 'from-slate-100 via-[#7ce1f8] to-[#00b5e2] text-[#070b10]',
    glowRgb: '203, 213, 225',
    accentText: 'text-slate-200',
  },
  mystery: {
    shell: 'bg-[linear-gradient(155deg,#05070c_0%,#101324_52%,#071620_100%)]',
    border: 'border-[#00b5e2]/50',
    badge: 'border-[#00b5e2]/45 bg-[#00b5e2]/12 text-[#7ce1f8]',
    avatar: 'from-[#0b0f14] via-[#00b5e2] to-[#0b0f14] text-white ring-2 ring-[#00b5e2]/60',
    glowRgb: '0, 181, 226',
    accentText: 'text-[#7ce1f8]',
  },
  matrix: {
    shell: 'bg-[linear-gradient(160deg,#04080d_0%,#061822_52%,#04090f_100%)]',
    border: 'border-[#00b5e2]/65',
    badge: 'border-[#00b5e2]/55 bg-[#00b5e2]/18 text-[#bdf1fc]',
    avatar: 'from-[#070b10] via-[#00b5e2] to-[#7ce1f8] text-[#070b10]',
    glowRgb: '0, 181, 226',
    accentText: 'text-[#5cd8f5]',
  },
  aurora: {
    shell: 'bg-[linear-gradient(155deg,#060c14_0%,#0c2233_48%,#0a1826_100%)]',
    border: 'border-[#7ce1f8]/45',
    badge: 'border-[#7ce1f8]/40 bg-[#7ce1f8]/14 text-[#dcf7fe]',
    avatar: 'from-[#ffffff] via-[#7ce1f8] to-[#00b5e2] text-[#070b10]',
    glowRgb: '124, 225, 248',
    accentText: 'text-[#9ce8fb]',
  },
  orbit: {
    shell: 'bg-[linear-gradient(155deg,#070b10_0%,#0b1a29_55%,#071019_100%)]',
    border: 'border-[#00b5e2]/45',
    badge: 'border-[#00b5e2]/40 bg-[#00b5e2]/14 text-[#9ce8fb]',
    avatar: 'from-[#00b5e2] to-[#e0f7fe] text-[#070b10]',
    glowRgb: '0, 181, 226',
    accentText: 'text-[#7ce1f8]',
  },
}

const BURST_VECTORS = [
  { x: '-62px', y: '-48px', d: '0s' },
  { x: '68px', y: '-44px', d: '0.02s' },
  { x: '-80px', y: '6px', d: '0.04s' },
  { x: '84px', y: '8px', d: '0.03s' },
  { x: '-50px', y: '64px', d: '0.05s' },
  { x: '52px', y: '60px', d: '0.04s' },
  { x: '0px', y: '-74px', d: '0.01s' },
  { x: '0px', y: '78px', d: '0.02s' },
  { x: '-36px', y: '-68px', d: '0.03s' },
  { x: '38px', y: '-66px', d: '0.01s' },
]

function FxBackground({ fx }: { fx: CardFxType }) {
  if (fx === 'crown') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="fx-aurora absolute -right-12 -top-12 size-64 rounded-full opacity-35"
          style={{ background: 'radial-gradient(circle, rgba(245,211,128,0.55) 0%, transparent 70%)' }}
        />
        <div
          className="fx-aurora absolute -bottom-16 -left-12 size-60 rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(0,181,226,0.55) 0%, transparent 70%)',
            animationDelay: '-3.5s',
          }}
        />
        {[
          { left: '14%', top: '24%', delay: '0s' },
          { left: '82%', top: '32%', delay: '-1.4s' },
          { left: '72%', top: '72%', delay: '-2.6s' },
          { left: '22%', top: '70%', delay: '-0.8s' },
        ].map((p) => (
          <span
            key={p.left + p.top}
            className="fx-float absolute size-2.5 rotate-45 border border-[#fde6a6]/65 bg-[#fde6a6]/25"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>
    )
  }

  if (fx === 'prism') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[0, -1.2, -2.4].map((delay) => (
          <span
            key={delay}
            className="fx-ripple absolute left-1/2 top-[118px] size-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00b5e2]/55"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </div>
    )
  }

  if (fx === 'blueprint') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,181,226,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(0,181,226,0.45) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          className="fx-scan absolute inset-x-0 top-0 h-20"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(0,181,226,0.28) 65%, rgba(124,225,248,0.6) 100%)',
          }}
        />
      </div>
    )
  }

  if (fx === 'pulse') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 360 440" className="fx-spin-slow absolute left-1/2 top-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 opacity-40" fill="none">
          <circle cx="180" cy="220" r="105" stroke="#00b5e2" strokeDasharray="4 8" strokeWidth="1" />
          <line x1="88" y1="168" x2="262" y2="148" stroke="#67e8f9" strokeWidth="0.9" />
          <line x1="262" y1="148" x2="245" y2="295" stroke="#67e8f9" strokeWidth="0.9" />
          <line x1="245" y1="295" x2="96" y2="278" stroke="#67e8f9" strokeWidth="0.9" />
          <line x1="96" y1="278" x2="88" y2="168" stroke="#67e8f9" strokeWidth="0.9" />
          <circle cx="88" cy="168" r="3.5" fill="#7ce1f8" />
          <circle cx="262" cy="148" r="4" fill="#00b5e2" />
          <circle cx="245" cy="295" r="3.5" fill="#7ce1f8" />
          <circle cx="96" cy="278" r="3" fill="#00b5e2" />
        </svg>
      </div>
    )
  }

  if (fx === 'chrono') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 320 320" className="fx-spin-slow absolute left-1/2 top-[118px] size-60 -translate-x-1/2 -translate-y-1/2 opacity-45" fill="none">
          <circle cx="160" cy="160" r="126" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 10" />
          <circle cx="160" cy="160" r="98" stroke="#00b5e2" strokeWidth="1.2" strokeDasharray="18 22" />
        </svg>
        <svg viewBox="0 0 320 320" className="fx-spin-rev absolute left-1/2 top-[118px] size-44 -translate-x-1/2 -translate-y-1/2 opacity-50" fill="none">
          <circle cx="160" cy="160" r="110" stroke="#7ce1f8" strokeWidth="1.2" strokeDasharray="6 14" />
        </svg>
      </div>
    )
  }

  if (fx === 'mystery') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="fx-spin-slow absolute left-1/2 top-[118px] size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(0,181,226,0.65) 40deg, transparent 90deg)',
          }}
        />
        <span className="fx-float absolute left-[12%] top-[20%] text-xs font-extrabold tracking-[0.2em] text-[#00b5e2]/55">
          ???
        </span>
        <span className="fx-float absolute right-[12%] top-[66%] text-xs font-extrabold tracking-[0.2em] text-[#7ce1f8]/45" style={{ animationDelay: '-2s' }}>
          TBA
        </span>
      </div>
    )
  }

  if (fx === 'matrix') {
    const cols = [
      { left: '8%', text: '1 0 1 1 0 0 1 0', delay: '0s' },
      { left: '22%', text: '0 1 0 0 1 1 0 1', delay: '-1.6s' },
      { left: '74%', text: '1 1 0 1 0 0 1 0', delay: '-0.8s' },
      { left: '88%', text: '0 0 1 0 1 1 0 1', delay: '-2.2s' },
    ]
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {cols.map((c) => (
          <span
            key={c.left}
            className="fx-rain absolute top-0 w-3 break-all text-center text-[10px] font-bold leading-5 text-[#00b5e2]/45"
            style={{ left: c.left, animationDelay: c.delay }}
          >
            {c.text}
          </span>
        ))}
      </div>
    )
  }

  if (fx === 'aurora') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="fx-aurora absolute -left-20 top-0 h-56 w-[140%] opacity-45"
          style={{
            background:
              'radial-gradient(60% 50% at 35% 40%, rgba(0,181,226,0.55) 0%, transparent 72%), radial-gradient(50% 50% at 75% 60%, rgba(224,247,254,0.4) 0%, transparent 70%)',
          }}
        />
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="fx-spin-slow absolute left-1/2 top-[118px] h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-[999px] border border-[#00b5e2]/45">
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#7ce1f8] shadow-[0_0_12px_#00b5e2]" />
      </div>
      <div className="fx-spin-rev absolute left-1/2 top-[118px] h-56 w-36 -translate-x-1/2 -translate-y-1/2 rounded-[999px] border border-white/20" />
    </div>
  )
}

function HolderCardBody({
  member,
  onClose,
}: {
  member: TeamMember
  onClose: () => void
}) {
  const { pushToast } = useBranch()
  const profile = member.cardProfile!
  const theme = FX_THEMES[profile.fx]
  const cardRef = useRef<HTMLDivElement>(null)
  const tapTimerRef = useRef<number | null>(null)
  const tapCountRef = useRef(0)

  const [flipped, setFlipped] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 })
  const [burstKey, setBurstKey] = useState(0)
  const [mysteryRevealed, setMysteryRevealed] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    }
  }, [onClose])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 })
  }

  const handleAvatarTap = () => {
    tapCountRef.current += 1
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0
      setBurstKey((k) => k + 1)
      pushToast(`Secret unlocked on ${member.name}`, profile.easterEggLine, 'info')
      return
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0
    }, 650)
  }

  const handleSocial = (platform: 'LinkedIn' | 'Instagram' | 'Email') => {
    const socials = profile.socials
    if (platform === 'LinkedIn') {
      if (socials?.linkedin) {
        window.open(socials.linkedin, '_blank', 'noopener,noreferrer')
      } else {
        pushToast(
          `${member.name} · LinkedIn`,
          'Add personal URL in src/data/branchData.ts (cardProfile.socials)',
          'info',
        )
      }
      return
    }
    if (platform === 'Instagram') {
      if (socials?.instagram) {
        window.open(socials.instagram, '_blank', 'noopener,noreferrer')
      } else {
        pushToast(
          `${member.name} · Instagram`,
          'Add personal handle in src/data/branchData.ts (cardProfile.socials)',
          'info',
        )
      }
      return
    }
    const mail = socials?.email ?? BRANCH_INFO.generalEmail
    navigator.clipboard?.writeText(mail).catch(() => {})
    pushToast(
      socials?.email ? `${member.name} email copied` : 'Branch email copied',
      mail,
      'success',
    )
  }

  const roleLabel =
    profile.fx === 'mystery' && member.tenure === '2027' && !mysteryRevealed
      ? 'Classified · Tap to Decrypt'
      : member.role

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="holder-card-title"
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#05080c]/78 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 18 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="relative z-10 w-full max-w-[390px]"
      >
        {/* Top Floating Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close member card"
          className="absolute -top-12 right-0 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-[#00b5e2] hover:bg-white/20"
        >
          <X className="size-4" />
        </button>

        {/* Interactive 3D Tilt Wrapper */}
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="card-3d-scene"
          style={{
            transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' : 'none',
          }}
        >
          <div className={`card-3d-inner ${flipped ? 'is-flipped' : ''}`}>
            {/* FRONT FACE */}
            <div
              aria-hidden={flipped}
              className={`card-face relative overflow-hidden rounded-[28px] border p-6 text-white shadow-[0_32px_90px_-20px_rgba(0,140,180,0.45)] ${
                flipped ? 'pointer-events-none' : ''
              } ${theme.shell} ${theme.border}`}
            >
              <FxBackground fx={profile.fx} />

              {/* Holographic pointer-tracking foil glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(${theme.glowRgb}, 0.28), transparent 62%)`,
                }}
              />

              {/* Header */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] ${theme.badge}`}>
                  <Sparkles className="size-3" />
                  {profile.archetype}
                </span>
                <span className="text-xs font-extrabold tabular-nums text-slate-300">
                  #{profile.cardNo} / 09
                </span>
              </div>

              {/* Interactive Avatar (Triple-tap Easter Egg!) */}
              <div className="relative z-10 mt-6 flex flex-col items-center text-center">
                <div className="relative">
                  <button
                    type="button"
                    onClick={handleAvatarTap}
                    title="Triple-tap for a secret"
                    aria-label={`${member.name} monogram — triple tap for easter egg`}
                    className={`relative flex size-24 items-center justify-center rounded-full bg-gradient-to-br text-3xl font-extrabold shadow-xl transition-transform active:scale-95 ${theme.avatar}`}
                  >
                    {member.initials}
                  </button>
                  {burstKey > 0 && (
                    <div key={burstKey} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
                      {BURST_VECTORS.map((v, idx) => (
                        <span
                          key={idx}
                          className="fx-burst-dot absolute size-2.5 rounded-full bg-[#7ce1f8]"
                          style={
                            {
                              '--bx': v.x,
                              '--by': v.y,
                              animationDelay: v.d,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>

                <h2
                  id="holder-card-title"
                  className="mt-5 text-[1.7rem] font-extrabold leading-tight tracking-[-0.03em] text-white"
                >
                  {member.name}
                  {profile.fx === 'matrix' && (
                    <span className="fx-blink ml-1 text-[#00b5e2]" aria-hidden="true">_</span>
                  )}
                </h2>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                  {profile.fx === 'mystery' && member.tenure === '2027' ? (
                    <button
                      type="button"
                      onClick={() => setMysteryRevealed((prev) => !prev)}
                      className={`rounded-full border border-[#00b5e2]/55 bg-[#00b5e2]/16 px-3 py-0.5 text-xs font-bold transition-colors hover:bg-[#00b5e2]/28 ${theme.accentText}`}
                    >
                      {roleLabel}
                    </button>
                  ) : (
                    <span className={`text-sm font-bold ${theme.accentText}`}>
                      {roleLabel}
                    </span>
                  )}
                  <CampusBadge campus={member.campus} />
                </div>

                <p className="mt-3 text-[13.5px] font-medium leading-relaxed text-slate-200">
                  “{profile.tagline}”
                </p>
              </div>

              {/* Meta Pill Strip */}
              <div className="relative z-10 mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-center backdrop-blur-xs">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Tenure
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold tabular-nums text-white">
                    {member.tenure}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-center backdrop-blur-xs">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Year
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold tabular-nums text-white">
                    {member.year}
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="relative z-10 mt-5 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleSocial('LinkedIn')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#00b5e2] hover:bg-[#00b5e2]/20"
                >
                  <LinkedinIcon className="size-3.5" />
                  <span>LinkedIn</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocial('Instagram')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#00b5e2] hover:bg-[#00b5e2]/20"
                >
                  <InstagramIcon className="size-3.5" />
                  <span>Insta</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocial('Email')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#00b5e2] hover:bg-[#00b5e2]/20"
                >
                  <Mail className="size-3.5" />
                  <span>Email</span>
                </button>
              </div>

              {/* Flip Button */}
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="relative z-10 mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00b5e2] px-4 py-2.5 text-xs font-extrabold text-[#070b10] transition-colors hover:bg-[#5cd8f5]"
              >
                <RotateCw className="size-3.5" />
                Flip for Secret Back &amp; Hint
              </button>
            </div>

            {/* BACK FACE */}
            <div
              aria-hidden={!flipped}
              className={`card-face card-face-back flex flex-col justify-between overflow-hidden rounded-[28px] border p-6 text-white shadow-[0_32px_90px_-20px_rgba(0,140,180,0.45)] ${
                !flipped ? 'pointer-events-none' : ''
              } ${theme.shell} ${theme.border}`}
            >
              <FxBackground fx={profile.fx} />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${theme.accentText}`}>
                    <KeyRound className="size-3.5" /> Secret File · #{profile.cardNo}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">STB02821A</span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-white">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{member.bio}</p>

                <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.06] p-4">
                  <p className={`inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] ${theme.accentText}`}>
                    <Zap className="size-3.5" /> Superpower
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">{profile.superpower}</p>
                </div>

                <div className="mt-3.5 rounded-2xl border border-[#00b5e2]/35 bg-[#00b5e2]/10 p-4">
                  <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7ce1f8]">
                    <Sparkles className="size-3.5" /> Easter Egg Clue
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-100">
                    {profile.secretHint}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="relative z-10 mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#00b5e2] hover:bg-white/20"
              >
                <RotateCw className="size-3.5" />
                Back to Front
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function HolderCardModal({
  member,
  onClose,
}: {
  member: TeamMember | null
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {member && member.cardProfile && (
        <HolderCardBody key={member.id} member={member} onClose={onClose} />
      )}
    </AnimatePresence>
  )
}
