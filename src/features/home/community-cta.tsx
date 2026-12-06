import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Badge, Icon, SectionHeader, Surface, Text } from '@/components/ui'
import { COMMUNITY_CARDS, type CommunityCardSpec } from '@/data/home'

function CommunityCard({ card }: { card: CommunityCardSpec }) {
  const { t } = useTranslation()

  return (
    <Link to={card.to} className="block group">
      <Surface variant="tactile" interactive className="h-full p-card flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-10 items-center justify-center rounded-control border border-rule bg-surface-subtle text-accent">
              <Icon name={card.icon} size="md" />
            </div>
            <Text variant="meta">IDX.{card.code}</Text>
          </div>
          <Text as="h3" variant="card-title">
            {t(card.titleKey)}
          </Text>
          <Text variant="body">{t(card.descKey)}</Text>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-rule">
          <Badge variant="ink">{t(card.buttonKey)}</Badge>
          <Icon
            name="arrow-right"
            size="sm"
            className="text-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent"
          />
        </div>
      </Surface>
    </Link>
  )
}

export function CommunityCta() {
  const { t } = useTranslation()

  return (
    <section className="space-y-6">
      <SectionHeader kicker="02 // COMMUNITY" code="OPEN ECOSYSTEM" />

      <div className="space-y-2 max-w-2xl">
        <Text as="h2" variant="page-title">
          {t('community_cta.title')}
        </Text>
        <Text variant="body">{t('community_cta.description')}</Text>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
        {COMMUNITY_CARDS.map((card) => (
          <CommunityCard key={card.to} card={card} />
        ))}
      </div>
    </section>
  )
}
