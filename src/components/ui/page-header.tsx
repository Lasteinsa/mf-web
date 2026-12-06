import type { ReactNode } from 'react'
import { SectionHeader } from './section-header'
import { Text } from './text'

export interface PageHeaderProps {
  eyebrow?: string
  meta?: string
  title: ReactNode
  subtitle?: ReactNode
  variant?: 'display' | 'page-title'
}

export function PageHeader({
  eyebrow,
  meta,
  title,
  subtitle,
  variant = 'page-title',
}: PageHeaderProps) {
  return (
    <div className={variant === 'display' ? 'space-y-4' : 'space-y-3'}>
      {eyebrow && <SectionHeader title={eyebrow} meta={meta} />}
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
