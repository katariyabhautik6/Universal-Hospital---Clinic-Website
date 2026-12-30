import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/utilities/storage'

export type RevealDirection = 'up' | 'left' | 'right' | 'scale'

export interface RevealProps {
  children: ReactNode
  className?: string
  delayMs?: number
  direction?: RevealDirection
  /** Re-arms cleanly when scrolled back below viewport fold (default true). */
  replayOnReenter?: boolean
}

const hiddenTransforms: Record<RevealDirection, string> = {
  up: 'translate-y-12 scale-[0.96] opacity-0',
  left: '-translate-x-12 scale-[0.97] opacity-0',
  right: 'translate-x-12 scale-[0.97] opacity-0',
  scale: 'scale-[0.9] opacity-0',
}

/**
 * Scroll-choreography reveal wrapper with pronounced GPU-accelerated motion.
 * Honors `prefers-reduced-motion` and stays crisp once above the fold.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  direction = 'up',
  replayOnReenter = true,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (!replayOnReenter) {
              observer.disconnect()
            }
          } else if (replayOnReenter && entry.boundingClientRect.top > window.innerHeight * 0.96) {
            // Re-arm only if the user scrolled back up above this element
            setIsVisible(false)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -56px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [prefersReducedMotion, replayOnReenter])

  return (
    <div
      ref={ref}
      style={
        delayMs > 0 && !prefersReducedMotion && isVisible
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={cn(
        'transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform',
        isVisible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenTransforms[direction],
        className,
      )}
    >
      {children}
    </div>
  )
}
