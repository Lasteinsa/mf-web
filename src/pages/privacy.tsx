import { useTranslation } from 'react-i18next'
import { Icon, PageHeader, Surface, Text } from '@/components/ui'
import { PRIVACY_SECTIONS, type PrivacySectionSpec } from '@/data/pages'

function PrivacyClauseCard({ section }: { section: PrivacySectionSpec }) {
  const { t } = useTranslation()

  return (
    <Surface variant="panel" className="p-card space-y-2.5">
      <div className="flex items-center gap-2.5">
        <Icon name={section.icon} size="sm" className="text-accent" />
        <Text as="h2" variant="card-title">
          {t(section.titleKey)}
        </Text>
      </div>
      <Text variant="body">{t(section.descKey)}</Text>
    </Surface>
  )
}

export default function PrivacyPage() {
  const { t } = useTranslation()

  return (
    <section className="max-w-3xl space-y-section">
      <div className="space-y-2">
        <PageHeader title={t('privacy.title')} subtitle={t('privacy.subtitle')} />
        <Text variant="meta" as="p">
          {t('privacy.effective_date')}
        </Text>
      </div>

      <div className="space-y-4">
        {PRIVACY_SECTIONS.map((section) => (
          <PrivacyClauseCard key={section.id} section={section} />
        ))}
      </div>

      <Text variant="meta" as="p">
        {t('privacy.footer_note')}
      </Text>
    </section>
  )
}
