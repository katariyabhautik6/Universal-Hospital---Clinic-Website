import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import type { TestimonialItem } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'

export interface TestimonialSliderProps {
  items: TestimonialItem[]
}

/**
 * Full-width editorial testimonial showcase where the active card transforms into
 * an Obsidian Pine flagship quote card while remaining cards stay warm porcelain.
 */
export function TestimonialSlider({ items }: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = items.length

  if (total === 0) return null

  const goPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
          {items.map((item, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Highlight sample testimonial ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'h-2.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer',
                  isActive
                    ? 'w-8 bg-gradient-to-r from-[#df6e24] via-[#184a8c] to-[#187a45]'
                    : 'w-2.5 bg-border-strong hover:bg-[#187a45]/50',
                )}
              />
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous testimonial"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-surface text-ink-primary transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#187a45]/60 hover:text-[#115e34] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-surface text-ink-primary transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#187a45]/60 hover:text-[#115e34] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div aria-live="polite" className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <Card
              key={item.id}
              interactive
              className={cn(
                'group flex flex-col justify-between',
                isActive
                  ? 'border-[#86d3a7] bg-gradient-to-br from-[#e7f7ed] via-[#dcf3e5] to-[#d0eedb] text-[#113f26] shadow-[var(--shadow-card-hover)] dark:border-border-strong dark:from-[#121212] dark:via-[#0d0d0d] dark:to-[#080808] dark:text-white'
                  : 'bg-surface hover:bg-surface',
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300',
                      isActive
                        ? 'border border-[#86d3a7] bg-white/85 text-[#115e34] dark:border-[#4db87b]/40 dark:bg-white/10 dark:text-[#86d3a7]'
                        : 'bg-brand-tint text-brand-primary group-hover:bg-gradient-to-br group-hover:from-[#df6e24] group-hover:to-[#187a45] group-hover:text-white',
                    )}
                  >
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[#115e34] text-white dark:bg-[#86d3a7] dark:text-[#0b1b33]'
                        : 'border border-border-subtle bg-surface-muted text-ink-secondary hover:border-[#115e34]/40 hover:text-[#115e34] dark:hover:text-[#86d3a7]',
                    )}
                  >
                    {isActive ? 'Selected' : 'Highlight'}
                  </button>
                </div>

                <blockquote
                  className={cn(
                    'mt-4 text-sm leading-relaxed sm:text-[0.95rem]',
                    isActive ? 'text-[#144329] dark:text-[#edf6f0]' : 'text-ink-primary',
                  )}
                >
                  “{item.quote}”
                </blockquote>
              </div>

              <div
                className={cn(
                  'mt-5 border-t pt-4',
                  isActive
                    ? 'border-[#86d3a7]/60 dark:border-white/15'
                    : 'border-border-subtle',
                )}
              >
                <p
                  className={cn(
                    'text-sm font-semibold',
                    isActive ? 'text-[#113f26] dark:text-white' : 'text-ink-primary',
                  )}
                >
                  {item.author}
                </p>
                <p
                  className={cn(
                    'mt-0.5 text-xs',
                    isActive ? 'text-[#115e34] dark:text-[#86d3a7]' : 'text-ink-muted',
                  )}
                >
                  {item.context}
                </p>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
