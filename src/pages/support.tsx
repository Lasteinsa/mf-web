import { useTranslation } from 'react-i18next'
import { ActionLink, Badge, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { SUPPORT_CHANNELS, type SupportChannelSpec } from '@/data/pages'

function SupportChannelCard({ channel }: { channel: SupportChannelSpec }) {
  const { t } = useTranslation()

  return (
    <Surface variant="tile" className="p-card flex flex-col justify-between gap-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-control border border-rule bg-surface-subtle text-accent">
            <Icon name={channel.icon} size="md" />
          </div>
          <Text variant="meta">{channel.code}</Text>
        </div>
        <Text as="h2" variant="card-title">
          {t(channel.labelKey)}
        </Text>
      </div>

      {channel.href ? (
        <ActionLink href={channel.href} variant="primary" className="w-full justify-between">
          <span>{t(channel.labelKey)}</span>
          <Icon name="arrow-up-right" size="xs" />
        </ActionLink>
      ) : (
        <div className="pt-2">
          <Badge variant="subtle">{t('common.unavailable')}</Badge>
        </div>
      )}
    </Surface>
  )
}

export default function SupportPage() {
  const { t } = useTranslation()

  return (
    <section className="max-w-3xl space-y-section">
      <PageHeader
        kicker="SUPPORT // CHANNELS"
        code="HELP DESK"
        title={t('support.title')}
        subtitle={t('support.subtitle')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-grid">
        {SUPPORT_CHANNELS.map((channel) => (
          <SupportChannelCard key={channel.id} channel={channel} />
        ))}
      </div>
    </section>
  )
}
