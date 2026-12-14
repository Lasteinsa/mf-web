import type { ReactNode } from 'react'

export type TextVariant = 'display' | 'page-title' | 'card-title' | 'kicker' | 'body' | 'meta'
export type TextElement = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'

export interface TextProps {
  variant?: TextVariant
  as?: TextElement
  className?: string
  children: ReactNode
}

const variantClasses: Record<TextVariant, string> = {
  display: 'font-heading font-semibold tracking-[var(--heading-tracking)] leading-[1.06] text-4xl sm:text-6xl text-balance',
  'page-title': 'font-heading font-semibold tracking-[var(--heading-tracking)] leading-[1.1] text-3xl sm:text-5xl text-balance',
  'card-title': 'font-heading font-semibold tracking-[-0.015em] leading-snug text-lg sm:text-xl',
  kicker: 'font-sans text-xs font-semibold text-accent',
  body: 'font-sans text-sm sm:text-base leading-relaxed text-muted',
  meta: 'font-mono text-xs text-muted',
}

const defaultTag: Record<TextVariant, TextElement> = {
  display: 'h1',
  'page-title': 'h1',
  'card-title': 'h2',
  kicker: 'span',
  body: 'p',
  meta: 'span',
}

export function Text({ variant = 'body', as, className = '', children }: TextProps) {
  const Tag = as ?? defaultTag[variant]
  return <Tag className={`${variantClasses[variant]} ${className}`}>{children}</Tag>
}
