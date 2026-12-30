import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  IndianRupee,
  Stethoscope,
  UserRound,
} from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section } from '@/components/ui/Section'
import { getDepartmentBySlug } from '@/config/departments.config'
import {
  departmentTariffUiCopy,
  getDepartmentConsultationFee,
  getDepartmentTariffs,
} from '@/config/departmentTariffs.config'
import { getBookingDoctorsByDepartment, hospitalDoctors } from '@/config/doctors.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, deptTranslations, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { cn } from '@/utilities/storage'

export function DepartmentDetailPage() {
  const { departmentSlug } = useParams<{ departmentSlug: string }>()
  const department = getDepartmentBySlug(departmentSlug)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [bannerLoaded, setBannerLoaded] = useState(false)
  const [bannerFailed, setBannerFailed] = useState(false)
  const { language } = useGuidelineLanguage()
  const deptTr = department ? deptTranslations[department.slug] : null
  const displayName = department ? deptTr?.name[language] ?? department.name : ''
  const displayDesc = department ? deptTr?.shortDescription[language] ?? department.shortDescription : ''

  useDocumentTitle(
    department ? `${department.name} Department` : 'Department Not Found',
    department
      ? `${department.name} at ${hospitalConfig.name}: ${department.shortDescription}`
      : `The requested department was not found at ${hospitalConfig.name}.`,
  )

  if (!department) {
    return (
      <Section>
        <Container size="narrow">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Departments & Services', to: '/departments' },
              { label: 'Not Found' },
            ]}
          />
          <Card padding="lg" className="mt-8 text-center">
            <h1 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
              Department not found
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              The requested medical department could not be located at {hospitalConfig.name}.
              Browse all twelve hospital departments below.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/departments" size="lg">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Departments</span>
              </ButtonLink>
              <ButtonLink to="/appointments" variant="outline" size="lg">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </Section>
    )
  }

  const bannerAsset = mediaAssets[department.imageKey]
  const departmentTariffs = getDepartmentTariffs(department.slug)
  const consultationFeeInr = getDepartmentConsultationFee(department.slug)
  const relatedDoctors = hospitalDoctors.filter(
    (doc) => doc.department.toLowerCase() === department.name.toLowerCase(),
  )
  const bookingDoctors = getBookingDoctorsByDepartment(department.name)
  const primaryDoctor = relatedDoctors[0] ?? bookingDoctors[0] ?? null

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Department Banner Hero */}
      <section className="relative isolate overflow-hidden bg-black">
        {!bannerFailed && (
          <img
            src={bannerAsset.src}
            alt={bannerAsset.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setBannerLoaded(true)}
            onError={() => setBannerFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              department.imageKey === 'generalMedicine'
                ? 'object-[50%_15%]'
                : department.imageKey === 'pediatrics'
                  ? 'object-[50%_26%]'
                  : department.imageKey === 'diagnosticsMri'
                    ? 'object-[50%_58%]'
                    : department.imageKey === 'clinicalSuite'
                      ? 'object-[50%_56%]'
                      : bannerAsset.objectPosition === 'upper'
                        ? 'object-[50%_24%]'
                        : bannerAsset.objectPosition === 'top'
                          ? 'object-[50%_20%]'
                          : 'object-center',
              bannerLoaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/56 via-[#0f172a]/20 via-50% to-transparent"
        />

        <Container className="relative z-10 py-16 sm:py-22 lg:py-26">
          <Breadcrumb
            items={[
              { label: commonUiCopy.home[language], to: '/' },
              { label: pagesUiCopy.departments.breadcrumb[language], to: '/departments' },
              { label: displayName },
            ]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <div className="mt-5 max-w-2xl">
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl leading-[1.08]">
              {displayName}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-lg">
              {displayDesc}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink
                to={`/appointments?department=${department.slug}`}
                variant="inverted"
                size="lg"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{commonUiCopy.bookAppointment[language]}</span>
              </ButtonLink>
              <ButtonLink
                to="/departments"
                variant="outline"
                size="lg"
                className="border-white/55 bg-white/15 text-white backdrop-blur-md hover:border-[#ffd2a0] hover:bg-white/25 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{commonUiCopy.allDepartments[language]}</span>
              </ButtonLink>
              <ButtonLink
                to={`/departments/${department.slug}#department-tariffs`}
                variant="outline"
                size="lg"
                className="border-white/55 bg-white/15 text-white backdrop-blur-md hover:border-[#ffd2a0] hover:bg-white/25 hover:text-white"
              >
                <span>{departmentTariffUiCopy.detailHeading[language]}</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Introduction, Treatments & Equipment */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <Reveal direction="left">
                <Card padding="lg">
                  <h2 className="text-2xl font-semibold text-ink-primary">
                    Overview of {department.name} Care
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {department.overview.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </Card>
              </Reveal>

              <Reveal direction="up" delayMs={80}>
                <Card padding="lg">
                  <div>
                    <h2 className="text-2xl font-semibold text-ink-primary">
                      Treatments & Services Offered
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {departmentTariffUiCopy.treatmentsPriceNote[language]}
                    </p>
                  </div>

                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {department.treatmentsOffered.map((treatment, idx) => {
                      const tariffItem = departmentTariffs[idx] ?? departmentTariffs[0]
                      const servicePriceInr =
                        tariffItem?.approvedPriceInr ?? consultationFeeInr
                      const priceDisplay =
                        servicePriceInr === 0
                          ? tariffItem?.unitLabel[language] ?? 'Included'
                          : `₹${servicePriceInr.toLocaleString('en-IN')}`
                      const doctorBookingQuery = `/appointments?department=${department.slug}${
                        primaryDoctor ? `&doctor=${primaryDoctor.id}` : ''
                      }&service=${encodeURIComponent(treatment)}`

                      return (
                        <li
                          key={treatment}
                          className="flex flex-col justify-between gap-3.5 rounded-2xl border border-border-subtle bg-surface-muted/45 p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-brand-primary/35 hover:bg-white hover:shadow-sm dark:hover:bg-surface"
                        >
                          <div className="flex items-start justify-between gap-2.5">
                            <div className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                                aria-hidden="true"
                              />
                              <span className="text-sm font-semibold leading-snug text-ink-primary">
                                {tariffItem?.serviceName[language] ?? treatment}
                              </span>
                            </div>
                            <span className="shrink-0 rounded-full border border-brand-primary/25 bg-brand-tint px-2.5 py-0.5 text-xs font-bold text-brand-primary tabular-nums">
                              {priceDisplay}
                            </span>
                          </div>

                          {primaryDoctor && (
                            <div className="rounded-xl border border-border-subtle bg-white/90 px-3 py-2 text-xs dark:bg-surface/80">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-medium text-ink-primary truncate">
                                  <UserRound
                                    className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{primaryDoctor.name}</span>
                                </span>
                                <span className="shrink-0 font-semibold text-[#157a42] dark:text-[#6ee5a3] tabular-nums">
                                  {departmentTariffUiCopy.doctorFeeLabel[language]}: ₹
                                  {consultationFeeInr.toLocaleString('en-IN')}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[0.7rem] text-ink-muted">
                                {primaryDoctor.specialty}
                                {tariffItem
                                  ? ` · ${tariffItem.unitLabel[language]}`
                                  : ''}
                              </p>
                            </div>
                          )}

                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <span className="text-[0.7rem] text-ink-muted truncate">
                              {tariffItem?.whatsIncluded[language] ?? department.floorLabel}
                            </span>
                            <ButtonLink
                              to={doctorBookingQuery}
                              size="sm"
                              className="shrink-0"
                            >
                              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{departmentTariffUiCopy.bookServiceBtn[language]}</span>
                            </ButtonLink>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </Card>
              </Reveal>

              {departmentTariffs.length > 0 && (
                <Reveal direction="up" delayMs={120}>
                  <Card id="department-tariffs" padding="lg" className="scroll-mt-24">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                        <IndianRupee className="h-4 w-4 text-[#df6e24]" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="text-xl font-semibold text-ink-primary sm:text-2xl">
                          {departmentTariffUiCopy.detailHeading[language]}
                        </h2>
                        <p className="mt-0.5 text-xs text-ink-secondary sm:text-sm">
                          {departmentTariffUiCopy.detailSub[language]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 overflow-x-auto">
                      <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-border-subtle text-xs tracking-wide text-ink-muted uppercase">
                            <th className="py-2.5 pr-4 font-semibold">
                              {departmentTariffUiCopy.colService[language]}
                            </th>
                            <th className="py-2.5 pr-4 font-semibold">
                              {departmentTariffUiCopy.colFee[language]}
                            </th>
                            <th className="py-2.5 pr-4 font-semibold">
                              {departmentTariffUiCopy.colBasis[language]}
                            </th>
                            <th className="py-2.5 font-semibold">
                              {departmentTariffUiCopy.colIncluded[language]}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-subtle">
                          {departmentTariffs.map((fee) => (
                            <tr key={fee.id} className="align-top">
                              <td className="py-3 pr-4 font-medium text-ink-primary">
                                {fee.serviceName[language]}
                              </td>
                              <td className="py-3 pr-4 text-xs font-semibold text-brand-primary tabular-nums">
                                {fee.approvedPriceInr === null
                                  ? departmentTariffUiCopy.fullAskDesk[language]
                                  : fee.approvedPriceInr === 0
                                    ? fee.unitLabel[language]
                                    : `₹${fee.approvedPriceInr.toLocaleString('en-IN')}`}
                              </td>
                              <td className="py-3 pr-4 text-xs text-ink-secondary">
                                {fee.unitLabel[language]}
                              </td>
                              <td className="py-3 text-xs text-ink-secondary">
                                {fee.whatsIncluded[language]}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Card>
                </Reveal>
              )}
            </div>

            {/* Right Column: Facilities & Equipment + Quick Booking */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal direction="right" delayMs={100}>
                <Card padding="none" className="overflow-hidden">
                  <ScrollParallax offsetPx={18} scaleBoost={0.03}>
                    <SmartImage
                      asset={bannerAsset}
                      fallbackLabel={`${department.name} preview unavailable`}
                    />
                  </ScrollParallax>
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-ink-primary">
                      Department Infrastructure
                    </h2>
                    <ul className="mt-4 space-y-2.5">
                      {department.equipmentAndFacilities.map((facility) => (
                        <li key={facility} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span>{facility}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-border-subtle pt-5">
                      <ButtonLink
                        to={`/appointments?department=${department.slug}`}
                        size="lg"
                        className="w-full"
                      >
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        <span>{commonUiCopy.bookAppointment[language]}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Doctors From This Hospital */}
      <Section tone="muted">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
                Related Doctors at {hospitalConfig.name}
              </h2>
            </div>
            <ButtonLink to="/doctors" variant="outline" size="sm">
              <span>View All Doctors</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          {relatedDoctors.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedDoctors.map((doctor, index) => (
                <Reveal key={doctor.id} delayMs={(index % 3) * 80} direction="up" className="flex">
                  <Card interactive className="flex w-full flex-col justify-between bg-surface">
                    <div className="flex items-start gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border-subtle">
                        <SmartImage asset={mediaAssets[doctor.imageKey]} />
                      </div>
                      <div className="min-w-0">
                        <Badge variant="accent" className="text-[0.65rem]">
                          {doctor.specialty}
                        </Badge>
                        <h3 className="mt-2 truncate text-lg font-semibold text-ink-primary">
                          {doctor.name}
                        </h3>
                        <p className="text-xs text-ink-secondary">{doctor.credentials}</p>
                        <p className="mt-1 text-xs font-medium text-brand-primary">
                          {doctor.experienceLabel} · OPD Fee: ₹{consultationFeeInr.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-border-subtle pt-4">
                      <ButtonLink to={`/doctors/${doctor.id}`} variant="outline" size="sm">
                        <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Profile</span>
                      </ButtonLink>
                      <ButtonLink to={`/appointments?doctor=${doctor.id}`} size="sm">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Book</span>
                      </ButtonLink>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          ) : bookingDoctors.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {bookingDoctors.map((doctor, index) => (
                <Reveal key={doctor.id} delayMs={(index % 3) * 80} direction="up" className="flex">
                  <Card interactive className="flex w-full flex-col justify-between bg-surface">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand-primary">
                        <Stethoscope className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <Badge variant="accent" className="text-[0.65rem]">
                          {doctor.specialty}
                        </Badge>
                        <h3 className="mt-2 truncate text-lg font-semibold text-ink-primary">
                          {doctor.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#157a42] dark:text-[#6ee5a3] tabular-nums">
                          {departmentTariffUiCopy.doctorFeeLabel[language]}: ₹
                          {consultationFeeInr.toLocaleString('en-IN')}
                        </p>
                        <p className="mt-1 text-xs text-ink-secondary">
                          {doctor.sampleTimings[0]}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 border-t border-border-subtle pt-4">
                      <ButtonLink
                        to={`/appointments?department=${department.slug}&doctor=${doctor.id}`}
                        size="sm"
                        className="w-full"
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{departmentTariffUiCopy.bookServiceBtn[language]}</span>
                      </ButtonLink>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          ) : (
            <Card className="mt-8 bg-surface">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                    <Stethoscope className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink-primary">
                      {department.name} Specialist Roster
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Assign your hospital’s verified {department.name} consultants inside{' '}
                      <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">
                        src/config/doctors.config.ts
                      </code>
                      , or book directly with the department desk.
                    </p>
                  </div>
                </div>
                <ButtonLink to={`/appointments?department=${department.slug}`} size="sm">
                  <span>Request {department.name} Visit</span>
                </ButtonLink>
              </div>
            </Card>
          )}
        </Container>
      </Section>

      {/* Frequently Asked Questions */}
      <Section tone="green">
        <Container size="narrow">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {department.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index
              return (
                <Reveal key={faq.question} delayMs={index * 55} direction="up">
                  <Card padding="none" className="overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-muted/50 cursor-pointer sm:px-6"
                  >
                    <span className="text-sm font-semibold text-ink-primary sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200',
                        isOpen && 'rotate-180 text-brand-primary',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border-subtle px-5 py-4 text-sm leading-relaxed text-ink-secondary sm:px-6">
                      {faq.answer}
                    </div>
                  )}
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>
    </>
  )
}
