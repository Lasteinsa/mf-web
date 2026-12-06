import type { IconName } from '@/constants/icons'
import { EXTERNAL_LINKS } from '@/data/site'

export interface PrivacySectionSpec {
  id: string
  titleKey: string
  descKey: string
  icon: IconName
}

export interface ClosedTestingStepSpec {
  step: number
  titleKey: string
  descKey: string
  actionKey: string
  href: string | null
  icon: IconName
}

export interface SupportChannelSpec {
  id: string
  labelKey: string
  href: string | null
  icon: IconName
}

export const PRIVACY_SECTIONS: PrivacySectionSpec[] = [
  { id: 'local-only', titleKey: 'privacy.s1_title', descKey: 'privacy.s1_desc', icon: 'shield' },
  { id: 'storage', titleKey: 'privacy.s2_title', descKey: 'privacy.s2_desc', icon: 'folder' },
  { id: 'lyrics', titleKey: 'privacy.s3_title', descKey: 'privacy.s3_desc', icon: 'lyrics' },
  { id: 'no-ads', titleKey: 'privacy.s4_title', descKey: 'privacy.s4_desc', icon: 'check' },
]

export const CLOSED_TESTING_STEPS: ClosedTestingStepSpec[] = [
  {
    step: 1,
    titleKey: 'closed_testing.steps.join_group.title',
    descKey: 'closed_testing.steps.join_group.description',
    actionKey: 'closed_testing.steps.join_group.action',
    href: EXTERNAL_LINKS.googleGroup,
    icon: 'users',
  },
  {
    step: 2,
    titleKey: 'closed_testing.steps.accept_invite.title',
    descKey: 'closed_testing.steps.accept_invite.description',
    actionKey: 'closed_testing.steps.accept_invite.action',
    href: EXTERNAL_LINKS.testingInvite,
    icon: 'mail',
  },
  {
    step: 3,
    titleKey: 'closed_testing.steps.install_app.title',
    descKey: 'closed_testing.steps.install_app.description',
    actionKey: 'closed_testing.steps.install_app.action',
    href: EXTERNAL_LINKS.install,
    icon: 'download',
  },
]

export const SUPPORT_CHANNELS: SupportChannelSpec[] = [
  {
    id: 'discord',
    labelKey: 'support.links.discord',
    href: EXTERNAL_LINKS.discord,
    icon: 'chat',
  },
  {
    id: 'telegram',
    labelKey: 'support.links.telegram',
    href: EXTERNAL_LINKS.telegram,
    icon: 'mail',
  },
]
