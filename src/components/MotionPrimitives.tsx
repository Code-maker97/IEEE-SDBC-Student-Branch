import { motion } from 'framer-motion'
import React from 'react'

const SLIDING_PILL_TRANSITION = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 36,
  mass: 0.72,
}

interface SlidingPillProps {
  layoutId: string
  className?: string
  borderRadius?: number
}

/**
 * Shared-element FLIP pill indicator using Framer Motion layoutId.
 * Animates via GPU transforms and inherits reduced-motion settings from <MotionConfig>.
 */
export function SlidingPill({
  layoutId,
  className = '',
  borderRadius = 9999,
}: SlidingPillProps) {
  return (
    <motion.span
      layoutId={layoutId}
      aria-hidden="true"
      transition={SLIDING_PILL_TRANSITION}
      style={{ borderRadius }}
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
    />
  )
}

interface RevealProps {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}

export function Reveal({ children, delay = 0, y = 12, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
