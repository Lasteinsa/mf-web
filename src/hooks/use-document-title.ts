import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const APP_TITLE = 'Mellifluous Music Player'
const BRAND_SUFFIX = 'Mellifluous'

const ROUTE_TITLE_KEYS: Record<string, string> = {
  '/guide': 'guide.title',
  '/privacy': 'privacy.title',
  '/support': 'support.title',
  '/closed-testing': 'closed_testing.title',
  '/donate': 'donate.title',
  '/supporters': 'supporters.title',
  '/contributors': 'contributors.title',
  '/usb-dacs': 'usb_dacs.title',
  '/play': 'play.title',
}

export function useDocumentTitle(pathname: string): void {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    if (normalized === '/') {
      document.title = APP_TITLE
      return
    }
    if (normalized.startsWith('/guide/')) {
      document.title = `${t('guide.title')} · ${BRAND_SUFFIX}`
      return
    }
    const key = ROUTE_TITLE_KEYS[normalized] ?? 'common.not_found_title'
    document.title = `${t(key)} · ${BRAND_SUFFIX}`
  }, [pathname, t, i18n.language])
}

export function useCustomDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} · ${BRAND_SUFFIX}`
  }, [title])
}
