import { useTranslation } from 'react-i18next'
import { Icon, PageHeader, SectionHeader, Surface, Text } from '@/components/ui'
import { getSupporters, type Supporter } from '@/repositories/public-data'

function SupporterCard({ supporter }: { supporter: Supporter }) {
  return (
    <Surface variant="tile" className="p-tile flex items-center gap-3.5">
      <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-control border border-rule bg-surface-subtle">
        {supporter.imageUrl ? (
          <img
            src={supporter.imageUrl}
            alt={supporter.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Icon name="user" size="md" className="text-muted" />
        )}
      </div>

      <div className="min-w-0 space-y-0.5">
        <div className="font-heading text-base font-bold uppercase tracking-tight text-ink truncate">
          {supporter.name}
        </div>
        <Text variant="meta" as="div">
          {supporter.date}
        </Text>
      </div>
    </Surface>
  )
}

function SupporterSection({ kicker, items }: { kicker: string; items: Supporter[] }) {
  return (
    <div className="space-y-4">
      <SectionHeader kicker={kicker} code={`${items.length} BACKERS`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid">
        {items.map((supporter, index) => (
          <SupporterCard key={`${supporter.name}-${supporter.date}-${index}`} supporter={supporter} />
        ))}
      </div>
    </div>
  )
}

export default function SupportersPage() {
  const { t } = useTranslation()
  const { recent, allTime } = getSupporters()

  return (
    <section className="space-y-section">
      <div className="space-y-2">
        <PageHeader
          kicker="COMMUNITY // BACKERS"
          code={`${allTime.length} TOTAL`}
          title={t('supporters.title')}
          subtitle={t('supporters.description')}
        />
        <Text variant="meta" as="p">
          {t('supporters.update_note')}
        </Text>
      </div>

      <SupporterSection kicker={t('supporters.last_30_days')} items={recent} />
      <SupporterSection kicker={t('supporters.all_time')} items={allTime} />
    </section>
  )
}
