import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Home, Menu, Search } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { mediaAssets } from '@/config/media.config'
import { appointmentCta, headerNavigation } from '@/config/navigation.config'
import { commonUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { cn } from '@/utilities/storage'
import { BrandLogo } from './BrandLogo'
import { MobileNav } from './MobileNav'
import { ThemeToggle } from './ThemeToggle'

const QuickSearchModal = lazy(() =>
  import('./QuickSearchModal').then((mod) => ({ default: mod.QuickSearchModal })),
)

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const closeTimeoutRef = useRef<number | null>(null)
  const location = useLocation()
  const { language } = useGuidelineLanguage()

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const handleOpenMenu = (label: string) => {
    clearCloseTimer()
    setOpenMenu(label)
  }

  const handleScheduleClose = () => {
    clearCloseTimer()
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null)
    }, 110)
  }

  useEffect(() => {
    setOpenMenu(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
      } else if (event.key === 'Escape') {
        setOpenMenu(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      clearCloseTimer()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 print:hidden',
          scrolled
            ? 'border-border-strong/70 bg-white/98 shadow-[0_12px_32px_-12px_rgba(16,44,82,0.22)] dark:bg-canvas/98'
            : 'border-border-subtle/90 bg-white/95 shadow-[0_4px_24px_-14px_rgba(24,74,140,0.14)] dark:bg-canvas/95',
        )}
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#f59245] via-[#eef3fa] to-[#269959]"
        />
        <Container
          className={cn(
            'flex items-center justify-between gap-2 transition-[height] duration-300 xl:gap-4',
            scrolled ? 'h-[62px]' : 'h-[72px]',
          )}
        >
          <BrandLogo className="shrink-0" />

          <nav
            className="relative hidden h-full items-center justify-center lg:flex lg:flex-1"
            aria-label="Primary navigation"
          >
            <ul className="flex h-full items-center gap-0.5 xl:gap-1">
              {headerNavigation.map((item, idx) => {
                const hasMegaMenu = Boolean(item.dropdownColumns?.length)
                const hasSubLinks = Boolean(item.subLinks?.length)
                const hasDropdown = hasMegaMenu || hasSubLinks
                const isOpen = openMenu === item.label
                const isRightAligned = idx >= headerNavigation.length - 2
                const triggerLabel = item.labelI18n?.[language] ?? item.label

                return (
                  <li
                    key={item.label}
                    className={cn('flex h-full items-center', !hasMegaMenu && 'relative')}
                    onMouseEnter={() => {
                      if (hasDropdown) {
                        handleOpenMenu(item.label)
                      } else {
                        handleScheduleClose()
                      }
                    }}
                    onMouseLeave={() => {
                      if (hasDropdown) handleScheduleClose()
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      aria-label={item.isHomeIcon ? triggerLabel : undefined}
                      title={item.isHomeIcon ? triggerLabel : undefined}
                      aria-haspopup={hasDropdown ? 'true' : undefined}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      onFocus={() => {
                        if (hasDropdown) handleOpenMenu(item.label)
                      }}
                      onClick={() => setOpenMenu(null)}
                      className={({ isActive }) =>
                        cn(
                          'relative inline-flex min-h-[40px] items-center gap-1 rounded-xl px-2 text-[0.8125rem] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-200 xl:px-2.5 xl:text-[0.875rem] 2xl:px-3',
                          item.isHomeIcon && 'px-2 xl:px-2.5',
                          isActive || isOpen
                            ? 'bg-gradient-to-r from-brand-tint to-accent-tint text-brand-primary shadow-xs dark:text-[#7eb4f5]'
                            : 'text-ink-secondary hover:bg-surface-muted/80 hover:text-brand-primary dark:hover:text-[#7eb4f5]',
                        )
                      }
                    >
                      {item.isHomeIcon ? (
                        <Home className="h-[18px] w-[18px]" aria-hidden="true" />
                      ) : (
                        <>
                          <span>{triggerLabel}</span>
                          {hasDropdown && (
                            <ChevronDown
                              className={cn(
                                'h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200',
                                isOpen && 'rotate-180 opacity-100',
                              )}
                              aria-hidden="true"
                            />
                          )}
                        </>
                      )}
                    </NavLink>

                    {/* 3-column Medical Specialities Mega Menu */}
                    {hasMegaMenu && item.dropdownColumns && (
                      <div
                        className={cn(
                          'absolute top-full left-1/2 z-50 w-[min(1000px,calc(100vw-2rem))] -translate-x-1/2 origin-top rounded-b-2xl border border-[#e5ecf4] bg-white shadow-[0_36px_80px_-16px_rgba(15,23,42,0.18)] transition-[opacity,transform,visibility] duration-200 ease-out dark:border-border-subtle dark:bg-surface',
                          isOpen
                            ? 'visible translate-y-0 scale-y-100 opacity-100'
                            : 'pointer-events-none invisible translate-y-3 scale-y-95 opacity-0',
                        )}
                        role="region"
                        aria-label={`${triggerLabel} submenu`}
                      >
                        <div className="grid grid-cols-3 divide-x divide-[#efefef] px-3 py-4 dark:divide-border-subtle">
                          {item.dropdownColumns.map((col, colIdx) => (
                            <div key={colIdx} className="px-3">
                              <ul className="space-y-1.5">
                                {col.links.map((subLink) => {
                                  const imgAsset = subLink.imageKey ? mediaAssets[subLink.imageKey] : null
                                  const subLabel = subLink.labelI18n?.[language] ?? subLink.label

                                  return (
                                    <li key={subLink.to}>
                                      <Link
                                        to={subLink.to}
                                        onClick={() => setOpenMenu(null)}
                                        className="group/item flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-150 hover:bg-brand-tint/70 dark:hover:bg-white/5"
                                      >
                                        {imgAsset && (
                                          <img
                                            src={imgAsset.src}
                                            alt={imgAsset.alt}
                                            width={40}
                                            height={40}
                                            loading="lazy"
                                            className="h-10 w-10 shrink-0 rounded-lg border border-border-subtle object-cover transition-transform duration-200 group-hover/item:scale-105"
                                          />
                                        )}
                                        <span className="min-w-0 flex-1 truncate text-[0.875rem] font-semibold text-ink-primary transition-colors group-hover/item:text-brand-primary dark:group-hover/item:text-[#7eb4f5]">
                                          {subLabel}
                                        </span>
                                        <ArrowRight
                                          className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-brand-primary opacity-0 transition-[transform,opacity] duration-150 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                          aria-hidden="true"
                                        />
                                      </Link>
                                    </li>
                                  )
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-2xl border-t border-[#efefef] bg-[#f8fbfd] px-6 py-3 dark:border-border-subtle dark:bg-surface-muted/40">
                          <Link
                            to="/departments"
                            onClick={() => setOpenMenu(null)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary transition-colors hover:text-brand-accent"
                          >
                            <span>{commonUiCopy.megaAllDepts[language]}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <div className="flex items-center gap-2.5">
                            <Link
                              to="/appointments"
                              onClick={() => setOpenMenu(null)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-tint px-3 py-1.5 text-xs font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white dark:text-[#7eb4f5] dark:hover:text-[#0b1b33]"
                            >
                              <span>{commonUiCopy.megaBook[language]}</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Single-Column Hover Dropdown */}
                    {hasSubLinks && item.subLinks && (
                      <div
                        className={cn(
                          'absolute top-full z-50 w-[280px] origin-top rounded-b-xl border border-[#e5ecf4] bg-white px-4 py-2 shadow-[0_32px_70px_-16px_rgba(15,23,42,0.18)] transition-[opacity,transform,visibility] duration-200 ease-out dark:border-border-subtle dark:bg-surface',
                          isRightAligned ? 'right-0' : 'left-0',
                          isOpen
                            ? 'visible translate-y-0 scale-y-100 opacity-100'
                            : 'pointer-events-none invisible translate-y-3 scale-y-95 opacity-0',
                        )}
                      >
                        <ul className="divide-y divide-[#efefef] dark:divide-border-subtle">
                          {item.subLinks.map((subLink) => {
                            const subLabel = subLink.labelI18n?.[language] ?? subLink.label
                            return (
                              <li key={`${item.label}-${subLink.to}-${subLink.label}`} className="py-1">
                                <Link
                                  to={subLink.to}
                                  onClick={() => setOpenMenu(null)}
                                  className="group/sub flex flex-col rounded-lg px-2 py-2 text-ink-primary transition-colors duration-150 hover:bg-brand-tint/70 hover:text-brand-primary dark:hover:bg-white/5 dark:hover:text-[#7eb4f5]"
                                >
                                  <span className="text-[0.875rem] font-medium leading-snug transition-transform duration-150 group-hover/sub:translate-x-0.5">
                                    {subLabel}
                                  </span>
                                  {subLink.description && (
                                    <span className="mt-0.5 text-xs text-ink-muted group-hover/sub:text-brand-primary/85 dark:group-hover/sub:text-[#7eb4f5]/85">
                                      {subLink.description}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={commonUiCopy.searchPrompt[language]}
              className="hidden min-h-[40px] w-10 items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface-muted/60 text-ink-muted transition-[border-color,background-color,color,box-shadow] duration-200 hover:border-brand-primary/45 hover:bg-surface hover:text-ink-primary hover:shadow-xs sm:inline-flex xl:w-44 xl:justify-start xl:px-3 2xl:w-52 cursor-pointer"
            >
              <Search className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
              <span className="hidden truncate text-left text-xs xl:inline xl:text-[0.8125rem]">
                {commonUiCopy.searchPrompt[language]}
              </span>
            </button>

            <ThemeToggle />

            <ButtonLink to={appointmentCta.to} size="sm" className="hidden whitespace-nowrap sm:inline-flex">
              {commonUiCopy.bookAppointment[language]}
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-primary transition-colors hover:bg-surface-muted lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      {searchOpen && (
        <Suspense fallback={null}>
          <QuickSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
