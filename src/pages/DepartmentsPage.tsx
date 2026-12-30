import { useEffect, useState } from 'react'
import { Building2, ShieldCheck, Stethoscope } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { AdvancedFacilitiesSection } from '@/components/departments/AdvancedFacilitiesSection'
import { DepartmentCard } from '@/components/departments/DepartmentCard'
import { MedicalServicesSection } from '@/components/departments/MedicalServicesSection'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalDepartments } from '@/config/departments.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { cn } from '@/utilities/storage'

export function DepartmentsPage() {
  useDocumentTitle(
    'Departments & Services',
    `Explore ${hospitalDepartments.length} multispeciality departments, medical services, and hospital facilities at ${hospitalConfig.name}.`,
  )

  const { language } = useGuidelineLanguage()

  const location = useLocation()
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)

  useEffect(() => {
    if (!location.hash) return
    const targetId = location.hash.slice(1)
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Departments Hero + Light Kesari Intro */}
      <section className="relative isolate overflow-hidden bg-black">
        {!heroFailed && (
          <img
            src={mediaAssets.campusExterior.src}
            alt={mediaAssets.campusExterior.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-[50%_46%] transition-opacity duration-500',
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
              { label: pagesUiCopy.departments.breadcrumb[language] },
            ]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={32} scaleBoost={0.02}>
            <div className="mt-8 max-w-2xl animate-[fade-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                {pagesUiCopy.departments.heroTitle[language]}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                {pagesUiCopy.departments.heroSub[language]}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                {pagesUiCopy.departments.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* 2. Departments Overview (Light Kesari Continuation) */}
      <Section spacing="compact" tone="kesari">
        <Container>
          <Reveal direction="up">
            <div className="grid items-center gap-8 rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted/45 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold text-ink-primary sm:text-3xl leading-[1.18]">
                {pagesUiCopy.departments.overviewTitle[language]}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {pagesUiCopy.departments.overviewDesc[language]}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink to="/doctors" variant="outline">
                  <span>{pagesUiCopy.about.meetDoctorsBtn[language]}</span>
                </ButtonLink>
                <ButtonLink to="/treatments" variant="outline">
                  <span>Treatment Guides</span>
                </ButtonLink>
                <ButtonLink to="#departments-grid" variant="outline">
                  <span>{commonUiCopy.megaRateCard[language]}</span>
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">
                    {hospitalDepartments.length} Clinical Departments
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Specialty clinics covering adult, pediatric, dental, and urgent care.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-brand-accent">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">
                    Connected Diagnostics & Care
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Laboratory testing, imaging, pharmacy, and comfortable recovery spaces.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">
                    Transparent Care Structure
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Only confirmed hospital capabilities should be published before launch.
                  </p>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3. Medical Department Cards */}
      <Section id="departments-grid">
        <Container>
          <SectionHeader
            title={pagesUiCopy.departments.gridTitle[language]}
            description={pagesUiCopy.departments.gridDesc[language]}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {hospitalDepartments.map((department, index) => (
              <Reveal key={department.id} delayMs={(index % 4) * 65} direction="up" className="flex">
                <DepartmentCard department={department} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Medical Services Section (Middle White Band) */}
      <MedicalServicesSection tone="default" />

      {/* 6 & 9. Advanced Facilities Section (Light India Green Band) */}
      <AdvancedFacilitiesSection tone="green" />
    </>
  )
}
