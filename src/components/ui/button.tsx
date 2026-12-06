import type { ComponentProps } from 'react'
import { getButtonClassName, type ButtonSize, type ButtonVariant } from './button-styles'

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  active?: boolean
}

export function Button({
  variant = 'outline',
  size = 'md',
  active = false,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClassName(variant, size, active, className)}
      {...props}
    />
  )
}
