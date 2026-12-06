export interface ExternalLinks {
  discord: string | null
  download: string | null
  install: string | null
  googleGroup: string | null
  testingInvite: string | null
  telegram: string | null
}

function readEnvLink(value: string | undefined): string | null {
  const trimmed = value?.trim()
  if (!trimmed || trimmed === '#') return null
  return trimmed
}

export const EXTERNAL_LINKS: ExternalLinks = {
  discord: readEnvLink(import.meta.env.VITE_DISCORD_LINK),
  download: readEnvLink(import.meta.env.VITE_DOWNLOAD_LINK),
  install: readEnvLink(import.meta.env.VITE_GOOGLE_PLAY_LINK) ?? readEnvLink(import.meta.env.VITE_DOWNLOAD_LINK),
  googleGroup: readEnvLink(import.meta.env.VITE_GOOGLE_GROUP_LINK),
  testingInvite: readEnvLink(import.meta.env.VITE_TESTING_INVITE_LINK),
  telegram: readEnvLink(import.meta.env.VITE_TELEGRAM_LINK),
}

export const SITE_META = {
  brand: 'MELLIFLUOUS',
  statusLabel: 'ANDROID',
  parentSiteUrl: 'https://lasteinsa.my.id',
  parentBrand: 'LASTEINSA',
  hiddenFooterPaths: ['/donate', '/privacy'] as readonly string[],
  fallbackWatermark: '404',
} as const

export function resolveRouteWatermark(pathname: string): string {
  if (pathname === '/') return '01'
  if (pathname === '/guide' || pathname.startsWith('/guide/')) return '02'
  if (pathname === '/usb-dacs') return '03'
  if (pathname === '/supporters' || pathname === '/contributors') return '04'
  if (['/support', '/donate', '/closed-testing', '/privacy'].includes(pathname)) return '05'
  return SITE_META.fallbackWatermark
}
