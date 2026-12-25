import { useTranslation } from 'react-i18next'
import { Badge, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { SUPPORT_CHANNELS, type SupportChannelSpec } from '@/data/pages'

function SupportChannelCard({ channel }: { channel: SupportChannelSpec }) {
  const { t } = useTranslation()
  const lead = (
    <div className="flex items-center gap-4 min-w-0">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-tile bg-canvas surface-base text-accent">
        <Icon name={channel.icon} size="md" />
      </div>
      <Text as="h2" variant="card-title" className={channel.href ? 'group-hover:text-accent transition-colors truncate' : 'truncate'}>
        {t(channel.labelKey)}
      </Text>
    </div>
  )

  if (!channel.href) {
    return (
      <Surface variant="tile" className="p-card flex items-center justify-between gap-4">
        {lead}
        <Badge variant="subtle">{t('common.unavailable')}</Badge>
      </Surface>
    )
  }

  return (
    <a href={channel.href} target="_blank" rel="noopener noreferrer" className="block group">
      <Surface variant="tile" interactive className="p-card flex items-center justify-between gap-4">
        {lead}
        <Icon
          name="arrow-up-right"
          size="md"
          className="shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </Surface>
    </a>
  )
}

export default function SupportPage() {
  const { t } = useTranslation()

  return (
    <section className="max-w-3xl space-y-section">
      <PageHeader title={t('support.title')} subtitle={t('support.subtitle')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-grid">
        {SUPPORT_CHANNELS.map((channel) => (
          <SupportChannelCard key={channel.id} channel={channel} />
        ))}
      </div>
    </section>
  )
}
