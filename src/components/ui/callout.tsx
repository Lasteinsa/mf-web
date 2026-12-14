import type { ReactNode } from 'react'
import { Icon } from './icon'
import { Text } from './text'

export type CalloutTone = 'info' | 'warning'

export interface CalloutProps {
  tone?: CalloutTone
  title: string
  children: ReactNode
  className?: string
}

const toneClasses: Record<CalloutTone, { box: string; accent: string; icon: 'info' | 'warning' }> = {
  info: {
    box: 'border-rule bg-surface',
    accent: 'text-ink',
    icon: 'info',
  },
  warning: {
    box: 'border-warning/35 bg-surface',
    accent: 'text-warning',
    icon: 'warning',
  },
}

export function Callout({ tone = 'info', title, children, className = '' }: CalloutProps) {
  const style = toneClasses[tone]

  return (
    <div className={`rounded-tile border p-tile space-y-2 ${style.box} ${className}`}>
      <div className={`flex items-center gap-2 ${style.accent}`}>
        <Icon name={style.icon} size="sm" />
        <Text as="h4" variant="kicker" className={style.accent}>
          {title}
        </Text>
      </div>
      <div className="text-sm leading-relaxed text-ink space-y-2">{children}</div>
    </div>
  )
}
