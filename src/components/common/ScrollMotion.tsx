import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUp } from 'lucide-react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/utilities/storage'

/**
 * Top edge continuous scroll progress bar driven smoothly via rAF + scaleX.
 */
export function ScrollProgressBar({ className }: { className?: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const barRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion) return
    const bar = barRef.current
    if (!bar) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      bar.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion])

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent print:hidden',
        className,
      )}
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#df6e24] via-[#184a8c] to-[#187a45] transition-transform duration-75 ease-out will-change-transform"
      />
    </div>
  )
}

export interface ScrollParallaxProps {
  children: ReactNode
  className?: string
  /** Pixel amplitude applied smoothly across the viewport travel (-offset to +offset). */
  offsetPx?: number
  /** Subtle scale-up as element enters center viewport (e.g., 0.04). */
  scaleBoost?: number
}

/**
 * Continuous GPU-accelerated scroll parallax wrapper reacting on every scroll frame.
 */
export function ScrollParallax({
  children,
  className,
  offsetPx = 28,
  scaleBoost = 0.035,
}: ScrollParallaxProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion) return
    const el = ref.current
    if (!el) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const viewH = window.innerHeight || 1
      const centerDelta = (rect.top + rect.height / 2 - viewH / 2) / viewH
      const clamped = Math.max(-1, Math.min(1, centerDelta))
      const y = clamped * offsetPx
      const closeness = 1 - Math.min(1, Math.abs(clamped))
      const scale = 1 + closeness * scaleBoost
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion, offsetPx, scaleBoost])

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  )
}

/**
 * Floating Scroll-to-Top button that glides in smoothly once scrolled past the hero.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 360
      setVisible((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      title="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        })
      }
      className={cn(
        'fixed right-4 bottom-20 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-white/95 text-brand-primary shadow-md backdrop-blur-md transition-[transform,opacity,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-primary hover:text-white cursor-pointer sm:right-6 sm:bottom-22 dark:bg-surface/95 dark:hover:text-slate-950 print:hidden',
        visible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-75 opacity-0',
      )}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  )
}
