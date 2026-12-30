import { useMemo, useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  RotateCcw,
  Search,
  Stethoscope,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalDepartments } from '@/config/departments.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { hospitalTreatments } from '@/config/treatmentBilling.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { LocalizedText } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'

const copy: Record<
  | 'heroTitle'
  | 'heroSub'
  | 'heroDesc'
  | 'dirTitle'
  | 'dirDesc'
  | 'searchPlaceholder'
  | 'allDepts'
  | 'noMatch'
  | 'quickPreview'
  | 'fullDetails'
  | 'ctaTitle',
  LocalizedText
> = {
  heroTitle: {
    en: 'Medical Treatments & Care Guides',
    mr: 'वैद्यकीय उपचार व तपासणी मार्गदर्शक',
    hi: 'चिकित्सा उपचार एवं देखभाल गाइड',
  },
  heroSub: {
    en: 'Department-wise Patient Explanations Across Confirmed Specialties',
    mr: 'विभागानुसार सोप्या भाषेतील उपचार माहिती',
    hi: 'विभाग-वार सरल भाषा में उपचार जानकारी',
  },
  heroDesc: {
    en: 'Understand what a treatment involves, preparation steps, expected recovery, and risks before your consultation.',
    mr: 'तपासणीपूर्वी उपचाराची प्रक्रिया, पूर्वतयारी, अपेक्षित सुधारणा आणि जोखमी सोप्या भाषेत समजून घ्या.',
    hi: 'परामर्श से पहले उपचार प्रक्रिया, तैयारी, रिकवरी और संभावित जोखिमों को सरल भाषा में समझें।',
  },
  dirTitle: {
    en: 'Searchable Treatment Directory',
    mr: 'उपचार शोध विभाग',
    hi: 'खोज योग्य उपचार निर्देशिका',
  },
  dirDesc: {
    en: 'Organized strictly by departments available at the hospital. Expand any card for a quick overview or open full patient instructions.',
    mr: 'केवळ रुग्णालयात उपलब्ध विभागांनुसार मांडणी. संक्षिप्त किंवा संपूर्ण माहिती पहा.',
    hi: 'केवल अस्पताल में उपलब्ध विभागों के अनुसार व्यवस्थित। संक्षिप्त या पूरा विवरण देखें।',
  },
  searchPlaceholder: {
    en: 'Search treatment, symptom, or department...',
    mr: 'उपचार, लक्षणे किंवा विभाग शोधा...',
    hi: 'उपचार, लक्षण या विभाग खोजें...',
  },
  allDepts: { en: 'All Departments', mr: 'सर्व विभाग', hi: 'सभी विभाग' },
  noMatch: {
    en: 'No treatments match your search filter.',
    mr: 'तुमच्या शोधाशी जुळणारे उपचार आढळले नाहीत.',
    hi: 'आपकी खोज से मेल खाने वाला कोई उपचार नहीं मिला।',
  },
  quickPreview: { en: 'Quick Summary', mr: 'संक्षिप्त माहिती', hi: 'संक्षिप्त सारांश' },
  fullDetails: { en: 'Full Treatment Guide', mr: 'संपूर्ण माहिती पहा', hi: 'पूरा विवरण देखें' },
  ctaTitle: {
    en: 'Need an Accurate Cost Estimate Before Your Visit?',
    mr: 'भेटीपूर्वी खर्चाचा अंदाज आणि शस्त्रक्रिया माहिती पहायची आहे?',
    hi: 'अस्पताल आने से पहले लागत अनुमान और सर्जरी जानकारी देखना चाहते हैं?',
  },
}

export function TreatmentsPage() {
  useDocumentTitle(
    'Treatments Directory',
    `Patient-friendly medical treatment guides organized by department at ${hospitalConfig.name}.`,
  )

  const { language } = useGuidelineLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialDept = searchParams.get('department') || 'all'
  const [selectedDept, setSelectedDept] = useState<string>(initialDept)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null)

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return hospitalTreatments.filter((tr) => {
      if (selectedDept !== 'all' && tr.departmentSlug !== selectedDept) return false
      if (!q) return true
      return (
        tr.name.en.toLowerCase().includes(q) ||
        tr.name.mr.toLowerCase().includes(q) ||
        tr.name.hi.toLowerCase().includes(q) ||
        tr.departmentName.en.toLowerCase().includes(q) ||
        tr.whatIsIt.en.toLowerCase().includes(q)
      )
    })
  }, [searchQuery, selectedDept])

  const selectDepartment = (slug: string) => {
    setSelectedDept(slug)
    if (slug === 'all') {
      searchParams.delete('department')
    } else {
      searchParams.set('department', slug)
    }
    setSearchParams(searchParams, { replace: true })
  }

  return (
    <>
      {/* Band 1: Clear Hero + Light Kesari Controls */}
      <section className="relative isolate overflow-hidden bg-black">
        <img
          src={mediaAssets.pulmonology.src}
          alt="Bright clinical treatment and specialist consultation room at the hospital"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[50%_54%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/58 via-[#0f172a]/22 via-50% to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Treatments' }]}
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
          <div className="flex flex-col gap-4 rounded-2xl border border-[#f2cfa8] bg-white/95 p-4 sm:p-5 dark:border-border-subtle dark:bg-surface">
            <div className="relative max-w-lg">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                name="treatmentSearch"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder[language]}
                aria-label={copy.searchPlaceholder[language]}
                className="min-h-[44px] w-full rounded-xl border border-border-strong bg-surface pr-4 pl-10 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/25 focus-visible:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter treatments by department">
              <button
                type="button"
                onClick={() => selectDepartment('all')}
                aria-pressed={selectedDept === 'all'}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    selectedDept === 'all'
                      ? 'border-brand-primary bg-brand-primary text-white dark:text-black'
                      : 'border-border-subtle bg-surface-muted text-ink-secondary hover:border-brand-primary/40',
                  )}
                >
                  {copy.allDepts[language]}
                </button>
                {hospitalDepartments.map((dept) => {
                  const active = selectedDept === dept.slug
                  return (
                    <button
                      key={dept.slug}
                      type="button"
                      onClick={() => selectDepartment(dept.slug)}
                      aria-pressed={active}
                      className={cn(
                        'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                        active
                          ? 'border-brand-primary bg-brand-primary text-white dark:text-black'
                          : 'border-border-subtle bg-surface-muted text-ink-secondary hover:border-brand-primary/40',
                      )}
                  >
                    {dept.name}
                  </button>
                )
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* Band 2: Pure White Treatment Directory */}
      <Section tone="default">
        <Container>
          <SectionHeader
            title={copy.dirTitle[language]}
            description={copy.dirDesc[language]}
          />

          {filteredTreatments.length === 0 ? (
            <Card padding="lg" className="mt-8 text-center">
              <p className="text-sm text-ink-secondary">{copy.noMatch[language]}</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setSearchQuery('')
                  selectDepartment('all')
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </Button>
            </Card>
          ) : (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTreatments.map((item, idx) => {
                const isExpanded = expandedSlug === item.slug
                const dept = hospitalDepartments.find((d) => d.slug === item.departmentSlug)
                const imgAsset = dept ? mediaAssets[dept.imageKey] : mediaAssets.clinicalSuite
                return (
                  <Reveal key={item.slug} delayMs={(idx % 3) * 70} direction="up" className="flex">
                    <Card interactive padding="none" className="group flex flex-1 flex-col justify-between overflow-hidden">
                      <div>
                        <div className="overflow-hidden border-b border-border-subtle">
                          <SmartImage
                            asset={imgAsset}
                            fallbackLabel={item.departmentName[language]}
                            imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>

                        <div className="p-5">
                          <Badge variant="brand">
                            <Stethoscope className="h-3 w-3" aria-hidden="true" />
                            <span>{item.departmentName[language]}</span>
                          </Badge>

                          <h2 className="mt-3 text-lg font-semibold text-ink-primary">
                            {item.name[language]}
                          </h2>
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                            {item.whatIsIt[language]}
                          </p>

                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedSlug(isExpanded ? null : item.slug)}
                            className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:underline cursor-pointer"
                          >
                            <span>{copy.quickPreview[language]}</span>
                            <ChevronDown
                              className={cn(
                                'h-3.5 w-3.5 transition-transform',
                                isExpanded && 'rotate-180',
                              )}
                              aria-hidden="true"
                            />
                          </button>

                          {isExpanded && (
                            <div className="mt-3 space-y-1.5 rounded-xl border border-border-subtle bg-surface-muted/45 p-3 text-xs leading-relaxed text-ink-secondary">
                              <p>
                                <strong className="text-ink-primary">Preparation:</strong>{' '}
                                {item.preparation[language]}
                              </p>
                              <p>
                                <strong className="text-ink-primary">Recovery:</strong>{' '}
                                {item.expectedRecovery[language]}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 border-t border-border-subtle px-5 py-4">
                        <ButtonLink to={`/treatments/${item.slug}`} variant="outline" size="sm">
                          <span>{copy.fullDetails[language]}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </ButtonLink>
                        <ButtonLink to={`/departments/${item.departmentSlug}`} size="sm">
                          <span>Department & Fees</span>
                        </ButtonLink>
                      </div>
                    </Card>
                  </Reveal>
                )
              })}
            </div>
          )}
        </Container>
      </Section>

      {/* Band 3: Light India Green Links CTA */}
      <Section tone="green" spacing="compact">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-[#113f26] dark:text-white sm:text-3xl">
              {copy.ctaTitle[language]}
            </h2>
            <p className="mt-2 text-sm text-[#25573a] dark:text-slate-200">
              Explore Surgery Categories & Operation Theatre safety, or open our Billing & Cost
              Estimator tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/surgeries" size="lg">
              <span>Surgeries & OT Info</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/departments#departments-grid" variant="outline" size="lg" className="bg-white/90">
              <span>Department Fee Schedules</span>
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}
