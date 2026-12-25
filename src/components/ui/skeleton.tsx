export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-compact bg-surface-subtle animate-pulse ${className}`}
    />
  )
}
