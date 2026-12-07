import { m } from 'motion/react'
import { BOOT_EXIT_TRANSITION } from '@/constants/motion'
import { SITE_META } from '@/data/site'

export function BootScreen() {
  return (
    <m.div
      role="status"
      aria-label={`Loading ${SITE_META.brand}`}
      initial={false}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={BOOT_EXIT_TRANSITION}
      className="fixed inset-0 z-100 pointer-events-none flex items-center justify-center bg-canvas text-ink blueprint-grid px-page-x"
    >
      <div className="w-48 space-y-2.5">
        <div className="text-center font-heading font-bold tracking-[0.14em] uppercase text-sm">
          {SITE_META.brand}
        </div>
        <div className="h-0.5 w-full bg-rule overflow-hidden">
          <div className="h-full w-1/3 bg-accent loader-bar" />
        </div>
      </div>
    </m.div>
  )
}
