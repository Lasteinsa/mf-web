import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Badge, PageHeader, SearchInput, SectionHeader, Surface, Text } from '@/components/ui'
import { groupUsbDacsByBrand, searchUsbDacs, type UsbDac, type UsbDacGroup } from '@/repositories/public-data'

function DacRow({ dac }: { dac: UsbDac }) {
  const { t } = useTranslation()
  const working = dac.status === 'working'

  return (
    <Surface variant="tile" className="p-tile flex items-center justify-between gap-3">
      <span className="font-sans text-sm font-semibold text-ink truncate">{dac.type}</span>
      <Badge variant="status" tone={working ? 'positive' : 'danger'}>
        {working ? t('usb_dacs.status_working') : t('usb_dacs.status_not_working')}
      </Badge>
    </Surface>
  )
}

function DacBrandSection({ group }: { group: UsbDacGroup }) {
  const count = group.items.length
  return (
    <div className="space-y-4">
      <SectionHeader kicker={group.brand} code={`${count} MODEL${count === 1 ? '' : 'S'}`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid">
        {group.items.map((dac) => (
          <DacRow key={`${dac.brand}-${dac.type}`} dac={dac} />
        ))}
      </div>
    </div>
  )
}

export default function UsbDacsPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')

  const matches = useMemo(() => searchUsbDacs(query), [query])
  const groups = useMemo(() => groupUsbDacsByBrand(matches), [matches])

  return (
    <section className="space-y-section">
      <PageHeader
        kicker="HARDWARE // COMPATIBILITY"
        code={t('usb_dacs.count_label', { count: matches.length })}
        title={t('usb_dacs.title')}
        subtitle={t('usb_dacs.description')}
      />

      <div className="max-w-xl">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={t('usb_dacs.search_placeholder')}
          ariaLabel={t('usb_dacs.search_placeholder')}
        />
      </div>

      {groups.length === 0 ? (
        <Surface variant="panel" className="p-card text-center space-y-2">
          <Text variant="meta" as="div">QUERY // 0 MATCHES</Text>
          <Text variant="body">{t('usb_dacs.no_results', { query })}</Text>
        </Surface>
      ) : (
        <div className="space-y-8">
          {groups.map((group) => <DacBrandSection key={group.brand} group={group} />)}
        </div>
      )}
    </section>
  )
}
