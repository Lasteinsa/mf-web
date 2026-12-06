import { useTranslation } from 'react-i18next'
import { Icon, SectionHeader, Surface, Text } from '@/components/ui'
import { FEATURE_SPECS } from '@/data/home'

export function FeatureGrid() {
  const { t } = useTranslation()

  return (
    <section id="features" className="space-y-6">
      <SectionHeader title={t('features.badge')} />

      <div className="space-y-2 max-w-2xl">
        <Text as="h2" variant="page-title">
          {t('features.title')}
        </Text>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
        {FEATURE_SPECS.map((feature) => (
          <Surface key={feature.id} variant="tile" className="p-card space-y-3">
            <div className="flex size-9 items-center justify-center rounded-control border border-rule bg-surface-subtle text-accent">
              <Icon name={feature.icon} size="md" />
            </div>

            <Text as="h3" variant="card-title">
              {t(feature.titleKey)}
            </Text>
            <Text variant="body">{t(feature.descKey)}</Text>
          </Surface>
        ))}
      </div>
    </section>
  )
}
