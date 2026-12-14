export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-accent text-accent-ink hover:brightness-105',
  outline: 'border-rule bg-surface text-ink hover:bg-surface-subtle',
  ghost: 'border-transparent bg-transparent text-accent hover:bg-surface',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-3 py-1 text-xs',
  md: 'min-h-10 px-5 py-2 text-sm',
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

  return `inline-flex items-center justify-center gap-2 rounded-control border font-sans font-medium transition-[background-color,border-color,color,filter] cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${sizeClasses[size]} ${activeClass} ${className}`
}
