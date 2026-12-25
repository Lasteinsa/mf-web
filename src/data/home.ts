import type { IconName } from '@/constants/icons'
import { EXTERNAL_LINKS } from '@/data/site'

export interface HeroActionItem {
  id: string
  labelKey: string
  href: string | null
  icon: IconName
  primary: boolean
  external?: boolean
  reloadDocument?: boolean
}

export interface FeatureSpecItem {
  id: string
  titleKey: string
  descKey: string
  icon: IconName
}

export interface CommunityCardSpec {
  id: string
  to: string
  titleKey: string
  descKey: string
  buttonKey: string
  icon: IconName
}

export const HERO_ACTIONS: HeroActionItem[] = [
  {
    id: 'install',
    labelKey: 'hero.google_play',
    href: EXTERNAL_LINKS.install,
    icon: 'download',
    primary: true,
    external: true,
  },
  {
    id: 'try-web',
    labelKey: 'hero.try_in_web',
    href: '/play/',
    icon: 'play',
    primary: false,
    external: false,
    reloadDocument: true,
  },
  {
    id: 'discord',
    labelKey: 'hero.discord_support',
    href: EXTERNAL_LINKS.discord,
    icon: 'chat',
    primary: false,
    external: true,
  },
]

export const FEATURE_SPECS: FeatureSpecItem[] = [
  { id: 'audio-engine', titleKey: 'features.f1_title', descKey: 'features.f1_desc', icon: 'headphones' },
  { id: 'mflink', titleKey: 'features.f2_title', descKey: 'features.f2_desc', icon: 'radio' },
  { id: 'audiolab', titleKey: 'features.f3_title', descKey: 'features.f3_desc', icon: 'soundwave' },
  { id: 'lyrics', titleKey: 'features.f4_title', descKey: 'features.f4_desc', icon: 'lyrics' },
  { id: 'themes', titleKey: 'features.f5_title', descKey: 'features.f5_desc', icon: 'palette' },
  { id: 'library', titleKey: 'features.f6_title', descKey: 'features.f6_desc', icon: 'shield' },
]

export const COMMUNITY_CARDS: CommunityCardSpec[] = [
  {
    id: 'supporters',
    to: '/supporters',
    titleKey: 'community_cta.supporters_title',
    descKey: 'community_cta.supporters_desc',
    buttonKey: 'community_cta.supporters_btn',
    icon: 'heart',
  },
  {
    id: 'contributors',
    to: '/contributors',
    titleKey: 'community_cta.contributors_title',
    descKey: 'community_cta.contributors_desc',
    buttonKey: 'community_cta.contributors_btn',
    icon: 'users',
  },
]
