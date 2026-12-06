import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getButtonClassName, type ButtonSize, type ButtonVariant } from './button-styles'

export interface ActionLinkProps {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function ActionLink({
  href,
  variant = 'outline',
  size = 'md',
  className = '',
  children,
}: ActionLinkProps) {
  const classes = getButtonClassName(variant, size, false, className)

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
    </a>
  )
}
