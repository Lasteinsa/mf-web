import type { ReactNode } from 'react'

export type BadgeVariant = 'subtle' | 'outline' | 'accent' | 'ink' | 'status'
export type BadgeTone = 'accent' | 'positive' | 'warning' | 'danger'

export interface BadgeProps {
  variant?: BadgeVariant
  tone?: BadgeTone
  className?: string
  children: ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  subtle: 'px-2 py-0.5 rounded-control font-mono uppercase tracking-wider bg-surface-subtle text-ink',
  outline: 'px-2 py-0.5 rounded-control border border-ink font-mono uppercase text-ink',
  accent: 'px-2 py-0.5 rounded-control border border-accent bg-accent font-mono uppercase text-accent-ink',
  ink: 'px-3 py-1 rounded-control font-heading font-bold uppercase tracking-[0.12em] bg-ink text-canvas transition-colors group-hover:bg-accent group-hover:text-accent-ink',
  status: 'inline-flex items-center gap-1.5 font-heading font-bold uppercase tracking-[0.12em]',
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
