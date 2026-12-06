import { ICON_CLASSES, type IconName } from '@/constants/icons'

export type IconSize = 'xs' | 'sm' | 'md' | 'lg'

export interface IconProps {
  name: IconName
  size?: IconSize
  className?: string
  label?: string
}

const sizeClasses: Record<IconSize, string> = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
}

export function Icon({ name, size = 'sm', className = '', label }: IconProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 align-middle ${ICON_CLASSES[name]} ${sizeClasses[size]} ${className}`}
    />
  )
}
