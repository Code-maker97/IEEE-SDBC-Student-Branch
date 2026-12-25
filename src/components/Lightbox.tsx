import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react'
import { useBranch } from '../context/BranchContext'
import { ImagePlaceholder } from './ImagePlaceholder'

export function Lightbox() {
  const { lightboxItems, lightboxIndex, setLightboxIndex, closeLightbox } = useBranch()

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex, lightboxItems.length, setLightboxIndex])

  if (lightboxIndex === null || !lightboxItems[lightboxIndex]) return null
  const item = lightboxItems[lightboxIndex]

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        className="fixed inset-0 flex items-center justify-center p-4"
        style={{ zIndex: 'var(--z-lightbox)' }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
          className="absolute inset-0 bg-[#05080c]/90 backdrop-blur-sm"
        />
        <button
          type="button"
          onClick={closeLightbox}
          aria-label="Close gallery viewer"
          className="absolute right-5 top-5 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#00b5e2]/70 hover:bg-white/20"
        >
          <X className="size-5" />
        </button>

        {lightboxItems.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length)
              }
              aria-label="Previous photo"
              className="absolute left-3 z-20 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#00b5e2]/70 hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)}
              aria-label="Next photo"
              className="absolute right-3 z-20 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#00b5e2]/70 hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}

        <motion.figure
          key={item.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f14] shadow-2xl"
        >
          {item.src ? (
            <div className="flex max-h-[70vh] items-center justify-center bg-black/55">
              <img
                src={item.src}
                alt={item.alt ?? item.caption}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          ) : (
            <ImagePlaceholder
              pillar={item.pillar}
              title={item.title}
              caption={item.caption}
              dimensions={item.dimensions}
              variant="dark"
              className="min-h-[340px] sm:min-h-[420px]"
            />
          )}
          <figcaption className="border-t border-white/12 bg-[#0b0f14] px-5 py-4 text-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
              <span className="uppercase tracking-[0.12em] text-[#5cd8f5]">
                {item.tag} · Pillar: {item.pillar}
              </span>
              <span className="tabular-nums text-slate-300">
                {lightboxIndex + 1} / {lightboxItems.length}
              </span>
            </div>
            <p className="mt-1.5 text-lg font-extrabold tracking-[-0.02em] text-white">
              {item.title}
            </p>
            <p className="mt-1 text-sm text-slate-300">{item.caption}</p>
          </figcaption>
        </motion.figure>
      </div>
    </AnimatePresence>
  )
}
