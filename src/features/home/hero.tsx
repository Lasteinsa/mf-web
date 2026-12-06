import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ActionLink, Badge, Icon, PageHeader, Surface, Text } from '@/components/ui'
import { HERO_ACTIONS } from '@/data/home'
import { SITE_META } from '@/data/site'

function HeroActionRow() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      {HERO_ACTIONS.map((action) =>
        action.href ? (
          <ActionLink key={action.id} href={action.href} variant={action.primary ? 'primary' : 'outline'}>
            <Icon name={action.icon} size="sm" />
            <span>{t(action.labelKey)}</span>
            <Icon name="arrow-up-right" size="xs" />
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
    <Link to="/guide" className="block group">
      <Surface variant="tactile" interactive className="p-card flex items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-tile border border-rule bg-surface-subtle text-accent">
            <Icon name="book" size="md" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Text variant="kicker">DOCS // 10 CHAPTERS</Text>
              <Badge variant="status" tone="positive">
                GUIDE
              </Badge>
            </div>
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
    <section className="space-y-8">
      <div className="space-y-5">
        <PageHeader
          variant="display"
          kicker="00 // AUDIO PLAYER"
          code={SITE_META.statusLabel}
          title={
            <>
              {t('hero.title_1')} <span className="text-accent">{t('hero.title_2')}</span>
            </>
          }
          subtitle={t('hero.description')}
        />
        <HeroActionRow />
      </div>

      <GuideSpotlightCard />
    </section>
  )
}
