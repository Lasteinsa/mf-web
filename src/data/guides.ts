import { ADVANCED_GUIDES } from './guide-chapters/advanced'
import { CORE_GUIDES } from './guide-chapters/core'
import type { GuideDoc } from './guide-chapters/types'

export type { GuideBlock, GuideDoc, KeyedItem, NumberedItem } from './guide-chapters/types'

export const GUIDE_DOCS: GuideDoc[] = [...CORE_GUIDES, ...ADVANCED_GUIDES]

export function findGuideBySlug(slug: string | undefined): GuideDoc | undefined {
  return GUIDE_DOCS.find((doc) => doc.slug === slug)
}
