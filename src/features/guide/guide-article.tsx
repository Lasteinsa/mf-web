import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Callout, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { GUIDE_DOCS, type GuideBlock, type GuideDoc, type KeyedItem, type NumberedItem } from '@/data/guides'
import { useCustomDocumentTitle } from '@/hooks/use-document-title'

function TitledBulletList({ items }: { items: KeyedItem[] }) {
  const { t } = useTranslation()
  return (
    <ul className="space-y-3 pl-5 list-disc marker:text-accent text-sm sm:text-base leading-relaxed text-ink">
      {items.map((item) => (
        <li key={item.titleKey}>
          <strong className="font-semibold text-ink">{t(item.titleKey)}</strong>{' '}
          <span className="text-muted">{t(item.descKey)}</span>
        </li>
      ))}
    </ul>
  )
}

function PanelBlock({ block }: { block: Extract<GuideBlock, { type: 'panel' }> }) {
  const { t } = useTranslation()
  return (
    <Surface variant="panel" className="p-card space-y-4">
      {block.titleKey && (
        <Text as="h3" variant="card-title">
          {t(block.titleKey)}
        </Text>
      )}
      {block.paragraphs.map((key) => (
        <Text key={key} variant="body">
          {t(key)}
        </Text>
      ))}
      {block.warning && (
        <Callout tone="warning" title={t(block.warning.titleKey)}>
          <p>{t(block.warning.bodyKey)}</p>
        </Callout>
      )}
    </Surface>
  )
}

function StepsBlock({ items }: { items: KeyedItem[] }) {
  const { t } = useTranslation()
  return (
    <Surface variant="panel" className="p-card divide-y divide-rule">
      {items.map((item) => (
        <div key={item.titleKey} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
          <Text as="h3" variant="card-title" className="text-lg sm:text-xl">
            {t(item.titleKey)}
          </Text>
          <Text variant="body">{t(item.descKey)}</Text>
        </div>
      ))}
    </Surface>
  )
}

function NumberedBlock({ items }: { items: NumberedItem[] }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-5">
      {items.map((item) => {
        const inner = (
          <div className="space-y-1.5">
            <Text as="h3" variant="card-title" className="text-lg sm:text-xl">
              <span className="font-mono text-accent mr-2">{item.index}.</span>
              {t(item.titleKey)}
            </Text>
            <Text variant="body">{t(item.descKey)}</Text>
          </div>
        )
        return item.surface ? (
          <Surface key={item.titleKey} variant="panel" className="p-card">
            {inner}
          </Surface>
        ) : (
          <div key={item.titleKey}>{inner}</div>
        )
      })}
    </div>
  )
}

function TitledBulletsBlock({ block }: { block: Extract<GuideBlock, { type: 'titled-bullets' }> }) {
  const { t } = useTranslation()
  const content = (
    <div className="space-y-4">
      {block.leadKey && (
        <Text as="p" variant="body" className="text-ink font-medium">
          {t(block.leadKey)}
        </Text>
      )}
      <TitledBulletList items={block.items} />
    </div>
  )
  return block.surface ? <Surface variant="panel" className="p-card">{content}</Surface> : content
}

function CalloutCodeBlock({ block }: { block: Extract<GuideBlock, { type: 'callout-code-list' }> }) {
  const { t } = useTranslation()
  return (
    <Callout tone="info" title={t(block.titleKey)}>
      <ul className="space-y-3">
        {block.items.map((item) => (
          <li key={item.codeKey} className="space-y-0.5">
            <div className="font-mono text-xs sm:text-sm font-semibold text-ink">{t(item.codeKey)}</div>
            <div className="text-xs sm:text-sm text-muted">{t(item.descKey)}</div>
          </li>
        ))}
      </ul>
    </Callout>
  )
}

function GuideBlockView({ block }: { block: GuideBlock }) {
  const { t } = useTranslation()

  if (block.type === 'paragraph') return <Text variant="body">{t(block.key)}</Text>
  if (block.type === 'heading') {
    return (
      <div className="pt-6 space-y-2.5">
        <Text as="h2" variant="card-title">{t(block.titleKey)}</Text>
        {block.descKey && <Text variant="body">{t(block.descKey)}</Text>}
      </div>
    )
  }
  if (block.type === 'bullets') {
    return (
      <ul className="space-y-2.5 pl-5 list-disc marker:text-accent text-sm sm:text-base leading-relaxed text-muted">
        {block.keys.map((key) => <li key={key}>{t(key)}</li>)}
      </ul>
    )
  }
  if (block.type === 'titled-bullets') return <TitledBulletsBlock block={block} />
  if (block.type === 'panel') return <PanelBlock block={block} />
  if (block.type === 'steps') return <StepsBlock items={block.items} />
  if (block.type === 'numbered') return <NumberedBlock items={block.items} />
  if (block.type === 'callout-code-list') return <CalloutCodeBlock block={block} />

  return (
    <Callout tone={block.tone} title={t(block.titleKey)}>
      <ul className="space-y-2 pl-4 list-disc">
        {block.keys.map((key) => <li key={key}>{t(key)}</li>)}
      </ul>
    </Callout>
  )
}

function GuidePager({ doc }: { doc: GuideDoc }) {
  const { t } = useTranslation()
  const idx = GUIDE_DOCS.findIndex((item) => item.slug === doc.slug)
  const prev = idx > 0 ? GUIDE_DOCS[idx - 1] : null
  const next = idx >= 0 && idx < GUIDE_DOCS.length - 1 ? GUIDE_DOCS[idx + 1] : null

  return (
    <nav aria-label="Chapter pagination" className="grid grid-cols-1 sm:grid-cols-2 gap-grid pt-6 border-t border-rule">
      {prev ? (
        <Link to={`/guide/${prev.slug}`} className="group block">
          <Surface variant="tile" interactive className="p-tile space-y-1">
            <div className="flex items-center gap-1.5 font-sans text-xs font-medium text-muted">
              <Icon name="arrow-left" size="xs" />
              <span>{t('common.previous')}</span>
            </div>
            <div className="font-heading text-base font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
              {prev.order}. {t(prev.titleKey)}
            </div>
          </Surface>
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link to={`/guide/${next.slug}`} className="group block sm:text-right">
          <Surface variant="tile" interactive className="p-tile space-y-1">
            <div className="flex items-center sm:justify-end gap-1.5 font-sans text-xs font-medium text-muted">
              <span>{t('common.next')}</span>
              <Icon name="arrow-right" size="xs" />
            </div>
            <div className="font-heading text-base font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
              {next.order}. {t(next.titleKey)}
            </div>
          </Surface>
        </Link>
      )}
    </nav>
  )
}

export function GuideArticle({ doc }: { doc: GuideDoc }) {
  const { t } = useTranslation()
  useCustomDocumentTitle(t(doc.titleKey))

  return (
    <article className="space-y-10">
      <Link
        to="/guide"
        className="inline-flex lg:hidden items-center gap-2 font-sans text-xs font-medium text-muted hover:text-ink transition-colors"
      >
        <Icon name="arrow-left" size="xs" />
        <span>{t('common.back_to_guide')}</span>
      </Link>

      <PageHeader meta={`${doc.order} / ${GUIDE_DOCS.length}`} title={t(doc.titleKey)} />

      <div className="space-y-8">
        {doc.blocks.map((block, index) => (
          <GuideBlockView key={`${doc.slug}-${block.type}-${index}`} block={block} />
        ))}
      </div>

      <GuidePager doc={doc} />
    </article>
  )
}
