import { Camera } from 'lucide-react'
import type { ImagePillar } from '../types'

interface ImagePlaceholderProps {
  pillar: ImagePillar
  title: string
  caption: string
  dimensions?: string
  variant?: 'dark' | 'light' | 'compact'
  className?: string
  showCaption?: boolean
}

export function ImagePlaceholder({
  pillar,
  title,
  caption,
  dimensions,
  variant = 'light',
  className = '',
  showCaption = true,
}: ImagePlaceholderProps) {
  if (variant === 'compact') {
    return (
      <div
        role="img"
        aria-label={`${title} (${pillar})`}
        className={`flex size-full flex-col items-center justify-center bg-[#0b121b] p-2 text-center text-white ${className}`}
      >
        <Camera className="size-4 text-[#5cd8f5]" aria-hidden="true" />
      </div>
    )
  }

  const isDark = variant === 'dark'

  return (
    <figure
      className={`relative flex flex-col items-center justify-center overflow-hidden p-6 text-center ${
        isDark
          ? 'bg-[#0b121b] text-white'
          : 'bg-[#f4f8fa] text-[var(--ink)] dark:bg-[#0b121b] dark:text-slate-100'
      } ${className}`}
    >
      <span
        className={`inline-flex size-10 items-center justify-center rounded-xl border ${
          isDark
            ? 'border-[#00b5e2]/30 bg-[#00b5e2]/10 text-[#5cd8f5]'
            : 'border-[#00b5e2]/25 bg-white text-[#007aa6] dark:border-[#00b5e2]/30 dark:bg-[#00b5e2]/10 dark:text-[#5cd8f5]'
        }`}
      >
        <Camera className="size-5" aria-hidden="true" />
      </span>
      <p
        className={`mt-3 text-sm font-semibold ${
          isDark ? 'text-white' : 'text-[var(--ink)]'
        }`}
      >
        {title}
      </p>
      {showCaption && (
        <figcaption
          className={`mt-1 max-w-xs text-xs leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-[var(--ink-muted)]'
          }`}
        >
          {caption}
        </figcaption>
      )}
      <span
        className={`mt-3 text-xs font-medium ${
          isDark ? 'text-slate-400' : 'text-[var(--ink-muted)]'
        }`}
      >
        {dimensions ? `${pillar} · ${dimensions}` : pillar}
      </span>
    </figure>
  )
}
