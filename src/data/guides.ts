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
  code: string
  icon: IconName
  titleKey: string
  summaryKey: string
  blocks: GuideBlock[]
}

function rangeKeys(prefix: string, count: number): KeyedItem[] {
  return Array.from({ length: count }, (_, idx) => ({
    titleKey: `${prefix}${idx + 1}_title`,
    descKey: `${prefix}${idx + 1}_desc`,
  }))
}

export const GUIDE_DOCS: GuideDoc[] = [
  {
    slug: 'getting-started',
    code: '01',
    icon: 'book',
    titleKey: 'guide.sections.getting_started',
    summaryKey: 'guide.s1.desc',
    blocks: [
      { type: 'paragraph', key: 'guide.s1.desc' },
      { type: 'bullets', keys: ['guide.s1.l1', 'guide.s1.l2', 'guide.s1.l3'] },
    ],
  },
  {
    slug: 'customization',
    code: '02',
    icon: 'palette',
    titleKey: 'guide.sections.customization',
    summaryKey: 'guide.s2.desc',
    blocks: [
      { type: 'paragraph', key: 'guide.s2.desc' },
      { type: 'titled-bullets', items: rangeKeys('guide.s2.l', 10) },
    ],
  },
  {
    slug: 'library-management',
    code: '03',
    icon: 'folder',
    titleKey: 'guide.sections.library_management',
    summaryKey: 'guide.s4.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s4.desc1' },
      { type: 'paragraph', key: 'guide.s4.desc2' },
      { type: 'panel', paragraphs: ['guide.s4.desc3', 'guide.s4.desc4'] },
      { type: 'titled-bullets', items: rangeKeys('guide.s4.l', 5) },
    ],
  },
  {
    slug: 'playback',
    code: '04',
    icon: 'play',
    titleKey: 'guide.sections.playback',
    summaryKey: 'guide.s6.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s6.desc1' },
      { type: 'titled-bullets', items: rangeKeys('guide.s6.l', 7) },
    ],
  },
  {
    slug: 'audio-engine',
    code: '05',
    icon: 'sliders',
    titleKey: 'guide.sections.audio_engine',
    summaryKey: 'guide.s3.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s3.desc1' },
      { type: 'paragraph', key: 'guide.s3.desc2' },
      {
        type: 'panel',
        titleKey: 'guide.s3.attn_title',
        paragraphs: ['guide.s3.attn_desc1', 'guide.s3.attn_desc2'],
        warning: { titleKey: 'guide.s3.attn_warn_title', bodyKey: 'guide.s3.attn_warn_desc' },
      },
    ],
  },
  {
    slug: 'lyrics',
    code: '06',
    icon: 'lyrics',
    titleKey: 'guide.sections.lyrics_setup',
    summaryKey: 'guide.s5.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s5.desc1' },
      { type: 'paragraph', key: 'guide.s5.desc2' },
      {
        type: 'titled-bullets',
        surface: true,
        leadKey: 'guide.s5.desc3',
        items: rangeKeys('guide.s5.l', 7),
      },
      { type: 'heading', titleKey: 'guide.s5.cf_heading', descKey: 'guide.s5.cf_desc1' },
      {
        type: 'steps',
        items: [
          { titleKey: 'guide.s5.cf_step1_title', descKey: 'guide.s5.cf_step1_desc' },
          { titleKey: 'guide.s5.cf_step2_title', descKey: 'guide.s5.cf_step2_desc' },
          { titleKey: 'guide.s5.cf_step3_title', descKey: 'guide.s5.cf_step3_desc' },
        ],
      },
      {
        type: 'callout-code-list',
        titleKey: 'guide.s5.cf_models_title',
        items: [
          { codeKey: 'guide.s5.cf_m1_name', descKey: 'guide.s5.cf_m1_desc' },
          { codeKey: 'guide.s5.cf_m2_name', descKey: 'guide.s5.cf_m2_desc' },
          { codeKey: 'guide.s5.cf_m3_name', descKey: 'guide.s5.cf_m3_desc' },
        ],
      },
      {
        type: 'callout-list',
        tone: 'warning',
        titleKey: 'guide.s5.cf_troubleshoot_title',
        keys: ['guide.s5.cf_troubleshoot_p1', 'guide.s5.cf_troubleshoot_p2', 'guide.s5.cf_troubleshoot_p3'],
      },
    ],
  },
  {
    slug: 'plugins',
    code: '07',
    icon: 'plugins',
    titleKey: 'guide.sections.plugins',
    summaryKey: 'guide.s7.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s7.desc1' },
      {
        type: 'steps',
        items: [
          { titleKey: 'guide.s7.rom_title', descKey: 'guide.s7.rom_desc' },
          { titleKey: 'guide.s7.trans_title', descKey: 'guide.s7.trans_desc' },
          { titleKey: 'guide.s7.cf_title', descKey: 'guide.s7.cf_desc' },
          { titleKey: 'guide.s7.iconpack_title', descKey: 'guide.s7.iconpack_desc' },
          { titleKey: 'guide.s7.coreaudio_title', descKey: 'guide.s7.coreaudio_desc' },
        ],
      },
      {
        type: 'callout-list',
        tone: 'warning',
        titleKey: 'guide.s7.warn_title',
        keys: ['guide.s7.warn_p1', 'guide.s7.warn_p2', 'guide.s7.warn_p3'],
      },
    ],
  },
  {
    slug: 'smart-audio-ai',
    code: '08',
    icon: 'sparkles',
    titleKey: 'guide.sections.smart_audio_ai',
    summaryKey: 'guide.s8.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s8.desc1' },
      {
        type: 'numbered',
        items: [1, 2, 3, 4, 5].map((index) => ({
          index,
          titleKey: `guide.s8.f${index}_title`,
          descKey: `guide.s8.f${index}_desc`,
        })),
      },
    ],
  },
  {
    slug: 'mflink',
    code: '09',
    icon: 'radio',
    titleKey: 'guide.sections.mflink',
    summaryKey: 'guide.s9.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s9.desc1' },
      { type: 'paragraph', key: 'guide.s9.desc2' },
      {
        type: 'numbered',
        items: [1, 2, 3, 4, 5].map((index) => ({
          index,
          titleKey: `guide.s9.f${index}_title`,
          descKey: `guide.s9.f${index}_desc`,
          surface: index === 5,
        })),
      },
    ],
  },
  {
    slug: 'audiolab',
    code: '10',
    icon: 'soundwave',
    titleKey: 'guide.sections.audiolab',
    summaryKey: 'guide.s10.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s10.desc1' },
      { type: 'paragraph', key: 'guide.s10.desc2' },
      {
        type: 'numbered',
        items: [1, 2, 3, 4].map((index) => ({
          index,
          titleKey: `guide.s10.f${index}_title`,
          descKey: `guide.s10.f${index}_desc`,
          surface: index === 4,
        })),
      },
    ],
  },
]

export function findGuideBySlug(slug: string | undefined): GuideDoc | undefined {
  return GUIDE_DOCS.find((doc) => doc.slug === slug)
}
