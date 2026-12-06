import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon, Surface, Text } from '@/components/ui'
import { GUIDE_DOCS, type GuideDoc } from '@/data/guides'

function SidebarLink({ doc, active }: { doc: GuideDoc; active: boolean }) {
  const { t } = useTranslation()

  return (
    <Link
      to={`/guide/${doc.slug}`}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-control text-xs transition-colors ${
        active ? 'bg-ink text-canvas font-medium' : 'text-muted hover:text-ink hover:bg-surface-subtle'
      }`}
    >
      <span className={`font-mono ${active ? 'text-accent' : 'text-muted'}`}>{doc.code}</span>
      <span className="truncate">{t(doc.titleKey)}</span>
    </Link>
  )
}

export function GuideSidebar({ activeSlug }: { activeSlug: string }) {
  const { t } = useTranslation()

  return (
    <aside aria-label={t('guide.contents')} className="hidden lg:block w-64 shrink-0">
      <Surface variant="panel" className="sticky top-18 p-tile space-y-3">
        <div className="flex items-center justify-between px-2 pb-2 border-b border-rule">
          <Text variant="kicker">{t('guide.contents')}</Text>
          <Text variant="meta">{GUIDE_DOCS.length} DOCS</Text>
        </div>

        <nav className="space-y-1">
          {GUIDE_DOCS.map((doc) => (
            <SidebarLink key={doc.slug} doc={doc} active={doc.slug === activeSlug} />
          ))}
        </nav>

        <Link
          to="/guide"
          className="flex items-center gap-2 px-2.5 pt-3 border-t border-rule font-mono text-xs uppercase text-muted hover:text-ink transition-colors"
        >
          <Icon name="arrow-left" size="xs" />
          <span>{t('common.back_to_guide')}</span>
        </Link>
      </Surface>
    </aside>
  )
}
