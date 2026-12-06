import { Text } from './text'

export interface SectionHeaderProps {
  title: string
  meta?: string
}

export function SectionHeader({ title, meta }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Text variant="kicker">{title}</Text>
      <span className="flex-1 h-px bg-rule" aria-hidden="true" />
      {meta && <Text variant="meta">{meta}</Text>}
    </div>
  )
}
