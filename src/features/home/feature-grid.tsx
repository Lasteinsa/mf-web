import { useTranslation } from 'react-i18next'
import { Icon, Surface, Text } from '@/components/ui'
import { FEATURE_SPECS } from '@/data/home'

export function FeatureGrid() {
  const { t } = useTranslation()

  return (
    <section id="features" className="py-6 sm:py-12">
      <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
        <div className="w-full space-y-3 lg:sticky lg:top-24 lg:w-1/3">
          <Text as="h2" variant="page-title">
            {t('features.title')}
          </Text>
        </div>

        <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-grid lg:w-2/3">
          {FEATURE_SPECS.map((feature) => (
            <Surface key={feature.id} variant="tile" className="p-card space-y-3.5">
              <div className="flex size-10 items-center justify-center rounded-tile bg-canvas surface-base text-accent">
                <Icon name={feature.icon} size="md" />
              </div>

              <Text as="h3" variant="card-title">
                {t(feature.titleKey)}
              </Text>
              <Text variant="body">{t(feature.descKey)}</Text>
            </Surface>
          ))}
        </div>
      </div>
    </section>
  )
}
