import { useState } from 'react'
import { Icon } from './icon'

export interface AvatarProps {
  src?: string
  alt: string
  className?: string
}

export function Avatar({ src, alt, className = 'size-12' }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showImage = Boolean(src) && failedSrc !== src

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-rule bg-surface-subtle ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() => setFailedSrc(src ?? null)}
        />
      ) : (
        <Icon name="user" size="md" className="text-muted" />
      )}
    </div>
  )
}
