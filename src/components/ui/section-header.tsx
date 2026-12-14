import { Text } from './text'

export interface SectionHeaderProps {
  title: string
  meta?: string
}

export function SectionHeader({ title, meta }: SectionHeaderProps) {
  return (
    <div className="flex items-baseline justify-between gap-3 pb-2.5 border-b border-rule">
      <h2 className="font-heading text-lg sm:text-xl font-semibold tracking-[-0.015em] text-ink">
        {title}
      </h2>
      {meta && <Text variant="meta">{meta}</Text>}
    </div>
  )
}
