import { numberedKeys, rangeKeys, type GuideDoc } from './types'

export const ADVANCED_GUIDES: GuideDoc[] = [
  {
    slug: 'mftools',
    order: 8,
    icon: 'tools',
    titleKey: 'guide.sections.mftools',
    summaryKey: 'guide.s8.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s8.desc1' },
      { type: 'heading', titleKey: 'guide.s8.org_heading', descKey: 'guide.s8.org_desc' },
      { type: 'steps', items: rangeKeys('guide.s8.o', 5) },
      { type: 'heading', titleKey: 'guide.s8.studio_heading', descKey: 'guide.s8.studio_desc' },
      { type: 'steps', items: rangeKeys('guide.s8.st', 4) },
    ],
  },
  {
    slug: 'remote-sync',
    order: 9,
    icon: 'server',
    titleKey: 'guide.sections.remote_sync',
    summaryKey: 'guide.s9.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s9.desc1' },
      { type: 'numbered', items: numberedKeys('guide.s9.f', 5) },
      {
        type: 'callout-list',
        tone: 'info',
        titleKey: 'guide.s9.security_title',
        keys: ['guide.s9.security_p1', 'guide.s9.security_p2'],
      },
    ],
  },
  {
    slug: 'mflink',
    order: 10,
    icon: 'radio',
    titleKey: 'guide.sections.mflink',
    summaryKey: 'guide.s10.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s10.desc1' },
      { type: 'paragraph', key: 'guide.s10.desc2' },
      { type: 'numbered', items: numberedKeys('guide.s10.f', 5, true) },
    ],
  },
  {
    slug: 'audiolab',
    order: 11,
    icon: 'soundwave',
    titleKey: 'guide.sections.audiolab',
    summaryKey: 'guide.s11.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s11.desc1' },
      { type: 'paragraph', key: 'guide.s11.desc2' },
      { type: 'numbered', items: numberedKeys('guide.s11.f', 5, true) },
    ],
  },
  {
    slug: 'smart-audio-ai',
    order: 12,
    icon: 'sparkles',
    titleKey: 'guide.sections.smart_audio_ai',
    summaryKey: 'guide.s12.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s12.desc1' },
      { type: 'numbered', items: numberedKeys('guide.s12.f', 7) },
    ],
  },
  {
    slug: 'lite-mode',
    order: 13,
    icon: 'bolt',
    titleKey: 'guide.sections.lite_mode',
    summaryKey: 'guide.s13.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s13.desc1' },
      { type: 'paragraph', key: 'guide.s13.desc2' },
      { type: 'titled-bullets', surface: true, items: rangeKeys('guide.s13.f', 5) },
    ],
  },
  {
    slug: 'plugins',
    order: 14,
    icon: 'plugins',
    titleKey: 'guide.sections.plugins',
    summaryKey: 'guide.s14.desc1',
    blocks: [
      { type: 'paragraph', key: 'guide.s14.desc1' },
      { type: 'heading', titleKey: 'guide.s14.ondemand_heading', descKey: 'guide.s14.ondemand_desc' },
      { type: 'steps', items: rangeKeys('guide.s14.p', 4) },
      { type: 'heading', titleKey: 'guide.s14.bundled_heading' },
      { type: 'titled-bullets', surface: true, items: rangeKeys('guide.s14.b', 2) },
      { type: 'heading', titleKey: 'guide.s14.storage_heading' },
      { type: 'titled-bullets', items: rangeKeys('guide.s14.st', 3) },
      {
        type: 'callout-list',
        tone: 'warning',
        titleKey: 'guide.s14.warn_title',
        keys: ['guide.s14.warn_p1', 'guide.s14.warn_p2', 'guide.s14.warn_p3'],
      },
    ],
  },
]
