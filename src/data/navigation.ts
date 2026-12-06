import type { IconName } from '@/constants/icons'

export interface NavLinkItem {
  id: string
  labelKey: string
  to: string
  icon: IconName
  matchPrefix?: string
}

export interface DonationLinkItem {
  key: 'trakteer' | 'kofi'
  labelKey: string
  footerLabelKey: string
  url: string
  code: string
}

export const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  { id: 'home', labelKey: 'navbar.home', to: '/', icon: 'home' },
  { id: 'guide', labelKey: 'navbar.guide', to: '/guide', icon: 'book', matchPrefix: '/guide' },
  { id: 'usb-dacs', labelKey: 'navbar.usb_dacs', to: '/usb-dacs', icon: 'headphones' },
  { id: 'support', labelKey: 'navbar.support', to: '/support', icon: 'chat' },
]

export const FOOTER_NAV_ITEMS: NavLinkItem[] = [
  { id: 'privacy', labelKey: 'footer.privacy_policy', to: '/privacy', icon: 'shield' },
  { id: 'supporters', labelKey: 'footer.supporters', to: '/supporters', icon: 'heart' },
  { id: 'contributors', labelKey: 'footer.contributors', to: '/contributors', icon: 'code' },
  { id: 'usb-dacs', labelKey: 'footer.usb_dacs', to: '/usb-dacs', icon: 'headphones' },
]

export const DONATION_LINKS: DonationLinkItem[] = [
  {
    key: 'trakteer',
    labelKey: 'donate.links.trakteer',
    footerLabelKey: 'footer.donate_btn',
    url: 'https://trakteer.id/hibikase',
    code: 'ID // TRAKTEER',
  },
  {
    key: 'kofi',
    labelKey: 'donate.links.kofi',
    footerLabelKey: 'footer.kofi_btn',
    url: 'https://ko-fi.com/hibikase',
    code: 'GLOBAL // KO-FI',
  },
]
