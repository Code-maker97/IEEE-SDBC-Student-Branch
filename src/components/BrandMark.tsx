interface BrandMarkProps {
  inverted?: boolean
  compact?: boolean
}

export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className={`block h-8 w-[5px] shrink-0 rounded-full ${
          inverted
            ? 'bg-gradient-to-b from-[#67e8f9] to-[#00b5e2]'
            : 'bg-gradient-to-b from-[#00b5e2] to-[#00629b]'
        }`}
      />
      {compact ? (
        <span
          className={`font-sans text-[15px] font-extrabold tracking-[-0.02em] whitespace-nowrap ${
            inverted ? 'text-white' : 'text-[var(--ink)]'
          }`}
        >
          IEEE SDBC
        </span>
      ) : (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-sans text-[15px] font-extrabold tracking-[-0.02em] whitespace-nowrap ${
              inverted ? 'text-white' : 'text-[var(--ink)]'
            }`}
          >
            IEEE Student Branch{' '}
            <span className={inverted ? 'text-[#5cd8f5]' : 'text-[#007da8] dark:text-[#5cd8f5]'}>
              SDBC
            </span>
          </span>
          <span
            className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap ${
              inverted ? 'text-slate-400' : 'text-[var(--ink-muted)]'
            }`}
          >
            STB02821A · MP Section
          </span>
        </span>
      )}
    </span>
  )
}
