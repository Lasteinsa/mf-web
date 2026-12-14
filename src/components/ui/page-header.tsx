import type { ReactNode } from 'react'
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
  const label = eyebrow && meta ? `${eyebrow} · ${meta}` : (eyebrow ?? meta)

  return (
    <div className={variant === 'display' ? 'space-y-4' : 'space-y-3'}>
      {label && (
        <Text variant="meta" as="div">
          {label}
        </Text>
      )}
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
