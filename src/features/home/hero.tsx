import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ParallaxLayer, ParallaxProvider } from '@/components/parallax-layer'
import { ActionLink, Badge, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { PARALLAX_DEPTHS } from '@/constants/motion'
import { HERO_ACTIONS } from '@/data/home'

function HeroActionRow() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      {HERO_ACTIONS.map((action) =>
        action.href ? (
          <ActionLink
            key={action.id}
            href={action.href}
            variant={action.primary ? 'primary' : 'outline'}
            reloadDocument={action.reloadDocument}
          >
            <Icon name={action.icon} size="sm" />
            <span>{t(action.labelKey)}</span>
            {action.external !== false && <Icon name="arrow-up-right" size="xs" />}
          </ActionLink>
        ) : (
          <Badge key={action.id} variant="subtle">
            {t(action.labelKey)} · {t('common.unavailable')}
          </Badge>
        ),
      )}

      <ActionLink href="/usb-dacs" variant="outline">
        <Icon name="headphones" size="sm" />
        <span>{t('navbar.usb_dacs')}</span>
      </ActionLink>
    </div>
  )
}

function GuideSpotlightCard() {
  const { t } = useTranslation()

  return (
    <Link to="/guide" className="block group max-w-xl">
      <Surface variant="tactile" interactive className="p-card flex items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-tile bg-canvas surface-base text-accent">
            <Icon name="book" size="md" />
          </div>
          <div className="space-y-1">
            <Text as="h2" variant="card-title">
              {t('hero.guide_prompt')}
            </Text>
            <Text variant="body">{t('hero.guide_link')}</Text>
          </div>
        </div>

        <Icon
          name="arrow-right"
          size="md"
          className="text-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent"
        />
      </Surface>
    </Link>
  )
}

export function Hero() {
  const { t } = useTranslation()

  return (
    <section className="sm:min-h-[calc(100svh-8rem)] flex flex-col justify-center py-6 sm:py-12 space-y-10">
      <div className="space-y-6">
        <PageHeader
          variant="display"
          title={
            <>
              {t('hero.title_1')} <span className="text-accent">{t('hero.title_2')}</span>
            </>
          }
          subtitle={t('hero.description')}
        />
        <HeroActionRow />
      </div>

      <ParallaxProvider>
        <ParallaxLayer depth={PARALLAX_DEPTHS.card} className="max-w-xl">
          <GuideSpotlightCard />
        </ParallaxLayer>
      </ParallaxProvider>
    </section>
  )
}
