import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { mediaAssets } from '@/config/media.config'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { HeroVideoConfig } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import { STORAGE_KEYS } from '@/utilities/storage'

export interface HeroMediaProps {
  config: HeroVideoConfig
  className?: string
  showMotionToggle?: boolean
  overlay?: 'clear' | 'dramatic' | 'subtle' | 'none'
  toggleClassName?: string
}

/**
 * Video-ready cinematic hero media frame.
 * Plays a muted looping MP4/WebM when configured, gracefully falls back to the
 * high-resolution poster image on error or reduced-motion preference, and
 * provides an accessible pause/play toggle persisted in LocalStorage.
 */
export function HeroMedia({
  config,
  className,
  showMotionToggle = false,
  overlay = 'dramatic',
  toggleClassName,
}: HeroMediaProps) {
  const poster = mediaAssets[config.posterKey]
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [motionPaused, setMotionPaused] = useLocalStorage<boolean>(
    STORAGE_KEYS.heroMotionPaused,
    false,
  )
  const [videoFailed, setVideoFailed] = useState(false)

  const hasVideoSource = Boolean(config.mp4Src || config.webmSrc) && !videoFailed
  // Respect OS reduced-motion regardless of whether the manual toggle is shown.
  const isAmbientActive =
    !prefersReducedMotion && (!showMotionToggle || !motionPaused)

  useEffect(() => {
    const videoEl = videoRef.current
    if (!videoEl || !hasVideoSource) return

    if (isAmbientActive) {
      const playPromise = videoEl.play()
      if (playPromise) {
        void playPromise.catch(() => {
          // Ignore browser autoplay restrictions; poster image remains visible.
        })
      }
    } else {
      videoEl.pause()
    }
  }, [hasVideoSource, isAmbientActive])

  const objectPositionClass =
    poster.objectPosition === 'top'
      ? 'object-top'
      : poster.objectPosition === 'bottom'
        ? 'object-bottom'
        : 'object-center'

  return (
    <div className={cn('relative overflow-hidden bg-black', className)}>
      {hasVideoSource ? (
        <video
          ref={videoRef}
          className={cn('h-full w-full object-cover', objectPositionClass)}
          poster={poster.src}
          autoPlay={isAmbientActive}
          loop
          muted
          playsInline
          preload={isAmbientActive ? 'metadata' : 'none'}
          aria-label={config.ariaLabel}
          onCanPlay={() => {
            if (isAmbientActive && videoRef.current?.paused) {
              void videoRef.current.play().catch(() => {})
            }
          }}
          onEnded={() => {
            if (isAmbientActive && videoRef.current) {
              videoRef.current.currentTime = 0
              void videoRef.current.play().catch(() => {})
            }
          }}
          onError={() => setVideoFailed(true)}
        >
          {config.webmSrc && <source src={config.webmSrc} type="video/webm" />}
          {config.mp4Src && <source src={config.mp4Src} type="video/mp4" />}
        </video>
      ) : (
        <img
          src={poster.src}
          alt={poster.alt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className={cn(
            'h-full w-full object-cover will-change-transform',
            objectPositionClass,
            isAmbientActive && 'animate-[ken-burns_24s_ease-in-out_infinite_alternate]',
          )}
        />
      )}

      {overlay === 'clear' ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/52 via-[#0f172a]/16 via-48% to-transparent"
        />
      ) : overlay === 'dramatic' ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/58 via-[#0f172a]/22 via-50% to-transparent"
        />
      ) : overlay === 'subtle' ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#0f172a]/18 via-transparent to-transparent"
        />
      ) : null}

      {showMotionToggle && !prefersReducedMotion && (
        <button
          type="button"
          onClick={() => setMotionPaused((prev) => !prev)}
          aria-label={motionPaused ? 'Resume background motion' : 'Pause background motion'}
          className={cn(
            'absolute right-3.5 bottom-3.5 z-20 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/30 bg-[#07192d]/55 px-3 text-[0.72rem] font-medium text-white backdrop-blur-md transition-colors hover:bg-[#07192d]/80 sm:right-4 sm:bottom-4 cursor-pointer',
            toggleClassName,
          )}
        >
          {motionPaused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Motion Off</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}
