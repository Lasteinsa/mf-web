import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { ActionLink, Button, Icon, SectionHeader, Skeleton, Surface, Text } from '@/components/ui'

export function RouteFallback() {
  const { pathname } = useLocation()
  const { t } = useTranslation()

  return (
    <div role="status" aria-live="polite" className="loader-reveal space-y-8 py-8">
      <div className="space-y-3">
        <SectionHeader kicker={t('common.loading_kicker')} code={`${t('common.loading_prefix')} ${pathname}`} />
        <div className="h-0.5 w-full bg-rule overflow-hidden">
          <div className="h-full w-1/3 bg-accent loader-bar" />
        </div>
      </div>

      <Surface variant="panel" className="p-card space-y-4">
        <Skeleton className="h-8 w-2/5" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-3/5" />
      </Surface>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-grid">
        <Surface variant="panel" className="p-tile space-y-3">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-4 w-3/4" />
        </Surface>
        <Surface variant="panel" className="p-tile space-y-3">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
        </Surface>
      </div>
    </div>
  )
}

export function RouteErrorFallback({ path, onRetry }: { path: string; onRetry: () => void }) {
  const { t } = useTranslation()

  return (
    <div role="alert" className="space-y-6 py-8">
      <SectionHeader kicker={t('common.error_kicker')} code={path} />

      <Surface variant="tactile" className="p-card space-y-4">
        <Text variant="card-title">{t('common.error_title')}</Text>
        <Text variant="body">{t('common.error_desc')}</Text>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="primary" onClick={onRetry}>
            <Icon name="refresh" size="xs" />
            <span>{t('common.retry')}</span>
          </Button>
          <ActionLink href="/" variant="outline">
            <Icon name="home" size="xs" />
            <span>{t('common.back_home')}</span>
          </ActionLink>
        </div>
      </Surface>
    </div>
  )
}
