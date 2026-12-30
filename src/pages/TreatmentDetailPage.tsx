import {
  Activity,
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Info,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section } from '@/components/ui/Section'
import { hospitalDoctors } from '@/config/doctors.config'
import { hospitalConfig } from '@/config/hospital.config'
import { hospitalTreatments } from '@/config/treatmentBilling.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'

export function TreatmentDetailPage() {
  const { treatmentSlug } = useParams<{ treatmentSlug: string }>()
  const { language } = useGuidelineLanguage()

  const treatment = hospitalTreatments.find((item) => item.slug === treatmentSlug)
  const relatedDoctor = treatment
    ? hospitalDoctors.find(
        (doc) =>
          doc.id === treatment.relatedDoctorId ||
          doc.department.toLowerCase() === treatment.departmentName.en.toLowerCase(),
      )
    : undefined

  useDocumentTitle(
    treatment ? treatment.name.en : 'Treatment Not Found',
    treatment
      ? `${treatment.name.en} guide under ${treatment.departmentName.en} at ${hospitalConfig.name}.`
      : 'Treatment details page',
  )

  if (!treatment) {
    return (
      <Section tone="kesari" spacing="spacious">
        <Container size="narrow" className="text-center">
          <h1 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
            Treatment guide not found
          </h1>
          <p className="mt-3 text-sm text-ink-secondary">
            Return to our Treatment Directory to browse guides organized by hospital department.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <ButtonLink to="/treatments">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Treatments</span>
            </ButtonLink>
          </div>
        </Container>
      </Section>
    )
  }

  return (
    <>
      {/* Band 1: Light Kesari Header */}
      <section className="border-b border-[#f5d5b3] bg-gradient-to-b from-[#fff2e2] via-[#fff7ed] to-white py-10 sm:py-14 dark:border-border-subtle dark:from-[#0c0c0c] dark:via-[#060606] dark:to-black">
        <Container className="space-y-6">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Treatments', to: '/treatments' },
              { label: treatment.name[language] },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="brand">
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{treatment.departmentName[language]}</span>
            </Badge>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold text-ink-primary sm:text-4xl lg:text-5xl leading-[1.1]">
              {treatment.name[language]}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {treatment.whatIsIt[language]}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={`/departments/${treatment.departmentSlug}`} size="lg">
                <span>View {treatment.departmentName.en} Department</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2: Pure White Clinical Guide */}
      <Section tone="default">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <Card padding="lg">
                <h2 className="text-lg font-semibold text-ink-primary">
                  Why Is This Treatment Required?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {treatment.whyRequired[language]}
                </p>

                <h3 className="mt-6 text-sm font-semibold tracking-wide text-ink-primary uppercase">
                  Common Symptoms or Indications
                </h3>
                <ul className="mt-3 space-y-2">
                  {treatment.commonSymptoms.map((symptom, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                      <span>{symptom[language]}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card padding="lg">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-primary">
                  <Activity className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                  <span>How the Treatment Is Performed</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {treatment.howPerformed[language]}
                </p>

                <div className="mt-6 grid gap-5 border-t border-border-subtle pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-primary">
                      <ClipboardCheck className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      <span>Preparation Before Treatment</span>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {treatment.preparation[language]}
                    </p>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-primary">
                      <ShieldCheck className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      <span>Expected Recovery Information</span>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {treatment.expectedRecovery[language]}
                    </p>
                  </div>
                </div>
              </Card>

              <Card padding="lg" className="border-amber-500/30 bg-amber-500/5">
                <h2 className="flex items-center gap-2 text-base font-semibold text-ink-primary">
                  <AlertCircle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <span>Possible Risks, Complications & Medical Disclaimer</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {treatment.risksAndComplications[language]}
                </p>
                <p className="mt-3 text-xs text-ink-muted">
                  General patient information only—does not provide personalised diagnosis or
                  guarantee clinical outcomes. Always follow your examining physician’s assessment.
                </p>
              </Card>
            </div>

            {/* Right Sidebar: Department Schedule & Doctor Info */}
            <div className="space-y-6 lg:col-span-4">
              <Card padding="lg">
                <p className="text-xs font-semibold text-ink-muted uppercase">
                  Consultation Options
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  {treatment.consultationOptions[language]}
                </p>
                <div className="mt-5">
                  <ButtonLink
                    to={`/departments/${treatment.departmentSlug}#department-tariffs`}
                    variant="outline"
                    className="w-full"
                  >
                    <span>Department Fee Schedule</span>
                  </ButtonLink>
                </div>
              </Card>

              {relatedDoctor && (
                <Card padding="lg">
                  <h3 className="text-base font-semibold text-ink-primary">
                    {relatedDoctor.name}
                  </h3>
                  <p className="text-xs font-medium text-brand-primary">{relatedDoctor.specialty}</p>
                  <p className="mt-2 text-xs text-ink-secondary">{relatedDoctor.credentials}</p>
                  <div className="mt-4">
                    <ButtonLink to={`/doctors/${relatedDoctor.id}`} variant="outline" size="sm">
                      <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Doctor Profile</span>
                    </ButtonLink>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* Band 3: Light Green Navigation Bar */}
      <Section tone="green" spacing="compact">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[#113f26] dark:text-[#e5e5e5]">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Need help understanding hospitalisation or billing steps?</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/admission-discharge" variant="outline" size="sm" className="bg-white/90">
              Admission, Workflow & Insurance
            </ButtonLink>
            <ButtonLink to="/treatments" size="sm">
              Back to All Treatments
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}
