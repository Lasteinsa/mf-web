import type { ComponentProps } from 'react'

export type SurfaceVariant = 'tactile' | 'tile' | 'panel'

export interface SurfaceProps extends ComponentProps<'div'> {
  variant?: SurfaceVariant
  interactive?: boolean
}

const baseClasses: Record<SurfaceVariant, string> = {
  tactile: 'rounded-card bg-surface border-2 border-ink',
  tile: 'rounded-tile bg-surface border border-rule',
  panel: 'rounded-tile bg-surface border border-rule',
}

const interactiveClasses: Record<SurfaceVariant, string> = {
  tactile:
    'transition-[border-color,transform] duration-120 hover:border-accent hover:-translate-0.5 active:translate-0',
  tile: 'transition-colors duration-100 hover:border-ink',
  panel: 'transition-colors duration-100 hover:border-ink',
}

export function Surface({
  variant = 'panel',
  interactive = false,
  className = '',
  ...props
}: SurfaceProps) {
  return (
    <div
      className={`${baseClasses[variant]} ${interactive ? interactiveClasses[variant] : ''} ${className}`}
      {...props}
    />
  )
}
