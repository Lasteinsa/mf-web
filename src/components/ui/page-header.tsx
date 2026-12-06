import type { ReactNode } from 'react'
import { SectionHeader } from './section-header'
import { Text } from './text'

export interface PageHeaderProps {
  kicker: string
  code: string
  title: ReactNode
  subtitle?: ReactNode
  variant?: 'display' | 'page-title'
}

export function PageHeader({
  kicker,
  code,
  title,
  subtitle,
  variant = 'page-title',
}: PageHeaderProps) {
  return (
    <div className={variant === 'display' ? 'space-y-4' : 'space-y-3'}>
      <SectionHeader kicker={kicker} code={code} />
      <Text as="h1" variant={variant}>
        {title}
      </Text>
      {subtitle && (
        <Text as="p" variant="body" className={variant === 'display' ? 'sm:text-lg max-w-2xl' : 'max-w-2xl'}>
          {subtitle}
        </Text>
      )}
    </div>
  )
}
