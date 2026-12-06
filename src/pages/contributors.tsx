import { useTranslation } from 'react-i18next'
import { Icon, PageHeader, SectionHeader, Surface, Text } from '@/components/ui'
import { getContributors, type Contributor } from '@/repositories/public-data'

function ContributorCard({ contributor }: { contributor: Contributor }) {
  return (
    <Surface variant="tile" className="p-tile flex items-center gap-3.5">
      <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-control border border-rule bg-surface-subtle">
        {contributor.imageUrl ? (
          <img
            src={contributor.imageUrl}
            alt={contributor.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Icon name="user" size="md" className="text-muted" />
        )}
      </div>

      <div className="min-w-0 space-y-0.5">
        <div className="font-heading text-base font-bold uppercase tracking-tight text-ink truncate">
          {contributor.name}
        </div>
        <Text variant="meta" as="div" className="truncate">
          {contributor.role}
        </Text>
      </div>
    </Surface>
  )
}

function ContributorGroup({ kicker, items }: { kicker: string; items: Contributor[] }) {
  return (
    <div className="space-y-4">
      <SectionHeader kicker={kicker} code={`${items.length} MEMBER${items.length === 1 ? '' : 'S'}`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid">
        {items.map((contributor, index) => (
          <ContributorCard key={`${contributor.name}-${index}`} contributor={contributor} />
        ))}
      </div>
    </div>
  )
}

export default function ContributorsPage() {
  const { t } = useTranslation()
  const { developers, testers } = getContributors()

  return (
    <section className="space-y-section">
      <div className="space-y-2">
        <PageHeader
          kicker="COMMUNITY // BUILDERS"
          code="CREDITS"
          title={t('contributors.title')}
          subtitle={t('contributors.description')}
        />
        <Text variant="meta" as="p">
          {t('contributors.update_note')}
        </Text>
      </div>

      <ContributorGroup kicker={t('contributors.developers')} items={developers} />
      <ContributorGroup kicker={t('contributors.testers')} items={testers} />

      <div className="space-y-4">
        <SectionHeader kicker={t('contributors.closed_testers')} code="EARLY RELEASE" />
        <Surface variant="tactile" className="p-card flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-tile border border-rule bg-surface-subtle text-accent">
            <Icon name="users" size="lg" />
          </div>
          <div className="space-y-1">
            <Text as="h3" variant="card-title">
              {t('contributors.closed_testers')}
            </Text>
            <Text variant="body">{t('contributors.closed_testers_desc')}</Text>
          </div>
        </Surface>
      </div>
    </section>
  )
}
