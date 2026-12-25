import type { ReactNode } from 'react'

export type BadgeVariant = 'subtle' | 'status'
export type BadgeTone = 'accent' | 'positive' | 'warning' | 'danger'

export interface BadgeProps {
  variant?: BadgeVariant
  tone?: BadgeTone
  className?: string
  children: ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  subtle: 'px-2.5 py-0.5 rounded-control font-sans bg-surface-subtle text-ink',
  status: 'inline-flex items-center gap-1.5 font-sans font-medium',
}

const statusDotClasses: Record<BadgeTone, string> = {
  accent: 'bg-accent',
  positive: 'bg-positive',
  warning: 'bg-warning',
  danger: 'bg-danger',
}

const statusTextClasses: Record<BadgeTone, string> = {
  accent: 'text-accent',
  positive: 'text-positive',
  warning: 'text-warning',
  danger: 'text-danger',
}

export function Badge({ variant = 'subtle', tone = 'accent', className = '', children }: BadgeProps) {
  const toneClass = variant === 'status' ? statusTextClasses[tone] : ''

  return (
    <span className={`text-xs font-medium shrink-0 ${variantClasses[variant]} ${toneClass} ${className}`}>
      {variant === 'status' && (
        <span className={`inline-block w-1.5 h-1.5 rounded-full ${statusDotClasses[tone]}`} aria-hidden="true" />
      )}
      {children}
    </span>
  )
}
