import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ClipboardCheck,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import {
  hospitalSurgeries,
  surgeryCategoryLabels,
} from '@/config/treatmentBilling.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'

export function SurgeryDetailPage() {
  const { surgerySlug } = useParams<{ surgerySlug: string }>()
  const { language } = useGuidelineLanguage()
  const surgery = hospitalSurgeries.find((item) => item.slug === surgerySlug)

  useDocumentTitle(
    surgery ? surgery.name.en : 'Surgery Guide Not Found',
    surgery
      ? `${surgery.name.en} (${surgery.category}) overview at ${hospitalConfig.name}.`
      : 'Surgery details page',
  )

  if (!surgery) {
    return (
      <Section tone="kesari" spacing="spacious">
        <Container size="narrow" className="text-center">
          <h1 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
            Surgery guide not found
          </h1>
          <div className="mt-6 flex justify-center">
            <ButtonLink to="/surgeries">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Surgery Guides</span>
            </ButtonLink>
          </div>
        </Container>
      </Section>
    )
  }

  return (
    <>
      {/* Band 1: Light Kesari */}
      <section className="border-b border-[#f5d5b3] bg-gradient-to-b from-[#fff2e2] via-[#fff7ed] to-white py-10 sm:py-14 dark:border-border-subtle dark:from-[#0c0c0c] dark:via-[#060606] dark:to-black">
        <Container className="space-y-6">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Surgeries', to: '/surgeries' },
              { label: surgery.name[language] },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="gold">{surgeryCategoryLabels[surgery.category][language]}</Badge>
            <Badge variant="brand">{surgery.specialtyName[language]}</Badge>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold text-ink-primary sm:text-4xl lg:text-5xl leading-[1.1]">
              {surgery.name[language]}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {surgery.purpose[language]}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={`/departments/${surgery.departmentSlug}`} size="lg">
                <span>View Department & Doctors</span>
              </ButtonLink>
              <ButtonLink to="/admission-discharge#workflow" variant="outline" size="lg">
                <span>14-Step Hospital Workflow</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2: Pure White Clinical & Stay Details */}
      <Section tone="default">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <Card padding="lg">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-primary">
                  <Activity className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                  <span>How the Surgery Works</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {surgery.howItWorks[language]}
                </p>

                <div className="mt-6 grid gap-5 border-t border-border-subtle pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-primary">
                      <ClipboardCheck className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      <span>Pre-operative Preparation</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {surgery.preOpPreparation[language]}
                    </p>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-primary">
                      <ShieldCheck className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      <span>Anaesthesia Information</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {surgery.anaesthesiaInfo[language]}
                    </p>
                  </div>
                </div>
              </Card>

              <Card padding="lg">
                <h2 className="text-lg font-semibold text-ink-primary">
                  General Recovery Process
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {surgery.recoveryProcess[language]}
                </p>
              </Card>

              <Card padding="lg" className="border-amber-500/30 bg-amber-500/5">
                <h2 className="flex items-center gap-2 text-base font-semibold text-ink-primary">
                  <AlertCircle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <span>Possible Risks & Clinical Judgement Disclaimer</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {surgery.possibleRisks[language]}
                </p>
                <p className="mt-2 text-xs text-ink-muted">
                  Actual surgical protocol, stay length, and anaesthesia plan depend entirely on your
                  surgeon’s and anaesthesiologist’s clinical assessment.
                </p>
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <Card padding="lg">
                <h2 className="text-lg font-semibold text-ink-primary">
                  Hospital Stay & Department Schedule
                </h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted uppercase">
                      <Clock className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                      <span>Hospital Stay</span>
                    </dt>
                    <dd className="mt-1 text-ink-secondary">
                      {surgery.hospitalStayInfo[language]}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <ButtonLink
                    to={`/departments/${surgery.departmentSlug}#department-tariffs`}
                    variant="outline"
                    className="w-full"
                  >
                    <span>Department Fee Schedule</span>
                  </ButtonLink>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Band 3: Light Green Footer Bridge */}
      <Section tone="green" spacing="compact">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#113f26] dark:text-[#e5e5e5]">
            Review Operation Theatre sterilisation protocols, Admission Rules & Insurance Steps:
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/surgeries#operation-theatre" variant="outline" size="sm" className="bg-white/90">
              Operation Theatre Info
            </ButtonLink>
            <ButtonLink to="/admission-discharge" size="sm">
              Admission & Discharge Guide
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}
