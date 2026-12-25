import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon, Surface, Text } from '@/components/ui'
import { COMMUNITY_CARDS, type CommunityCardSpec } from '@/data/home'

function CommunityCard({ card }: { card: CommunityCardSpec }) {
  const { t } = useTranslation()

  return (
    <Link to={card.to} className="block group">
      <Surface variant="tactile" interactive className="h-full p-card flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <div className="flex size-10 items-center justify-center rounded-tile bg-canvas surface-base text-accent">
            <Icon name={card.icon} size="md" />
          </div>
          <Text as="h3" variant="card-title">
            {t(card.titleKey)}
          </Text>
          <Text variant="body">{t(card.descKey)}</Text>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-rule/60">
          <span className="font-sans text-sm font-medium text-ink group-hover:text-accent transition-colors">
            {t(card.buttonKey)}
          </span>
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
    <section className="py-6 sm:py-12 space-y-10">
      <div className="space-y-3">
        <Text as="h2" variant="page-title">
          {t('community_cta.title')}
        </Text>

        <Text variant="body" className="max-w-2xl">
          {t('community_cta.description')}
        </Text>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
        {COMMUNITY_CARDS.map((card) => (
          <CommunityCard key={card.to} card={card} />
        ))}
      </div>
    </section>
  )
}
