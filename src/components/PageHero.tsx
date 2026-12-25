import React from 'react'

interface PageHeroProps {
  kicker: string
  title: string
  description: string
  children?: React.ReactNode
}

export function PageHero({ kicker, title, description, children }: PageHeroProps) {
  return (
    <section className="cyan-white-page overflow-hidden border-b border-[var(--border)] pt-[100px]">
      <div aria-hidden="true" className="optical-dots pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-11 sm:px-6 lg:px-8 lg:pb-14 lg:pt-14">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#00b5e2]/35 bg-white/75 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#00557d] backdrop-blur-sm dark:border-[#00b5e2]/35 dark:bg-[#00b5e2]/10 dark:text-[#7ce1f8]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#00b5e2]" />
          {kicker}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-[-0.032em] text-[var(--ink)] sm:text-4xl lg:text-[2.9rem]">
          {title}
        </h1>
        <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.62] text-[var(--ink-secondary)] sm:text-base">
          {description}
        </p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}
