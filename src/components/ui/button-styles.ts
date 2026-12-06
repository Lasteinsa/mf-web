export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-ink bg-ink text-canvas hover:border-accent hover:bg-accent hover:text-accent-ink',
  outline: 'border-rule bg-surface text-ink hover:border-ink',
  ghost: 'border-transparent bg-transparent text-muted hover:text-ink hover:bg-surface-subtle',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-7 px-3 py-1 text-xs',
  md: 'min-h-10 px-4 py-2 text-xs tracking-[0.12em]',
}

export function getButtonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  active: boolean,
  className: string,
): string {
  const activeClass = active
    ? 'border-ink bg-ink text-canvas hover:bg-ink hover:text-canvas'
    : variantClasses[variant]

  return `inline-flex items-center justify-center gap-2 rounded-control border font-mono uppercase transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${sizeClasses[size]} ${activeClass} ${className}`
}
