import { useTranslation } from 'react-i18next'
import { ActionLink, Icon, PageHeader, Surface, Text } from '@/components/ui'

export default function PlayUnavailablePage() {
  const { t } = useTranslation()

  return (
    <section className="max-w-2xl space-y-section">
      <PageHeader
        title={t('play.title')}
        subtitle={t('play.subtitle')}
      />

      <Surface variant="tactile" className="p-card space-y-4">
        <Text variant="body">{t('play.unavailable_desc')}</Text>
        <div className="flex flex-wrap gap-3">
          <ActionLink href="/" variant="primary">
            <Icon name="home" size="xs" />
            <span>{t('common.back_home')}</span>
          </ActionLink>
          <ActionLink href="/guide" variant="outline">
            <Icon name="book" size="xs" />
            <span>{t('navbar.guide')}</span>
          </ActionLink>
        </div>
      </Surface>
    </section>
  )
}
