import type { CampusCode } from '../types'

interface CampusBadgeProps {
  campus: CampusCode | 'Joint'
  label?: string
  className?: string
}

export function CampusBadge({ campus, label, className = '' }: CampusBadgeProps) {
  const tone =
    campus === 'SDBCT'
      ? 'bg-[#0b0f14] text-white dark:bg-[#00b5e2] dark:text-[#070b10]'
      : campus === 'SDBCE'
        ? 'bg-[#00b5e2]/18 text-[#00557d] dark:bg-[#00b5e2]/22 dark:text-[#7ce1f8]'
        : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'

  return (
    <span
      className={`inline-block shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${tone} ${className}`}
    >
      {label ?? (campus === 'Joint' ? 'Both' : campus)}
    </span>
  )
}
