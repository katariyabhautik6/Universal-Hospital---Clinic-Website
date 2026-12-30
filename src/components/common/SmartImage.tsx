import { useState } from 'react'
import { Building2 } from 'lucide-react'
import type { ImageAsset } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'

export interface SmartImageProps {
  asset: ImageAsset
  className?: string
  imageClassName?: string
  priority?: boolean
  fallbackLabel?: string
}

const aspectClasses: Record<ImageAsset['aspectRatio'], string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
}

const aspectDimensions: Record<ImageAsset['aspectRatio'], { width: number; height: number }> = {
  '16/9': { width: 1280, height: 720 },
  '4/3': { width: 1200, height: 900 },
  '4/5': { width: 800, height: 1000 },
  '1/1': { width: 800, height: 800 },
}

const positionClasses: Record<NonNullable<ImageAsset['objectPosition']>, string> = {
  center: 'object-center',
  top: 'object-top',
  upper: 'object-[50%_24%]',
  bottom: 'object-bottom',
  left: 'object-left',
}

/**
 * Resilient image container with loading shimmer, fallback URL retry,
 * and a styled architectural placeholder if all image sources fail.
 */
export function SmartImage({
  asset,
  className,
  imageClassName,
  priority = false,
  fallbackLabel,
}: SmartImageProps) {
  const [source, setSource] = useState<string>(asset.src)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)

  const handleError = () => {
    if (asset.fallbackSrc && source !== asset.fallbackSrc) {
      setSource(asset.fallbackSrc)
      return
    }
    setHasFailed(true)
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-surface-muted',
        aspectClasses[asset.aspectRatio],
        className,
      )}
    >
      {!hasLoaded && !hasFailed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-brand-tint via-surface-muted to-accent-tint"
        />
      )}

      {hasFailed ? (
        <div
          role="img"
          aria-label={asset.alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-tint to-accent-tint p-6 text-center text-ink-muted"
        >
          <Building2 className="h-7 w-7 text-brand-primary/50" aria-hidden="true" />
          <span className="max-w-[20ch] text-xs font-medium">
            {fallbackLabel ?? 'Clinical media unavailable'}
          </span>
        </div>
      ) : (
        <img
          src={source}
          alt={asset.alt}
          width={aspectDimensions[asset.aspectRatio].width}
          height={aspectDimensions[asset.aspectRatio].height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setHasLoaded(true)}
          onError={handleError}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-500',
            positionClasses[asset.objectPosition ?? 'center'],
            hasLoaded ? 'opacity-100' : 'opacity-0',
            imageClassName,
          )}
        />
      )}
    </div>
  )
}
