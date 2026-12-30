import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { AdvancedFacilitiesSection } from '@/components/departments/AdvancedFacilitiesSection'
import { MedicalServicesSection } from '@/components/departments/MedicalServicesSection'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { hospitalDepartments } from '@/config/departments.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { cn } from '@/utilities/storage'

export function ServicesPage() {
  useDocumentTitle(
    'Medical Services',
    `Explore diagnostic, emergency, laboratory, radiology, pharmacy, inpatient, and outpatient services at ${hospitalConfig.name}.`,
  )

  const [heroLoaded, setHeroLoaded] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)
  const { language } = useGuidelineLanguage()

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Services Hero + Light Kesari Intro */}
      <section className="relative isolate overflow-hidden bg-black">
        {!heroFailed && (
          <img
            src={mediaAssets.diagnosticsMri.src}
            alt={mediaAssets.diagnosticsMri.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-[50%_58%] transition-opacity duration-500',
              heroLoaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/54 via-[#0f172a]/18 via-48% to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[
              { label: commonUiCopy.home[language], to: '/' },
              { label: pagesUiCopy.services.breadcrumb[language] },
            ]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={32} scaleBoost={0.02}>
            <div className="mt-8 max-w-2xl animate-[fade-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                {pagesUiCopy.services.heroTitle[language]}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                {pagesUiCopy.services.heroSub[language]}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                {pagesUiCopy.services.heroDesc[language]}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink
                  to="/departments"
                  variant="inverted"
                  size="lg"
                >
                  <span>{commonUiCopy.allDepartments[language]} ({hospitalDepartments.length})</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  to="/departments#departments-grid"
                  variant="outline"
                  size="lg"
                  className="border-white/55 bg-white/15 text-white backdrop-blur-md hover:border-[#ffd2a0] hover:bg-white/25 hover:text-white"
                >
                  <span>{commonUiCopy.megaRateCard[language]}</span>
                </ButtonLink>
              </div>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      <div className="border-b border-[#f5d5b3] bg-[#fff7ed] py-4 dark:border-border-subtle dark:bg-[#0b0b0b]">
        <Container className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-semibold text-ink-primary">{pagesUiCopy.services.quickGuides[language]}</span>
          <div className="flex flex-wrap gap-2">
            <ButtonLink to="/treatments" variant="outline" size="sm" className="bg-white/90">
              Treatment Directory
            </ButtonLink>
            <ButtonLink to="/surgeries" variant="outline" size="sm" className="bg-white/90">
              Surgery Categories & OT Info
            </ButtonLink>
            <ButtonLink to="/admission-discharge" variant="outline" size="sm" className="bg-white/90">
              14-Stage Workflow & Insurance
            </ButtonLink>
            <ButtonLink to="/departments#departments-grid" variant="outline" size="sm" className="bg-white/90">
              {commonUiCopy.megaRateCard[language]}
            </ButtonLink>
          </div>
        </Container>
      </div>

      <MedicalServicesSection tone="kesari" />
      <AdvancedFacilitiesSection tone="green" />
    </>
  )
}
