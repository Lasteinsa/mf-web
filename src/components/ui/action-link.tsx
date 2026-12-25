import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getButtonClassName, type ButtonSize, type ButtonVariant } from './button-styles'

export interface ActionLinkProps {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  reloadDocument?: boolean
  children: ReactNode
}

export function ActionLink({
  href,
  variant = 'outline',
  size = 'md',
  className = '',
  reloadDocument = false,
  children,
}: ActionLinkProps) {
  const classes = getButtonClassName(variant, size, false, className)

  if (href.startsWith('/')) {
    if (reloadDocument) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      )
    }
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
