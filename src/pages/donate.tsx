import { useTranslation } from 'react-i18next'
import { ActionLink, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { DONATION_LINKS, type DonationLinkItem } from '@/data/navigation'

function DonationOptionCard({ item }: { item: DonationLinkItem }) {
  const { t } = useTranslation()

  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="block group">
      <Surface variant="tactile" interactive className="p-card flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-tile border border-rule bg-surface-subtle text-accent">
            <Icon name="coffee" size="md" />
          </div>
          <div className="space-y-0.5">
            <Text variant="meta" as="div">
              {item.code}
            </Text>
            <Text as="h2" variant="card-title" className="group-hover:text-accent transition-colors">
              {t(item.labelKey)}
            </Text>
          </div>
        </div>

        <Icon
          name="arrow-up-right"
          size="md"
          className="text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </Surface>
    </a>
  )
}

export default function DonatePage() {
  const { t } = useTranslation()

  return (
    <section className="max-w-3xl space-y-section">
      <PageHeader
        kicker="SUPPORT // CONTRIBUTION"
        code="100% FREE"
        title={t('donate.title')}
        subtitle={t('donate.subtitle')}
      />

      <div className="grid grid-cols-1 gap-grid">
        {DONATION_LINKS.map((item) => (
          <DonationOptionCard key={item.key} item={item} />
        ))}
      </div>

      <Surface variant="panel" className="p-card flex flex-wrap items-center justify-between gap-4">
        <Text variant="body">{t('common.see_supporters_prompt')}</Text>
        <ActionLink href="/supporters" variant="outline">
          <Icon name="heart" size="xs" />
          <span>{t('common.see_supporters_cta')}</span>
        </ActionLink>
      </Surface>
    </section>
  )
}
