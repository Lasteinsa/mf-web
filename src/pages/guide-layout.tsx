import { use } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useLocation, useOutlet, useParams } from 'react-router-dom'
import { PAGE_ENTER_TRANSITION, PAGE_EXIT_TRANSITION } from '@/constants/motion'
import { GuideSidebar } from '@/features/guide/guide-sidebar'
import { ensureGuideTranslations } from '@/i18n/i18n'

function resetScrollPosition(): void {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

export default function GuideLayout() {
  const { i18n } = useTranslation()
  const lang = i18n.language === 'id' ? 'id' : 'en'
  use(ensureGuideTranslations(lang))

  const { pathname } = useLocation()
  const { slug } = useParams()
  const outlet = useOutlet()
  const isDetail = Boolean(slug)

  return (
    <div className={isDetail ? 'flex items-start gap-8' : ''}>
      {isDetail && slug && <GuideSidebar activeSlug={slug} />}

      <div className={isDetail ? 'min-w-0 flex-1 max-w-3xl' : 'w-full'}>
        <AnimatePresence mode="wait" initial={false} onExitComplete={resetScrollPosition}>
          <m.div
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: PAGE_EXIT_TRANSITION }}
            transition={PAGE_ENTER_TRANSITION}
          >
            {outlet}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
