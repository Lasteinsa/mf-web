import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { ActionLink, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { useCustomDocumentTitle } from '@/hooks/use-document-title'

export default function NotFoundPage() {
  const { pathname } = useLocation()
  const { t } = useTranslation()
  useCustomDocumentTitle(t('common.not_found_title'))

  return (
    <section className="max-w-2xl space-y-section">
      <PageHeader
        eyebrow="404"
        title={t('common.not_found_title')}
        subtitle={t('common.not_found_desc')}
      />

      <Surface variant="tactile" className="p-card space-y-4">
        <Text variant="meta" as="div">
          {pathname}
        </Text>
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
