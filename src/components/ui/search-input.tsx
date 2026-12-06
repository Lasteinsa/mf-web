import { Icon } from './icon'

export interface SearchInputProps {
  value: string
  onChange: (next: string) => void
  placeholder: string
  ariaLabel: string
  clearLabel?: string
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  clearLabel = 'Clear search',
}: SearchInputProps) {
  return (
    <div className="relative flex items-center">
      <Icon name="search" size="sm" className="pointer-events-none absolute left-3.5 text-muted" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full min-h-11 rounded-tile border-[1.5px] border-rule bg-surface py-2.5 pl-10 pr-10 font-sans text-sm text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-control text-muted transition-colors hover:text-ink cursor-pointer"
        >
          <Icon name="close" size="sm" />
        </button>
      )}
    </div>
  )
}
