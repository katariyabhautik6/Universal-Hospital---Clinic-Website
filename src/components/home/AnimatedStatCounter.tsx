import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

export interface AnimatedStatCounterProps {
  /** Target string such as "45+", "25,000+", or "14+" */
  value: string
  durationMs?: number
}

function parseStatValue(raw: string): {
  target: number
  suffix: string
  useGrouping: boolean
} {
  const match = raw.trim().match(/^([\d,]+)(.*)$/)
  if (!match) {
    return { target: 0, suffix: raw, useGrouping: false }
  }
  const numericPart = match[1]
  const suffix = match[2] ?? ''
  const target = Number(numericPart.replace(/,/g, ''))
  return {
    target: Number.isFinite(target) ? target : 0,
    suffix,
    useGrouping: numericPart.includes(','),
  }
}

/**
 * Animates a numeric highlight from 0 up to its target once it scrolls into view.
 */
export function AnimatedStatCounter({
  value,
  durationMs = 2800,
}: AnimatedStatCounterProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { target, suffix, useGrouping } = parseStatValue(value)
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const [displayNumber, setDisplayNumber] = useState<number>(() =>
    prefersReducedMotion ? target : 0,
  )
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion || target <= 0) {
      setDisplayNumber(target)
      return
    }

    const element = containerRef.current
    if (!element) return

    let rafId = 0

    const startAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true
      const startTime = performance.now()

      const tick = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(1, elapsed / durationMs)
        // Gentle ease-out quadratic curve for a calm, readable count-up
        const eased = 1 - Math.pow(1 - progress, 2)
        setDisplayNumber(Math.round(eased * target))

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick)
        } else {
          setDisplayNumber(target)
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [target, durationMs, prefersReducedMotion])

  const formatted = useGrouping
    ? displayNumber.toLocaleString('en-US')
    : String(displayNumber)

  return (
    <span ref={containerRef}>
      {formatted}
      {suffix}
    </span>
  )
}
