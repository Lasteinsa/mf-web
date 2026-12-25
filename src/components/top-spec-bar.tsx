import { useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { DesignSwitcher } from '@/components/design-switcher'
import { BrandMark, Button, Icon } from '@/components/ui'
import { DRAWER_TRANSITION, SHELL_ENTER_TRANSITION } from '@/constants/motion'
import { PRIMARY_NAV_ITEMS, type NavLinkItem } from '@/data/navigation'
import { SITE_META } from '@/data/site'
import { useMenuDismiss } from '@/hooks/use-menu-dismiss'
import { setAppLanguage } from '@/i18n/i18n'

function isItemActive(item: NavLinkItem, pathname: string): boolean {
  if (item.matchPrefix) {
    return pathname === item.matchPrefix || pathname.startsWith(`${item.matchPrefix}/`)
  }
  return pathname === item.to
}

function DesktopNav({ pathname }: { pathname: string }) {
  const { t } = useTranslation()

  return (
    <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
      {PRIMARY_NAV_ITEMS.map((item) => {
        const active = isItemActive(item, pathname)
        return (
          <Link
            key={item.id}
            to={item.to}
            aria-current={active ? 'page' : undefined}
            className={`px-3 py-1.5 rounded-control font-sans text-xs font-medium transition-colors ${
              active ? 'nav-active-pill nav-active-text' : 'text-muted hover:text-ink hover:bg-surface'
            }`}
          >
            {t(item.labelKey)}
          </Link>
        )
      })}
    </nav>
  )
}

function MobileDrawerLink({ item, active, onClose }: { item: NavLinkItem; active: boolean; onClose: () => void }) {
  const { t } = useTranslation()

  return (
    <Link
      to={item.to}
      onClick={onClose}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center justify-between min-h-11 px-3 rounded-control font-sans text-sm font-medium transition-colors ${
        active ? 'nav-active-pill nav-active-text' : 'text-ink hover:bg-surface-subtle'
      }`}
    >
      <span className="flex items-center gap-2.5">
        <Icon name={item.icon} size="sm" className={active ? 'nav-active-text' : 'text-muted'} />
        <span>{t(item.labelKey)}</span>
      </span>
      <Icon name="chevron-right" size="xs" className={active ? 'nav-active-text' : 'text-muted'} />
    </Link>
  )
}

function MobileDrawer({ open, pathname, onClose }: { open: boolean; pathname: string; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <m.nav
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={DRAWER_TRANSITION}
          className="md:hidden border-b border-rule chrome-bar px-page-x py-4 space-y-1.5"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <MobileDrawerLink key={item.id} item={item} active={isItemActive(item, pathname)} onClose={onClose} />
          ))}
        </m.nav>
      )}
    </AnimatePresence>
  )
}

function TopBarActions({ menuOpen, onToggleMenu }: { menuOpen: boolean; onToggleMenu: () => void }) {
  const { t, i18n } = useTranslation()
  const currentLang = i18n.language === 'id' ? 'id' : 'en'

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <DesignSwitcher />
      <Button
        size="sm"
        variant="outline"
        onClick={() => setAppLanguage(currentLang === 'en' ? 'id' : 'en')}
        aria-label={t('common.switch_language')}
      >
        <Icon name="globe" size="xs" />
        <span>{currentLang.toUpperCase()}</span>
      </Button>
      <Button
        size="sm"
        variant="outline"
        active={menuOpen}
        className="md:hidden"
        aria-expanded={menuOpen}
        aria-label={t('common.toggle_menu')}
        onClick={onToggleMenu}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} size="sm" />
      </Button>
    </div>
  )
}

export function TopSpecBar() {
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuOpen = openPath === pathname
  const closeMenu = () => setOpenPath(null)

  useMenuDismiss(menuOpen, headerRef, closeMenu)

  return (
    <m.header
      ref={headerRef}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SHELL_ENTER_TRANSITION}
      className="sticky top-0 z-40 border-b border-rule/80 chrome-bar"
    >
      <div className="h-14 max-w-5xl mx-auto px-page-x flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2 text-ink hover:text-accent transition-colors"
        >
          <BrandMark className="size-5 text-accent" />
          <span className="font-heading font-semibold tracking-[-0.015em] text-sm">
            {SITE_META.brand}
          </span>
        </Link>

        <DesktopNav pathname={pathname} />
        <TopBarActions
          menuOpen={menuOpen}
          onToggleMenu={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        />
      </div>

      <MobileDrawer open={menuOpen} pathname={pathname} onClose={closeMenu} />
    </m.header>
  )
}
