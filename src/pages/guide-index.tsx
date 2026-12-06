import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon, PageHeader, Surface, Text } from '@/components/ui'
import { GUIDE_DOCS, type GuideDoc } from '@/data/guides'

function GuideChapterCard({ doc }: { doc: GuideDoc }) {
  const { t } = useTranslation()

  return (
    <Link to={`/guide/${doc.slug}`} className="block group">
      <Surface variant="tile" interactive className="h-full p-card flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-9 items-center justify-center rounded-control border border-rule bg-surface-subtle text-accent">
              <Icon name={doc.icon} size="md" />
            </div>
            <Text variant="meta">{doc.order} / {GUIDE_DOCS.length}</Text>
          </div>
          <Text as="h2" variant="card-title" className="group-hover:text-accent transition-colors">
            {t(doc.titleKey)}
          </Text>
          <Text variant="body" className="line-clamp-2">
            {t(doc.summaryKey)}
          </Text>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-rule font-mono text-xs text-muted group-hover:text-ink transition-colors">
          <span>/guide/{doc.slug}</span>
          <Icon
            name="arrow-right"
            size="xs"
            className="transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent"
          />
        </div>
      </Surface>
    </Link>
  )
}

export default function GuideIndexPage() {
  const { t } = useTranslation()

  return (
    <section className="space-y-8">
      <PageHeader
        eyebrow={t('navbar.guide')}
        meta={`${GUIDE_DOCS.length} chapters`}
        title={t('guide.title')}
        subtitle={t('guide.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
        {GUIDE_DOCS.map((doc) => (
          <GuideChapterCard key={doc.slug} doc={doc} />
        ))}
      </div>
    </section>
  )
}
