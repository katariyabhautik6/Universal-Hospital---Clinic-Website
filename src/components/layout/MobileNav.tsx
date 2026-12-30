import { useEffect, useState } from 'react'
import { ChevronDown, PhoneCall, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { appointmentCta, headerNavigation } from '@/config/navigation.config'
import { commonUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { cn } from '@/utilities/storage'
import { toTelHref } from '@/utilities/storage'
import { BrandLogo } from './BrandLogo'
import { ThemeToggle } from './ThemeToggle'

export interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>('Medical Specialities')
  const { language } = useGuidelineLanguage()

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-border-subtle bg-canvas shadow-2xl">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <BrandLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink-primary cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-5" aria-label="Mobile primary">
          <ul className="space-y-1">
            {headerNavigation.map((item) => {
              const children = item.dropdownColumns
                ? item.dropdownColumns.flatMap((col) => col.links)
                : item.subLinks ?? []
              const hasChildren = children.length > 0
              const isExpanded = expandedGroup === item.label
              const itemLabel = item.labelI18n?.[language] ?? item.label

              return (
                <li key={item.label} className="rounded-xl">
                  <div className="flex items-center gap-1">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-[46px] flex-1 items-center rounded-xl px-3.5 text-base font-medium transition-colors',
                          isActive
                            ? 'bg-brand-tint text-brand-primary'
                            : 'text-ink-secondary hover:bg-surface-muted hover:text-ink-primary',
                        )
                      }
                    >
                      {itemLabel}
                    </NavLink>

                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGroup((prev) => (prev === item.label ? null : item.label))
                        }
                        aria-label={`Toggle ${itemLabel} submenu`}
                        aria-expanded={isExpanded}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-surface-muted hover:text-brand-primary cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            isExpanded && 'rotate-180 text-brand-primary',
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && isExpanded && (
                    <ul className="mt-1 ml-3 space-y-1 border-l-2 border-brand-primary/35 pl-3 pb-2">
                      {children.map((child) => {
                        const childImg = child.imageKey ? mediaAssets[child.imageKey] : null
                        const childLabel = child.labelI18n?.[language] ?? child.label
                        return (
                          <li key={`${item.label}-${child.to}-${child.label}`}>
                            <Link
                              to={child.to}
                              onClick={onClose}
                              className="flex min-h-[38px] items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-brand-tint/70 hover:text-brand-primary dark:hover:bg-white/5 dark:hover:text-[#7eb4f5]"
                            >
                              {childImg && (
                                <img
                                  src={childImg.src}
                                  alt={childImg.alt}
                                  width={32}
                                  height={32}
                                  loading="lazy"
                                  className="h-8 w-8 shrink-0 rounded-md object-cover"
                                />
                              )}
                              <span className="min-w-0 flex-1 truncate font-medium">{childLabel}</span>
                              {child.description && (
                                <span className="ml-2 shrink-0 text-xs text-ink-muted">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-8 border-t border-border-subtle pt-6">
            <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
              Appearance
            </p>
            <ThemeToggle variant="segmented" className="w-full justify-between" />
          </div>
        </nav>

        <div className="space-y-3 border-t border-border-subtle bg-surface-muted/60 p-5">
          <ButtonLink to={appointmentCta.to} onClick={onClose} className="w-full">
            {commonUiCopy.bookAppointment[language]}
          </ButtonLink>

          <a
            href={toTelHref(hospitalConfig.emergencyPhone)}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-muted"
          >
            <PhoneCall className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span>24/7: {hospitalConfig.emergencyPhone}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
