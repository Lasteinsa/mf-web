import type { IconName } from '@/constants/icons'

export interface KeyedItem {
  titleKey: string
  descKey: string
}

export interface NumberedItem {
  index: number
  titleKey: string
  descKey: string
  surface?: boolean
}

export type GuideBlock =
  | { type: 'paragraph'; key: string }
  | { type: 'heading'; titleKey: string; descKey?: string }
  | { type: 'bullets'; keys: string[] }
  | { type: 'titled-bullets'; items: KeyedItem[]; surface?: boolean; leadKey?: string }
  | { type: 'panel'; titleKey?: string; paragraphs: string[]; warning?: { titleKey: string; bodyKey: string } }
  | { type: 'steps'; items: KeyedItem[] }
  | { type: 'numbered'; items: NumberedItem[] }
  | { type: 'callout-list'; tone: 'info' | 'warning'; titleKey: string; keys: string[] }
  | { type: 'callout-code-list'; titleKey: string; items: { codeKey: string; descKey: string }[] }

export interface GuideDoc {
  slug: string
  order: number
  icon: IconName
  titleKey: string
  summaryKey: string
  blocks: GuideBlock[]
}

export function rangeKeys(prefix: string, count: number): KeyedItem[] {
  return Array.from({ length: count }, (_, idx) => ({
    titleKey: `${prefix}${idx + 1}_title`,
    descKey: `${prefix}${idx + 1}_desc`,
  }))
}

export function numberedKeys(prefix: string, count: number, highlightLast = false): NumberedItem[] {
  return Array.from({ length: count }, (_, idx) => ({
    index: idx + 1,
    titleKey: `${prefix}${idx + 1}_title`,
    descKey: `${prefix}${idx + 1}_desc`,
    surface: highlightLast && idx === count - 1,
  }))
}
