import { useMemo, useState } from 'react'
import { ArrowRight, Clock } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalDepartments } from '@/config/departments.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import {
  hospitalSurgeries,
  operationTheatreSections,
  surgeryCategoryLabels,
} from '@/config/treatmentBilling.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { LocalizedText, SurgeryCategory } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'

const allSurgeryCategories: SurgeryCategory[] = [
  'Minor Surgery',
  'Major Surgery',
  'Day-care Surgery',
  'Emergency Surgery',
  'Elective Surgery',
]

const copy: Record<
  'heroTitle' | 'heroSub' | 'heroDesc' | 'surgeriesTitle' | 'surgeriesDesc' | 'otTitle' | 'otDesc',
  LocalizedText
> = {
  heroTitle: {
    en: 'Surgery Information & Operation Theatre Guide',
    mr: 'शस्त्रक्रिया माहिती व ऑपरेशन थिएटर (OT) मार्गदर्शक',
    hi: 'सर्जरी जानकारी एवं ऑपरेशन थिएटर (OT) गाइड',
  },
  heroSub: {
    en: 'Clear Distinction Between Minor, Major, Day-care, Emergency & Elective Procedures',
    mr: 'लघु, मोठी, डे-केअर, आपत्कालीन व नियोजित शस्त्रक्रियांची स्पष्ट माहिती',
    hi: 'माइनर, मेजर, डे-केयर, आपातकालीन और नियोजित सर्जरी की स्पष्ट जानकारी',
  },
  heroDesc: {
    en: 'Understand surgical categories, anaesthesia preparation, recovery timelines, and Operation Theatre infection-safety steps before discussing options with your surgeon.',
    mr: 'शल्यचिकित्सकांशी चर्चा करण्यापूर्वी शस्त्रक्रियेचे प्रकार, भूल तपासणी, पूर्वतयारी आणि OT सुरक्षा मानके समजून घ्या.',
    hi: 'सर्जन से परामर्श से पहले सर्जरी श्रेणियां, एनेस्थीसिया तैयारी, रिकवरी और OT सुरक्षा प्रक्रियाएं समझें।',
  },
  surgeriesTitle: {
    en: 'Surgical Procedure Guides by Specialty & Category',
    mr: 'विभाग व प्रकारानुसार शस्त्रक्रिया मार्गदर्शक',
    hi: 'विशेषता और श्रेणी के अनुसार सर्जरी गाइड',
  },
  surgeriesDesc: {
    en: 'Only hospital-confirmed surgeries should remain active before launch. Pricing defaults to hospital billing confirmation.',
    mr: 'रुग्णालयाने प्रमाणित केलेल्याच शस्त्रक्रिया येथे ठेवाव्यात. अचूक खर्चासाठी बिलिंग कक्षाशी संपर्क साधावा.',
    hi: 'केवल अस्पताल द्वारा पुष्टि की गई सर्जरी ही लाइव रखें। वास्तविक शुल्क के लिए बिलिंग डेस्क से संपर्क करें।',
  },
  otTitle: {
    en: 'Operation Theatre (OT) & Patient Safety Protocols',
    mr: 'ऑपरेशन थिएटर (OT) व रुग्ण सुरक्षा कार्यपद्धती',
    hi: 'ऑपरेशन थिएटर (OT) एवं रोगी सुरक्षा प्रोटोकॉल',
  },
  otDesc: {
    en: 'How surgical preparation, instrument sterilisation, anaesthesia care, surgical roles, and recovery monitoring work together (confirm campus OT counts locally).',
    mr: 'शस्त्रक्रिया तयारी, उपकरण निर्जंतुकीकरण, भूल सेवा, टीम भूमिका आणि पोस्ट-ऑप देखरेख यांची माहिती.',
    hi: 'सर्जरी तैयारी, स्टरलाइजेशन, एनेस्थीसिया, सर्जिकल टीम की भूमिकाएं और पोस्ट-ऑप निगरानी की जानकारी।',
  },
}

export function SurgeriesPage() {
  useDocumentTitle(
    'Surgeries & Operation Theatre Info',
    `Surgery categories, procedure guides, and Operation Theatre safety overview at ${hospitalConfig.name}.`,
  )

  const { language } = useGuidelineLanguage()
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<SurgeryCategory | 'all'>('all')
  const [selectedDept, setSelectedDept] = useState<string>(searchParams.get('department') || 'all')

  const filteredSurgeries = useMemo(() => {
    return hospitalSurgeries.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false
      if (selectedDept !== 'all' && item.departmentSlug !== selectedDept) return false
      return true
    })
  }, [selectedCategory, selectedDept])

  return (
    <>
      {/* Band 1: Clear Hero + Light Kesari Filters */}
      <section className="relative isolate overflow-hidden bg-black">
        <img
          src={mediaAssets.clinicalSuite.src}
          alt={mediaAssets.clinicalSuite.alt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[50%_56%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/58 via-[#0f172a]/22 via-50% to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Surgeries & OT Info' }]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />
          <ScrollParallax offsetPx={30} scaleBoost={0.02}>
            <div className="mt-7 max-w-2xl">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl leading-[1.08]">
                {copy.heroTitle[language]}
              </h1>
              <p className="mt-3.5 text-lg font-medium text-[#ffd2a0] sm:text-xl">
                {copy.heroSub[language]}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/95 sm:text-base">
                {copy.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      <Section spacing="compact" tone="kesari">
        <Container className="space-y-4">
          <div className="space-y-3 rounded-2xl border border-[#f2cfa8] bg-white/95 p-4 sm:p-5 dark:border-border-subtle dark:bg-surface">
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Filter by Surgery Classification (5 Categories)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  aria-pressed={selectedCategory === 'all'}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      selectedCategory === 'all'
                      ? 'border-brand-primary bg-brand-primary text-white dark:text-black'
                      : 'border-border-subtle bg-surface-muted text-ink-secondary',
                  )}
                >
                  All Categories
                </button>
                {allSurgeryCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={selectedCategory === cat}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      selectedCategory === cat
                        ? 'border-brand-primary bg-brand-primary text-white dark:text-black'
                        : 'border-border-subtle bg-surface-muted text-ink-secondary',
                    )}
                  >
                    {surgeryCategoryLabels[cat][language]}
                  </button>
                ))}
              </div>
            </div>

            {selectedDept !== 'all' && (
              <div className="flex items-center gap-2 pt-1 text-xs text-ink-secondary">
                <span>Filtered by department: <strong>{selectedDept}</strong></span>
                <button
                  type="button"
                  onClick={() => setSelectedDept('all')}
                  className="font-semibold text-brand-primary underline cursor-pointer"
                >
                  Show all specialties
                </button>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* Band 2: Pure White Surgery Directory Cards */}
      <Section tone="default">
        <Container>
          <SectionHeader
            title={copy.surgeriesTitle[language]}
            description={copy.surgeriesDesc[language]}
          />

          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSurgeries.map((surg, idx) => {
              const dept = hospitalDepartments.find((d) => d.slug === surg.departmentSlug)
              const imgAsset = dept ? mediaAssets[dept.imageKey] : mediaAssets.clinicalSuite
              return (
                <Reveal key={surg.slug} delayMs={(idx % 3) * 70} direction="up" className="flex">
                  <Card interactive padding="none" className="group flex flex-1 flex-col justify-between overflow-hidden">
                    <div>
                      <div className="overflow-hidden border-b border-border-subtle">
                        <SmartImage
                          asset={imgAsset}
                          fallbackLabel={surg.specialtyName[language]}
                          imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="gold" className="text-[0.68rem]">
                            {surgeryCategoryLabels[surg.category][language]}
                          </Badge>
                          <Badge variant="neutral" className="text-[0.68rem]">
                            {surg.specialtyName[language]}
                          </Badge>
                        </div>

                        <h2 className="mt-3 text-lg font-semibold text-ink-primary">
                          {surg.name[language]}
                        </h2>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                          {surg.purpose[language]}
                        </p>

                        <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-secondary">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
                          <span className="truncate">{surg.hospitalStayInfo[language]}</span>
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-border-subtle px-5 py-4">
                      <ButtonLink to={`/surgeries/${surg.slug}`} variant="outline" size="sm" className="w-full">
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Band 3: Light India Green Operation Theatre Information */}
      <Section id="operation-theatre" tone="green" className="scroll-mt-24">
        <Container className="space-y-9">
          <SectionHeader
            title={copy.otTitle[language]}
            description={copy.otDesc[language]}
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {operationTheatreSections.map((item, idx) => (
              <Reveal key={item.id} delayMs={(idx % 3) * 65} direction="up" className="flex">
                <Card className="flex-1 border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
                  <h3 className="text-base font-semibold text-ink-primary">
                    {item.title[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.body[language]}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#9fd9b6] bg-white/85 p-5 dark:border-border-subtle dark:bg-surface">
            <p className="text-sm font-medium text-[#113f26] dark:text-ink-primary">
              Want to see step-by-step surgical admission, billing & discharge workflow?
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/admission-discharge#workflow" size="sm">
                <span>14-Stage Hospital Journey</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/departments#departments-grid" variant="outline" size="sm">
                <span>Department Fee Schedules</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
