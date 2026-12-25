import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'
import { useBranch } from '../context/BranchContext'

export function ToastContainer() {
  const { toasts, dismissToast } = useBranch()

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      style={{ zIndex: 'var(--z-toast)' }}
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon =
            toast.tone === 'success'
              ? CheckCircle2
              : toast.tone === 'warning'
                ? AlertTriangle
                : Info
          const iconColor =
            toast.tone === 'success'
              ? 'text-emerald-500'
              : toast.tone === 'warning'
                ? 'text-amber-500'
                : 'text-[#00B5E2]'
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-xl shadow-slate-950/12 dark:shadow-black/45"
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--ink)]">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 truncate text-xs text-[var(--ink-muted)]">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-full p-1 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
