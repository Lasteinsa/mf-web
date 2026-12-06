import { m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { Text } from '@/components/ui'
import { BOOT_EXIT_TRANSITION } from '@/constants/motion'
import { SITE_META } from '@/data/site'

export function BootScreen() {
  const { pathname } = useLocation()
  const { t } = useTranslation()

  return (
    <m.div
      role="status"
      aria-label={`Loading ${SITE_META.brand}`}
      initial={false}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={BOOT_EXIT_TRANSITION}
      className="fixed inset-0 z-100 pointer-events-none flex items-center justify-center bg-canvas text-ink paper-grid px-page-x"
    >
      <div className="w-56 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 bg-accent" aria-hidden="true" />
            <span className="font-heading font-bold tracking-[0.14em] uppercase text-sm">
              {SITE_META.brand}
            </span>
          </div>
          <Text variant="meta">{t('common.boot_tag')}</Text>
        </div>

        <div className="h-0.5 w-full bg-rule overflow-hidden">
          <div className="h-full w-1/3 bg-accent loader-bar" />
        </div>

        <Text variant="meta" as="div" className="truncate">
          {t('common.boot_prefix')} {pathname}
        </Text>
      </div>
    </m.div>
  )
}
