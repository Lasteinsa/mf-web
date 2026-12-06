import { useTranslation } from 'react-i18next'
import { ActionLink, Badge, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { CLOSED_TESTING_STEPS, type ClosedTestingStepSpec } from '@/data/pages'
import { EXTERNAL_LINKS } from '@/data/site'

function TestingStepCard({ step }: { step: ClosedTestingStepSpec }) {
  const { t } = useTranslation()

  return (
    <Surface variant="tactile" className="p-card flex flex-col justify-between gap-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-control border border-rule bg-surface-subtle text-accent">
            <Icon name={step.icon} size="md" />
          </div>
          <Badge variant="outline">STEP {step.code}</Badge>
        </div>

        <Text as="h2" variant="card-title">
          {t(step.titleKey)}
        </Text>
        <Text variant="body">{t(step.descKey)}</Text>
      </div>

      {step.href ? (
        <ActionLink href={step.href} variant="primary" className="w-full justify-between">
          <span>{t(step.actionKey)}</span>
          <Icon name="arrow-up-right" size="xs" />
        </ActionLink>
      ) : (
        <Badge variant="subtle">{t('common.unavailable')}</Badge>
      )}
    </Surface>
  )
}

export default function ClosedTestingPage() {
  const { t } = useTranslation()

  return (
    <section className="space-y-section">
      <PageHeader
        kicker="RELEASE // EARLY ACCESS"
        code="03 STEPS"
        title={t('closed_testing.title')}
        subtitle={t('closed_testing.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-grid">
        {CLOSED_TESTING_STEPS.map((step) => (
          <TestingStepCard key={step.code} step={step} />
        ))}
      </div>

      <Surface variant="panel" className="p-card flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Text variant="body" className="text-ink font-medium">
            {t('closed_testing.help_discord')}
          </Text>
          <Text variant="meta" as="p">
            {t('closed_testing.note')}
          </Text>
        </div>

        {EXTERNAL_LINKS.discord && (
          <ActionLink href={EXTERNAL_LINKS.discord} variant="outline">
            <Icon name="chat" size="xs" />
            <span>Discord</span>
            <Icon name="arrow-up-right" size="xs" />
          </ActionLink>
        )}
      </Surface>
    </section>
  )
}
