import type { ComponentProps } from 'react'

export type SurfaceVariant = 'tactile' | 'tile' | 'panel'

export interface SurfaceProps extends ComponentProps<'div'> {
  variant?: SurfaceVariant
  interactive?: boolean
}

const baseClasses: Record<SurfaceVariant, string> = {
  tactile: 'rounded-card bg-surface border-2 border-ink shadow-card',
  tile: 'rounded-tile bg-surface border-[1.5px] border-rule',
  panel: 'rounded-tile bg-surface border border-rule',
}

const interactiveClasses: Record<SurfaceVariant, string> = {
  tactile:
    'transition-[transform,box-shadow] duration-120 hover:-translate-0.5 hover:shadow-card-hover active:translate-0.5 active:shadow-card-active',
  tile: 'transition-[border-color,transform,box-shadow] duration-100 hover:border-ink hover:-translate-px hover:shadow-tile-hover',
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
