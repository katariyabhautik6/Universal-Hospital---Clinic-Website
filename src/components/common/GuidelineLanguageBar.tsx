import { useEffect, useRef, useState } from 'react'
import { Languages, X } from 'lucide-react'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { GuidelineLanguage, LocalizedText } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'

const languageTabs: { id: GuidelineLanguage; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'mr', label: 'मराठी' },
  { id: 'hi', label: 'हिंदी' },
]

const promptLabel: LocalizedText = {
  en: 'Select Language',
  mr: 'भाषा निवडा',
  hi: 'भाषा चुनें',
}

/**
 * Compact WhatsApp-style floating language switcher fixed at the bottom-right corner
 * so visitors can switch English / मराठी / हिंदी on any page without cluttering page layouts.
 */
export function FloatingLanguageWidget() {
  const { language, setLanguage } = useGuidelineLanguage()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const currentTab = languageTabs.find((tab) => tab.id === language) ?? languageTabs[0]

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative flex flex-col items-end">
      {/* Floating compact pill menu */}
      <div
        role="region"
        aria-label={promptLabel[language]}
        className={cn(
          'absolute right-0 bottom-14 origin-bottom-right rounded-2xl border border-border-subtle bg-surface p-2 shadow-[0_22px_50px_-12px_rgba(15,23,42,0.28)] backdrop-blur-md transition-[opacity,transform,visibility] duration-200',
          open
            ? 'visible translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none invisible translate-y-2 scale-95 opacity-0',
        )}
      >
        <div
          role="group"
          aria-label="Website display language"
          className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-surface-muted p-1"
        >
          {languageTabs.map((tab) => {
            const active = language === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setLanguage(tab.id)
                  setOpen(false)
                }}
                aria-pressed={active}
                className={cn(
                  'min-h-[34px] rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] cursor-pointer sm:text-[0.8125rem]',
                  active
                    ? 'bg-brand-primary text-white shadow-xs dark:text-[#0b2c26]'
                    : 'text-ink-secondary hover:bg-surface hover:text-ink-primary',
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Small WhatsApp-style floating language switcher button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`${promptLabel[language]} (${currentTab.label})`}
        title={promptLabel[language]}
        className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-brand-primary px-3.5 text-white shadow-[0_12px_28px_-6px_rgba(24,74,140,0.45)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(24,74,140,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary dark:text-[#0b2c26] cursor-pointer"
      >
        {open ? (
          <X className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Languages className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
        )}
        <span className="text-xs font-semibold tracking-wide">{currentTab.label}</span>
      </button>
    </div>
  )
}
