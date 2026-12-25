import { useRef, useState } from 'react'
import { Button, Icon } from '@/components/ui'
import { useDesignSystem } from '@/hooks/use-design-system'
import { useMenuDismiss } from '@/hooks/use-menu-dismiss'
import { DESIGN_SYSTEMS, type DesignSystemId } from '@/lib/design-system'

function DesignMenu({
  activeId,
  onSelect,
}: {
  activeId: DesignSystemId
  onSelect: (id: DesignSystemId) => void
}) {
  return (
    <div
      role="menu"
      aria-label="Design system options"
      className="absolute right-0 mt-2 w-40 rounded-tile menu-popover p-1 z-50"
    >
      {DESIGN_SYSTEMS.map((option) => {
        const selected = option.id === activeId
        return (
          <button
            key={option.id}
            type="button"
            role="menuitemradio"
            aria-checked={selected}
            onClick={() => onSelect(option.id)}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-control text-xs font-sans font-medium transition-colors cursor-pointer ${
              selected ? 'nav-active-pill nav-active-text' : 'text-ink hover:bg-surface'
            }`}
          >
            <span>{option.label}</span>
            {selected && <Icon name="check" size="xs" className="nav-active-text" />}
          </button>
        )
      })}
    </div>
  )
}

export function DesignSwitcher() {
  const { design, setDesign } = useDesignSystem()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const activeOption = DESIGN_SYSTEMS.find((item) => item.id === design) ?? DESIGN_SYSTEMS[0]

  useMenuDismiss(open, containerRef, () => setOpen(false))

  const handleSelect = (next: DesignSystemId) => {
    setDesign(next)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <Button
        size="sm"
        variant="outline"
        active={open}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Design system: ${activeOption.label}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Icon name="palette" size="xs" />
        <span className="hidden sm:inline">{activeOption.shortLabel}</span>
      </Button>
      {open && <DesignMenu activeId={design} onSelect={handleSelect} />}
    </div>
  )
}
