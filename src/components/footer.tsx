import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ActionLink, Icon, SectionHeader, Surface, Text } from '@/components/ui'
import { DONATION_LINKS, FOOTER_NAV_ITEMS } from '@/data/navigation'
import { SITE_META } from '@/data/site'

function DonationBanner() {
  const { t } = useTranslation()

  return (
    <Surface variant="tactile" className="p-card space-y-5">
      <SectionHeader kicker="SUPPORT // OPEN DEVELOPMENT" code="FREE · ZERO ADS" />

      <div className="space-y-2 max-w-2xl">
        <Text variant="card-title">{t('footer.title')}</Text>
        <Text variant="body">{t('footer.description')}</Text>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-grid">
        {DONATION_LINKS.map((item, idx) => (
          <ActionLink
            key={item.key}
            href={item.url}
            variant={idx === 0 ? 'primary' : 'outline'}
            className="justify-between px-4 py-3"
          >
            <span className="flex items-center gap-2">
              <Icon name="coffee" size="sm" />
              <span>{t(item.footerLabelKey)}</span>
            </span>
            <Icon name="arrow-up-right" size="xs" />
          </ActionLink>
        ))}
      </div>
    </Surface>
  )
}

function FooterLinksBar() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-4 gap-grid">
        {FOOTER_NAV_ITEMS.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-ink transition-colors"
          >
            <Icon name={item.icon} size="xs" />
            <span>{t(item.labelKey)}</span>
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-rule">
        <Text variant="meta">{t('footer.copyright')}</Text>
        <a
          href={SITE_META.parentSiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted hover:text-ink transition-colors"
        >
          <span>{SITE_META.parentBrand}</span>
          <Icon name="arrow-up-right" size="xs" />
        </a>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-rule mt-16">
      <div className="max-w-5xl mx-auto px-page-x py-12 space-y-10">
        <DonationBanner />
        <FooterLinksBar />
      </div>
    </footer>
  )
}
