import { Text } from './text'

export interface SectionHeaderProps {
  kicker: string
  code: string
}

export function SectionHeader({ kicker, code }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Text variant="kicker">{kicker}</Text>
      <span className="flex-1 h-px bg-rule" aria-hidden="true" />
      <Text variant="meta">{code}</Text>
    </div>
  )
}
