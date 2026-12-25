import React from 'react'

interface SectionHeaderProps {
  kicker?: string
  title: string
  description?: string
  action?: React.ReactNode
  dark?: boolean
  align?: 'left' | 'center'
}

export function SectionHeader({
  kicker,
  title,
  description,
  action,
  dark = false,
  align = 'left',
}: SectionHeaderProps) {
  const centered = align === 'center'
  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className="max-w-2xl">
        {kicker && (
          <p
            className={`inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] ${
              dark ? 'text-[#5cd8f5]' : 'text-[#007aa6] dark:text-[#5cd8f5]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-[2px] w-5 rounded-full ${
                dark ? 'bg-[#00b5e2]' : 'bg-[#00b5e2]'
              }`}
            />
            {kicker}
          </p>
        )}
        <h2
          className={`mt-2.5 text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.028em] sm:text-[2.2rem] ${
            dark ? 'text-white' : 'text-[var(--ink)]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-[15px] leading-[1.6] ${
              dark ? 'text-slate-300' : 'text-[var(--ink-secondary)]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
