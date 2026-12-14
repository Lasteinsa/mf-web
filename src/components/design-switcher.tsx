import { useEffect, useRef, useState, type RefObject } from 'react'
import { Button, Icon } from '@/components/ui'
import { useDesignSystem } from '@/hooks/use-design-system'
import { DESIGN_SYSTEMS, type DesignSystemId } from '@/lib/design-system'

function useMenuDismiss(open: boolean, ref: RefObject<HTMLDivElement | null>, onClose: () => void): void {
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onClose()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, ref, onClose])
}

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
      className="absolute right-0 mt-2 w-40 rounded-tile border border-rule bg-canvas p-1 shadow-lg z-50"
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
              selected ? 'bg-surface text-accent' : 'text-ink hover:bg-surface'
            }`}
          >
            <span>{option.label}</span>
            {selected && <Icon name="check" size="xs" className="text-accent" />}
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
