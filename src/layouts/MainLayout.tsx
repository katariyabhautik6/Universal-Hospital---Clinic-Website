import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { FloatingHospitalAssistant } from '@/components/common/FloatingHospitalAssistant'
import { FloatingLanguageWidget } from '@/components/common/GuidelineLanguageBar'
import { ScrollProgressBar, ScrollToTopButton } from '@/components/common/ScrollMotion'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'

export interface MainLayoutProps {
  children: ReactNode
}

/** Primary responsive shell shared across all hospital routes. */
export function MainLayout({ children }: MainLayoutProps) {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink-primary">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="fixed -top-20 left-3 z-50 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-medium text-white shadow-md transition-[top] duration-150 focus:top-3 dark:text-[#0b1b33]"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        <div
          key={pathname}
          className="animate-[page-enter_0.45s_cubic-bezier(0.16,1,0.3,1)_both]"
        >
          {children}
        </div>
      </main>

      <Footer />
      <ScrollToTopButton />
      <FloatingHospitalAssistant languageWidgetSlot={<FloatingLanguageWidget />} />
    </div>
  )
}
