export const EDITION_COVER_CLASSES = ['cover-27-1', 'cover-27-2', 'cover-27-3'] as const

const BRAND_TONES = [
  'bg-[#0b0f14] text-white dark:bg-[#00b5e2] dark:text-[#070b10]',
  'bg-[#00629b] text-white dark:bg-[#007da8] dark:text-white',
  'bg-[#00b5e2]/20 text-[#004e7c] dark:bg-white/14 dark:text-[#7ce1f8]',
] as const

export function getBrandTone(index: number): string {
  return BRAND_TONES[index % BRAND_TONES.length]
}

export const PRIMARY_PILL_BTN =
  'bg-[#0b0f14] text-white transition-colors hover:bg-[#00629b] dark:bg-[#00b5e2] dark:text-[#070b10] dark:hover:bg-[#5cd8f5]'
