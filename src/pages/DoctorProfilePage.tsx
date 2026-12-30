import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { SmartImage } from '@/components/common/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section } from '@/components/ui/Section'
import { getDoctorById } from '@/config/doctors.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { toTelHref, toWhatsAppHref } from '@/utilities/storage'

export function DoctorProfilePage() {
  const { doctorId } = useParams<{ doctorId: string }>()
  const doctor = getDoctorById(doctorId)
  const { language } = useGuidelineLanguage()

  useDocumentTitle(
    doctor ? `${doctor.name} — ${doctor.specialty}` : 'Doctor Not Found',
    doctor
      ? `${doctor.name}, ${doctor.specialty} at ${hospitalConfig.name}. ${doctor.credentials}.`
      : `Doctor profile could not be found at ${hospitalConfig.name}.`,
  )

  if (!doctor) {
    return (
      <Section>
        <Container size="narrow">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Doctors', to: '/doctors' },
              { label: 'Profile Not Found' },
            ]}
          />
          <Card padding="lg" className="mt-8 text-center">
            <h1 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
              Doctor profile not found
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              The requested physician profile could not be located in {hospitalConfig.name}’s
              directory. Browse all available specialists below.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/doctors" size="lg">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Our Doctors</span>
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

  return (
    <>
      {/* BAND 1 (TOP 1/3): LIGHT KESARI — Profile Header & Overview */}
      <section className="border-b border-[#f5d5b3] bg-gradient-to-b from-[#fff2e2] via-[#fff7ed] to-[#ffffff] py-10 sm:py-14 dark:border-border-subtle dark:from-[#0c0c0c] dark:via-[#060606] dark:to-black">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Doctors', to: '/doctors' },
              { label: doctor.name },
            ]}
          />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <ButtonLink to="/doctors" variant="ghost" size="sm" className="-ml-2">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Our Doctors</span>
            </ButtonLink>
          </div>

          <Reveal direction="scale">
            <Card padding="none" className="mt-6 overflow-hidden shadow-[var(--shadow-card)]">
              <div className="grid items-stretch lg:grid-cols-12">
              <div className="bg-surface-muted lg:col-span-5">
                <SmartImage
                  asset={mediaAssets[doctor.imageKey]}
                  priority
                  fallbackLabel={`Portrait unavailable · ${doctor.name}`}
                  className="h-full min-h-[280px] sm:min-h-[360px]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                      <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{doctor.specialty}</span>
                    </Badge>
                    <Badge variant="neutral">{doctor.department} Department</Badge>
                  </div>

                  <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink-primary sm:text-4xl">
                    {doctor.name}
                  </h1>
                  <p className="mt-1.5 text-base font-medium text-brand-primary">{doctor.role}</p>

                  <dl className="mt-6 grid gap-4 rounded-2xl border border-border-subtle bg-surface-muted/50 p-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase">
                          {pagesUiCopy.doctors.qualifications[language]}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink-primary">
                          {doctor.credentials}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase">
                          {pagesUiCopy.doctors.experience[language]}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink-primary">
                          {doctor.experienceLabel}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase">
                          Clinical Department
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink-primary">
                          {doctor.department}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Languages
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase">
                          Languages Spoken
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink-primary">
                          {doctor.languages.join(', ')}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-6">
                  <ButtonLink to={`/appointments?doctor=${doctor.id}`} size="lg">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>{commonUiCopy.bookAppointment[language]}</span>
                  </ButtonLink>
                  <a
                    href={toWhatsAppHref(
                      hospitalConfig.whatsappPhone || hospitalConfig.phone,
                      `Hello ${hospitalConfig.name}, I would like to enquire about an appointment with ${doctor.name} (${doctor.specialty}).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {language === 'mr'
                        ? 'WhatsApp वर बुक करा'
                        : language === 'hi'
                          ? 'WhatsApp पर बुक करें'
                          : 'Book on WhatsApp'}
                    </span>
                  </a>
                  <a
                    href={toTelHref(hospitalConfig.phone)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-5 text-sm font-medium text-ink-primary transition-colors hover:border-brand-primary/40 hover:bg-surface-muted"
                  >
                    <PhoneCall className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                    <span>Call Reception</span>
                  </a>
                </div>
              </div>
            </div>
            </Card>
          </Reveal>
        </Container>
      </section>

      {/* Biography, Consultation Info & Sample Timings */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Biography & Areas of Clinical Focus */}
            <div className="space-y-8 lg:col-span-7">
              <Reveal direction="left">
                <Card padding="lg">
                  <h2 className="text-2xl font-semibold text-ink-primary">
                    About {doctor.name}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {doctor.biography.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-border-subtle pt-6">
                    <h3 className="text-sm font-semibold text-ink-primary">
                      Clinical Focus Areas
                    </h3>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {doctor.clinicalFocus.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-start gap-2 rounded-xl bg-surface-muted/60 px-3.5 py-2.5 text-sm text-ink-secondary"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                            aria-hidden="true"
                          />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </Reveal>

              <Reveal direction="up" delayMs={80}>
                <Card padding="lg" className="bg-surface-muted/45">
                  <h2 className="text-xl font-semibold text-ink-primary">
                    Consultation Information
                  </h2>
                  <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-border-subtle bg-surface p-4">
                      <dt className="flex items-center gap-2 text-xs font-semibold text-ink-muted uppercase">
                        <MapPin className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                        <span>Clinic Suite</span>
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-ink-primary">
                        {doctor.consultationInfo.clinicLocation}
                      </dd>
                    </div>

                    <div className="rounded-xl border border-border-subtle bg-surface p-4">
                      <dt className="flex items-center gap-2 text-xs font-semibold text-ink-muted uppercase">
                        <Building2 className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                        <span>Consultation Type</span>
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-ink-primary">
                        {doctor.consultationInfo.consultationMode}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 space-y-2 text-sm text-ink-secondary">
                    <p>
                      <strong className="font-semibold text-ink-primary">Pre-visit note:</strong>{' '}
                      {doctor.consultationInfo.appointmentNote}
                    </p>
                    <p>
                      <strong className="font-semibold text-ink-primary">Tariff guidance:</strong>{' '}
                      {doctor.consultationInfo.feeNote}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </div>

            {/* Right Column: Sample Consultation Timings & Quick Booking */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal direction="right" delayMs={100}>
                <Card padding="lg" className="border-brand-primary/20 bg-brand-tint/35">
                <div>
                  <h2 className="text-xl font-semibold text-ink-primary">
                    {pagesUiCopy.doctors.opdSchedule[language]}
                  </h2>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Outpatient schedule slots for consultation planning at the hospital desk.
                </p>

                <ul className="mt-5 space-y-3">
                  {doctor.availableTimings.map((slot) => (
                    <li
                      key={`${slot.days}-${slot.hours}`}
                      className="rounded-xl border border-border-subtle bg-surface p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink-primary">
                          {slot.days}
                        </span>
                        <Badge variant="brand" className="text-[0.68rem]">
                          {slot.session}
                        </Badge>
                      </div>
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-brand-primary tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{slot.hours}</span>
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                    <ButtonLink
                      to={`/appointments?doctor=${doctor.id}`}
                      size="lg"
                      className="w-full"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>Book Appointment</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </Card>
              </Reveal>

              <Reveal direction="right" delayMs={160}>
                <Card>
                  <h3 className="text-base font-semibold text-ink-primary">
                    Need Assistance Choosing a Time?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    Our single-hospital outpatient desk at {hospitalConfig.name} can confirm doctor
                    availability and diagnostic preparation steps.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <ButtonLink to="/contact" variant="outline" size="sm">
                      Contact Hospital
                    </ButtonLink>
                    <ButtonLink to="/departments#departments-grid" variant="ghost" size="sm">
                      Department Fee Schedules
                    </ButtonLink>
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — Bottom CTA */}
      <section className="relative overflow-hidden border-t border-[#a8dcb9] bg-gradient-to-br from-[#e7f7ed] via-[#dcf3e5] to-[#d0eedb] py-14 text-[#113f26] dark:border-border-subtle dark:from-[#0c0c0c] dark:via-[#070707] dark:to-black dark:text-white sm:py-16">
        <Container>
          <Reveal direction="up" className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#113f26] dark:text-white sm:text-3xl">
                Your Health Is in Experienced Hands
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#25573a] dark:text-slate-200 sm:text-base">
                Book your visit with {doctor.name} or explore all specialists at{' '}
                {hospitalConfig.name}.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink to={`/appointments?doctor=${doctor.id}`} variant="inverted" size="lg">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </ButtonLink>
              <ButtonLink
                to="/contact"
                variant="outline"
                size="lg"
                className="border-[#157a42]/40 bg-white/85 text-[#113f26] hover:border-[#157a42] hover:bg-white dark:border-white/35 dark:bg-white/10 dark:text-white"
              >
                <span>Contact Hospital</span>
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
