import { ensureGuideTranslations, getAppLanguage } from '@/i18n/i18n'
import { createLazyRoute, type LazyRouteEntry } from './lazy-route'

export const ROUTE_ENTRIES = {
  home: createLazyRoute(() => import('@/pages/home')),
  guideLayout: createLazyRoute(() => import('@/pages/guide-layout')),
  guideIndex: createLazyRoute(() => import('@/pages/guide-index')),
  guideDetail: createLazyRoute(() => import('@/pages/guide-detail')),
  privacy: createLazyRoute(() => import('@/pages/privacy')),
  support: createLazyRoute(() => import('@/pages/support')),
  closedTesting: createLazyRoute(() => import('@/pages/closed-testing')),
  donate: createLazyRoute(() => import('@/pages/donate')),
  supporters: createLazyRoute(() => import('@/pages/supporters')),
  contributors: createLazyRoute(() => import('@/pages/contributors')),
  usbDacs: createLazyRoute(() => import('@/pages/usb-dacs')),
  playUnavailable: createLazyRoute(() => import('@/pages/play-unavailable')),
  notFound: createLazyRoute(() => import('@/pages/not-found')),
} as const

const STATIC_ROUTE_PRELOADERS: Record<string, LazyRouteEntry> = {
  '/': ROUTE_ENTRIES.home,
  '/privacy': ROUTE_ENTRIES.privacy,
  '/support': ROUTE_ENTRIES.support,
  '/closed-testing': ROUTE_ENTRIES.closedTesting,
  '/donate': ROUTE_ENTRIES.donate,
  '/supporters': ROUTE_ENTRIES.supporters,
  '/contributors': ROUTE_ENTRIES.contributors,
  '/usb-dacs': ROUTE_ENTRIES.usbDacs,
  '/play': ROUTE_ENTRIES.playUnavailable,
}

export function preloadRouteForPath(pathname: string): Promise<unknown> {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  if (normalized === '/guide') {
    return Promise.allSettled([
      ROUTE_ENTRIES.guideLayout.preload(),
      ROUTE_ENTRIES.guideIndex.preload(),
      ensureGuideTranslations(getAppLanguage()),
    ])
  }

  if (normalized.startsWith('/guide/')) {
    return Promise.allSettled([
      ROUTE_ENTRIES.guideLayout.preload(),
      ROUTE_ENTRIES.guideDetail.preload(),
      ensureGuideTranslations(getAppLanguage()),
    ])
  }

  const target = STATIC_ROUTE_PRELOADERS[normalized] ?? ROUTE_ENTRIES.notFound
  return target.preload()
}

export function resetFailedRoutes(): void {
  for (const entry of Object.values(ROUTE_ENTRIES)) {
    entry.resetIfFailed()
  }
}
