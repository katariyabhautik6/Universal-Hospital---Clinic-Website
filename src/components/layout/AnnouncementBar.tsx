import { ArrowRight, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import { commonUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/utilities/storage'

/**
 * Dismissible top hospital notice bar.
 * Persists dismissed announcement IDs in LocalStorage.
 */
export function AnnouncementBar() {
  const notice = hospitalConfig.announcement
  const { language } = useGuidelineLanguage()
  const [dismissedIds, setDismissedIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.dismissedAnnouncements,
    [],
  )

  if (!notice || dismissedIds.includes(notice.id)) {
    return null
  }

  const handleDismiss = () => {
    setDismissedIds((prev) => (prev.includes(notice.id) ? prev : [...prev, notice.id]))
  }

  return (
    <div className="border-b border-[#f5d4b0] bg-[#fff2e2] text-[#6d3210] dark:border-border-subtle dark:bg-[#090909] dark:text-[#fde8d2] print:hidden">
      <Container className="flex items-center justify-between gap-3 py-2 text-xs sm:text-[0.8125rem]">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="shrink-0 rounded-full border border-[#f2b579] bg-[#ffe6c9] px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#963b09] uppercase dark:border-[#f59c5b]/40 dark:bg-[#df6e24]/25 dark:text-[#fed7aa]">
            {commonUiCopy.announcementLabel[language]}
          </span>
          <p className="text-[#5c2c10] dark:text-[#f6dfd0]">{commonUiCopy.announcementMsg[language]}</p>
          {notice.ctaLabel && notice.ctaHref && (
            <Link
              to={notice.ctaHref}
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#184a8c] underline-offset-4 hover:text-[#963b09] hover:underline dark:text-[#86d3a7] dark:hover:text-[#fed7aa]"
            >
              <span>{commonUiCopy.announcementCta[language]}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#8a451c] transition-colors hover:bg-[#df6e24]/12 hover:text-[#5c2c10] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </Container>
    </div>
  )
}
