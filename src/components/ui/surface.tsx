import type { ComponentProps } from 'react'

export type SurfaceVariant = 'tactile' | 'tile' | 'panel'

export interface SurfaceProps extends ComponentProps<'div'> {
  variant?: SurfaceVariant
  interactive?: boolean
}

const baseClasses: Record<SurfaceVariant, string> = {
  tactile: 'rounded-card bg-surface surface-base',
  tile: 'rounded-tile bg-surface surface-base',
  panel: 'rounded-tile bg-surface border border-rule/80',
}

const interactiveClasses: Record<SurfaceVariant, string> = {
  tactile: 'transition-[border-color,background-color] duration-150 surface-interactive',
  tile: 'transition-[border-color,background-color] duration-150 surface-interactive',
  panel: 'transition-colors duration-150 hover:border-ink/40',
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
