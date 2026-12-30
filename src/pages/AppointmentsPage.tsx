import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Database,
  Info,
  MapPin,
  PhoneCall,
  MessageCircle,
  Printer,
  ShieldCheck,
  Stethoscope,
  Trash2,
  UserRound,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Input, Select, Textarea } from '@/components/ui/Input'
import { Section } from '@/components/ui/Section'
import { hospitalDepartments, getDepartmentBySlug } from '@/config/departments.config'
import {
  getBookingDoctorById,
  getBookingDoctorsByDepartment,
} from '@/config/doctors.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, deptTranslations, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type {
  AppointmentFormState,
  GenderOption,
  SavedBookingRequest,
} from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import { createReferenceCode, formatTimestamp, toTelHref, toWhatsAppHref } from '@/utilities/storage'
import { STORAGE_KEYS, writeStorage } from '@/utilities/storage'

const SAMPLE_TIME_SLOTS = [
  '09:30 AM',
  '10:15 AM',
  '11:00 AM',
  '11:45 AM',
  '04:30 PM',
  '05:15 PM',
  '06:00 PM',
  '06:45 PM',
] as const

const GENDER_OPTIONS: GenderOption[] = ['Female', 'Male', 'Other', 'Prefer not to say']

function getTodayLocalIso(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  const date = new Date(year, month - 1, day)
  if (Number.isNaN(date.getTime())) return isoDate
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

interface ValidationErrors {
  fullName?: string
  mobileNumber?: string
  email?: string
  age?: string
  gender?: string
  department?: string
  doctorId?: string
  appointmentDate?: string
  timeSlot?: string
}

const defaultDepartment = hospitalDepartments[0].name
const defaultDoctors = getBookingDoctorsByDepartment(defaultDepartment)

function createInitialFormState(department = defaultDepartment, doctorId = defaultDoctors[0]?.id ?? ''): AppointmentFormState {
  return {
    fullName: '',
    mobileNumber: '',
    email: '',
    age: '',
    gender: '',
    department,
    doctorId,
    appointmentDate: '',
    timeSlot: '',
    reasonForVisit: '',
  }
}

export function AppointmentsPage() {
  useDocumentTitle(
    'Book Your Appointment',
    `Schedule an in-person consultation request with our medical team at ${hospitalConfig.name}.`,
  )

  const [searchParams] = useSearchParams()
  const { language } = useGuidelineLanguage()
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)

  const [savedBookings, setSavedBookings] = useLocalStorage<SavedBookingRequest[]>(
    STORAGE_KEYS.savedInquiries,
    [],
  )

  const [form, setForm] = useState<AppointmentFormState>(() => createInitialFormState())
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [submitNotice, setSubmitNotice] = useState<string | null>(null)
  const [storageWarning, setStorageWarning] = useState<string | null>(null)
  const [confirmedBooking, setConfirmedBooking] = useState<{
    record: SavedBookingRequest
    reasonForVisit?: string
  } | null>(null)

  const todayIso = getTodayLocalIso()
  const preselectedDoctorParam = searchParams.get('doctor')
  const preselectedDeptParam = searchParams.get('department')
  const preselectedServiceParam = searchParams.get('service')

  // Preselect doctor, department, or service when arriving from Doctor Profile or Department pages
  useEffect(() => {
    if (preselectedDoctorParam) {
      const doctor = getBookingDoctorById(preselectedDoctorParam)
      if (doctor) {
        setConfirmedBooking(null)
        setForm((prev) => ({
          ...prev,
          department: doctor.department,
          doctorId: doctor.id,
          reasonForVisit: preselectedServiceParam || prev.reasonForVisit,
        }))
        return
      }
    }

    if (preselectedDeptParam) {
      const dept = getDepartmentBySlug(preselectedDeptParam)
      if (dept) {
        const deptDoctors = getBookingDoctorsByDepartment(dept.name)
        setConfirmedBooking(null)
        setForm((prev) => ({
          ...prev,
          department: dept.name,
          doctorId: deptDoctors[0]?.id ?? '',
          reasonForVisit: preselectedServiceParam || prev.reasonForVisit,
        }))
      }
    }
  }, [preselectedDoctorParam, preselectedDeptParam, preselectedServiceParam])

  const departmentDoctors = useMemo(
    () => getBookingDoctorsByDepartment(form.department),
    [form.department],
  )

  const selectedDoctor = useMemo(
    () => departmentDoctors.find((doc) => doc.id === form.doctorId) ?? null,
    [departmentDoctors, form.doctorId],
  )

  // Live section completion tracking for patient-friendly progress bar
  const stepOneDone = Boolean(form.department && form.doctorId)
  const stepTwoDone = Boolean(form.appointmentDate && form.timeSlot)
  const stepThreeDone = Boolean(
    form.fullName.trim() && form.mobileNumber.trim() && form.age.trim() && form.gender,
  )
  const completedStepsCount = [stepOneDone, stepTwoDone, stepThreeDone].filter(Boolean).length

  const updateField = <K extends keyof AppointmentFormState>(
    field: K,
    value: AppointmentFormState[K],
  ) => {
    setSubmitNotice(null)
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleDepartmentChange = (nextDepartment: string) => {
    const nextDoctors = getBookingDoctorsByDepartment(nextDepartment)
    setSubmitNotice(null)
    setErrors((prev) => ({ ...prev, department: undefined, doctorId: undefined }))
    setForm((prev) => ({
      ...prev,
      department: nextDepartment,
      doctorId: nextDoctors[0]?.id ?? '',
    }))
  }

  const validateForm = (): ValidationErrors => {
    const nextErrors: ValidationErrors = {}
    const trimmedName = form.fullName.trim()
    const digitsOnly = form.mobileNumber.replace(/[^\d]/g, '')
    const parsedAge = Number(form.age)

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter the patient’s full name (at least 2 characters).'
    }

    if (!form.mobileNumber.trim()) {
      nextErrors.mobileNumber = 'Mobile number is required.'
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10-to-15 digit mobile number.'
    }

    if (form.email.trim()) {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      if (!emailValid) {
        nextErrors.email = 'Please enter a valid email address or leave this field blank.'
      }
    }

    if (!form.age.trim()) {
      nextErrors.age = 'Age is required.'
    } else if (!Number.isFinite(parsedAge) || !Number.isInteger(parsedAge) || parsedAge < 0 || parsedAge > 120) {
      nextErrors.age = 'Please enter a valid age between 0 and 120.'
    }

    if (!form.gender) {
      nextErrors.gender = 'Please select a gender option.'
    }

    if (!form.department) {
      nextErrors.department = 'Please select a hospital department.'
    }

    if (!form.doctorId || !selectedDoctor) {
      nextErrors.doctorId = 'Please select a doctor for your consultation.'
    }

    if (!form.appointmentDate) {
      nextErrors.appointmentDate = 'Please choose an appointment date.'
    } else if (form.appointmentDate < todayIso) {
      nextErrors.appointmentDate = 'Past dates cannot be selected. Please pick today or a future date.'
    }

    if (!form.timeSlot) {
      nextErrors.timeSlot = 'Please select one available sample time slot.'
    }

    return nextErrors
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitNotice(null)
    setStorageWarning(null)

    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitNotice('Please review the highlighted fields below before submitting your booking request.')
      const firstErrorKey = Object.keys(validationErrors)[0] as keyof ValidationErrors | undefined
      if (firstErrorKey) {
        const focusTargetId = firstErrorKey === 'timeSlot' ? 'appointmentDate' : firstErrorKey
        window.setTimeout(() => document.getElementById(focusTargetId)?.focus(), 0)
      }
      return
    }

    if (!selectedDoctor) return

    const normalizedMobile = form.mobileNumber.replace(/[^\d+]/g, '')
    const isDuplicate = savedBookings.some(
      (item) =>
        item.mobileNumber.replace(/[^\d+]/g, '') === normalizedMobile &&
        item.doctorId === selectedDoctor.id &&
        item.appointmentDate === form.appointmentDate &&
        item.timeSlot === form.timeSlot,
    )

    if (isDuplicate) {
      setSubmitNotice(
        'A booking request with the same mobile number, doctor, date, and time slot is already saved in this browser.',
      )
      return
    }

    const record: SavedBookingRequest = {
      id: crypto.randomUUID(),
      referenceCode: createReferenceCode('MCH'),
      fullName: form.fullName.trim(),
      mobileNumber: form.mobileNumber.trim(),
      email: form.email.trim() || undefined,
      age: Number(form.age),
      gender: form.gender as GenderOption,
      department: form.department,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialty: selectedDoctor.specialty,
      appointmentDate: form.appointmentDate,
      timeSlot: form.timeSlot,
      appointmentType: 'In-Person Consultation',
      submittedAt: new Date().toISOString(),
      status: 'booking-request-local',
    }

    const updatedList = [record, ...savedBookings]
    const persisted = writeStorage(STORAGE_KEYS.savedInquiries, updatedList)
    if (!persisted) {
      setStorageWarning(
        'Your browser could not save this booking request to LocalStorage (storage may be restricted or full). Please print or note your booking reference below.',
      )
    }
    setSavedBookings(updatedList)
    setConfirmedBooking({
      record,
      reasonForVisit: form.reasonForVisit.trim() || undefined,
    })
    setForm(createInitialFormState(form.department, selectedDoctor.id))
    setErrors({})
  }

  const handleRemoveSaved = (id: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.id !== id))
  }

  const { address } = hospitalConfig

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Appointment Hero */}
      <section className="relative isolate overflow-hidden bg-black print:hidden">
        {!heroFailed && (
          <img
            src={mediaAssets.modernLounge.src}
            alt={mediaAssets.modernLounge.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-[50%_56%] transition-opacity duration-500',
              heroLoaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/58 via-[#0f172a]/22 via-48% to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[
              { label: commonUiCopy.home[language], to: '/' },
              { label: pagesUiCopy.appointments.breadcrumb[language] },
            ]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={30} scaleBoost={0.02}>
            <div className="mt-7 max-w-2xl animate-[fade-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                {pagesUiCopy.appointments.heroTitle[language]}
              </h1>
              <p className="mt-3.5 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                {pagesUiCopy.appointments.heroSub[language]}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                {pagesUiCopy.appointments.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      <Section>
        <Container>
          {confirmedBooking ? (
            /* 6. Booking Confirmation Screen */
            <div className="mx-auto max-w-3xl">
              <Card padding="lg" className="border-brand-accent/30 shadow-[var(--shadow-card)]">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-6">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-brand-accent">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <Badge variant="accent">Booking Request Saved Locally</Badge>
                      <h2 className="mt-2.5 text-2xl font-semibold text-ink-primary sm:text-3xl">
                        Appointment Booking Request Received
                      </h2>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {hospitalConfig.name} · In-Person Consultation Request
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-brand-primary/20 bg-brand-tint/60 px-4 py-3 text-left sm:text-right">
                    <p className="text-[0.68rem] font-semibold tracking-wider text-ink-muted uppercase">
                      Booking Reference
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-brand-primary tabular-nums">
                      {confirmedBooking.record.referenceCode}
                    </p>
                  </div>
                </div>

                {storageWarning && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-ink-primary"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                    <p>{storageWarning}</p>
                  </div>
                )}

                <div
                  role="note"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-brand-primary/20 bg-brand-tint/50 p-4 text-sm text-ink-secondary"
                >
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
                  <p>
                    <strong className="font-semibold text-ink-primary">Important Notice:</strong>{' '}
                    This is a local <strong className="font-semibold">Booking Request</strong>{' '}
                    stored only in your current browser. It has not been automatically transmitted to
                    hospital staff or confirmed against live clinic schedules. Please call reception
                    if you require immediate confirmation.
                  </p>
                </div>

                <dl className="mt-6 grid gap-4 rounded-2xl border border-border-subtle bg-surface-muted/45 p-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">Patient Name</dt>
                    <dd className="mt-1 text-base font-semibold text-ink-primary">
                      {confirmedBooking.record.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">
                      Age / Gender / Mobile
                    </dt>
                    <dd className="mt-1 text-sm text-ink-primary">
                      {confirmedBooking.record.age} yrs · {confirmedBooking.record.gender} ·{' '}
                      <span className="tabular-nums">{confirmedBooking.record.mobileNumber}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">Department</dt>
                    <dd className="mt-1 text-base font-medium text-ink-primary">
                      {confirmedBooking.record.department}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">Doctor</dt>
                    <dd className="mt-1 text-base font-medium text-brand-primary">
                      {confirmedBooking.record.doctorName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">
                      Requested Date & Time
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-ink-primary">
                      {formatReadableDate(confirmedBooking.record.appointmentDate)} ·{' '}
                      {confirmedBooking.record.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">
                      Appointment Type
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink-primary">
                      {confirmedBooking.record.appointmentType}
                    </dd>
                  </div>
                  {confirmedBooking.reasonForVisit && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold text-ink-muted uppercase">
                        Reason for Visit (Displayed for Your Printout Only)
                      </dt>
                      <dd className="mt-1 text-sm text-ink-secondary">
                        {confirmedBooking.reasonForVisit}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3 print:hidden">
                  <Button type="button" size="lg" onClick={() => window.print()}>
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Print Confirmation</span>
                  </Button>
                  <a
                    href={toWhatsAppHref(
                      hospitalConfig.whatsappPhone || hospitalConfig.phone,
                      `Hello ${hospitalConfig.name}, I would like to confirm my appointment booking request.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <ButtonLink to="/" variant="outline" size="lg">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back to Home</span>
                  </ButtonLink>
                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    onClick={() => setConfirmedBooking(null)}
                  >
                    Submit Another Request
                  </Button>
                </div>
              </Card>
            </div>
          ) : (
            /* 2. Appointment Booking Form & Live Summary */
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                {/* Progress Indicator */}
                <Card padding="sm" className="bg-surface-muted/45">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-secondary">
                    <span>Booking Request Progress</span>
                    <span className="font-semibold text-brand-primary">
                      {completedStepsCount} of 3 sections completed
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    <div className="space-y-1.5">
                      <div
                        className={cn(
                          'h-2 rounded-full transition-colors',
                          stepOneDone ? 'bg-brand-accent' : 'bg-brand-primary/30',
                        )}
                      />
                      <p className="text-[0.72rem] font-medium text-ink-primary">
                        1. Department & Doctor
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <div
                        className={cn(
                          'h-2 rounded-full transition-colors',
                          stepTwoDone ? 'bg-brand-accent' : 'bg-border-strong/50',
                        )}
                      />
                      <p className="text-[0.72rem] font-medium text-ink-primary">
                        2. Date & Time Slot
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <div
                        className={cn(
                          'h-2 rounded-full transition-colors',
                          stepThreeDone ? 'bg-brand-accent' : 'bg-border-strong/50',
                        )}
                      />
                      <p className="text-[0.72rem] font-medium text-ink-primary">
                        3. Patient Details
                      </p>
                    </div>
                  </div>
                </Card>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {submitNotice && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-ink-primary"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
                      <p>{submitNotice}</p>
                    </div>
                  )}

                  {/* Section 1: Department & Doctor */}
                  <Card padding="lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] text-brand-accent uppercase">
                          {pagesUiCopy.appointments.step1Label[language]}
                        </p>
                        <h2 className="mt-1 text-xl font-semibold text-ink-primary">
                          {pagesUiCopy.appointments.step1Title[language]}
                        </h2>
                      </div>
                      <Badge variant="brand">In-Person Consultation</Badge>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <Select
                          id="department"
                          name="department"
                          label="Select Department *"
                          value={form.department}
                          onChange={(e) => handleDepartmentChange(e.target.value)}
                          aria-invalid={Boolean(errors.department)}
                          aria-describedby={errors.department ? 'department-error' : undefined}
                        >
                          {hospitalDepartments.map((dept) => (
                            <option key={dept.id} value={dept.name}>
                              {deptTranslations[dept.slug]?.name[language] ?? dept.name}
                            </option>
                          ))}
                        </Select>
                        {errors.department && (
                          <p id="department-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.department}
                          </p>
                        )}
                      </div>

                      <div>
                        <Select
                          id="doctorId"
                          name="doctorId"
                          label="Select Doctor *"
                          value={form.doctorId}
                          onChange={(e) => updateField('doctorId', e.target.value)}
                          aria-invalid={Boolean(errors.doctorId)}
                          aria-describedby={errors.doctorId ? 'doctorId-error' : undefined}
                        >
                          {departmentDoctors.length === 0 ? (
                            <option value="">No doctors listed for this department</option>
                          ) : (
                            departmentDoctors.map((doc) => (
                              <option key={doc.id} value={doc.id}>
                                {doc.name}
                              </option>
                            ))
                          )}
                        </Select>
                        {errors.doctorId && (
                          <p id="doctorId-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.doctorId}
                          </p>
                        )}
                      </div>
                    </div>

                    {selectedDoctor && (
                      <div className="mt-5 rounded-2xl border border-brand-primary/15 bg-brand-tint/45 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <Stethoscope className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                            <span className="text-sm font-semibold text-ink-primary">
                              {selectedDoctor.name}
                            </span>
                          </div>
                          <Badge variant="accent" className="text-[0.68rem]">
                            {selectedDoctor.specialty}
                          </Badge>
                        </div>
                        <p className="mt-2 text-xs font-medium text-ink-muted">
                          Available Consultation Timings:
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-ink-secondary">
                          {selectedDoctor.sampleTimings.map((timing) => (
                            <li key={timing} className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                              <span>{timing}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Card>

                  {/* Section 2: Date & Time Selection */}
                  <Card padding="lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] text-brand-accent uppercase">
                          {pagesUiCopy.appointments.step2Label[language]}
                        </p>
                        <h2 className="mt-1 text-xl font-semibold text-ink-primary">
                          {pagesUiCopy.appointments.step2Title[language]}
                        </h2>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-6 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <Input
                          id="appointmentDate"
                          name="appointmentDate"
                          label="Appointment Date *"
                          type="date"
                          min={todayIso}
                          value={form.appointmentDate}
                          onChange={(e) => updateField('appointmentDate', e.target.value)}
                          aria-invalid={Boolean(errors.appointmentDate)}
                          aria-describedby={errors.appointmentDate ? 'appointmentDate-error' : undefined}
                        />
                        {errors.appointmentDate && (
                          <p id="appointmentDate-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.appointmentDate}
                          </p>
                        )}
                        <p className="mt-2 text-xs text-ink-muted">
                          Only today or upcoming dates are available.
                        </p>
                      </div>

                      <div className="sm:col-span-7">
                        <p className="mb-2 text-sm font-medium text-ink-primary">
                          Available Time Slot *
                        </p>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {SAMPLE_TIME_SLOTS.map((slot) => {
                            const selected = form.timeSlot === slot
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => updateField('timeSlot', slot)}
                                aria-pressed={selected}
                                className={cn(
                                  'min-h-[44px] rounded-xl border px-2.5 text-xs font-medium transition-colors cursor-pointer tabular-nums',
                                  selected
                                    ? 'border-brand-primary bg-brand-primary text-white shadow-sm dark:text-slate-950'
                                    : 'border-border-strong bg-surface text-ink-primary hover:border-brand-primary/50 hover:bg-brand-tint/40',
                                )}
                              >
                                {slot}
                              </button>
                            )
                          })}
                        </div>
                        {errors.timeSlot && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.timeSlot}
                          </p>
                        )}
                      </div>
                    </div>

                    {(form.appointmentDate || form.timeSlot) && (
                      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-3 text-sm">
                        <Calendar className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                        <span className="text-ink-secondary">Selected schedule:</span>
                        <strong className="font-semibold text-ink-primary">
                          {form.appointmentDate
                            ? formatReadableDate(form.appointmentDate)
                            : 'Choose date'}{' '}
                          {form.timeSlot ? `at ${form.timeSlot}` : ''}
                        </strong>
                      </div>
                    )}
                  </Card>

                  {/* Section 3: Patient Details */}
                  <Card padding="lg">
                    <div className="border-b border-border-subtle pb-4">
                      <p className="text-xs font-semibold tracking-[0.12em] text-brand-accent uppercase">
                        Step 3
                      </p>
                      <h2 className="mt-1 text-xl font-semibold text-ink-primary">
                        Patient Details
                      </h2>
                    </div>

                    <div className="mt-5 space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <Input
                            id="fullName"
                            name="fullName"
                            autoComplete="name"
                            label="Full Name *"
                            placeholder="Enter patient’s full name…"
                            required
                            value={form.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          />
                          {errors.fullName && (
                            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <Input
                            id="mobileNumber"
                            name="mobileNumber"
                            autoComplete="tel"
                            inputMode="tel"
                            label="Mobile Number *"
                            type="tel"
                            placeholder="+91 98000 00000…"
                            required
                            value={form.mobileNumber}
                            onChange={(e) => updateField('mobileNumber', e.target.value)}
                            aria-invalid={Boolean(errors.mobileNumber)}
                            aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
                          />
                          {errors.mobileNumber && (
                            <p id="mobileNumber-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                              {errors.mobileNumber}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-3">
                        <div className="sm:col-span-1">
                          <Input
                            id="age"
                            name="age"
                            autoComplete="off"
                            inputMode="numeric"
                            label="Age *"
                            type="number"
                            min={0}
                            max={120}
                            placeholder="e.g. 34"
                            required
                            value={form.age}
                            onChange={(e) => updateField('age', e.target.value)}
                            aria-invalid={Boolean(errors.age)}
                            aria-describedby={errors.age ? 'age-error' : undefined}
                          />
                          {errors.age && (
                            <p id="age-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.age}</p>
                          )}
                        </div>

                        <div className="sm:col-span-1">
                          <Select
                            id="gender"
                            name="gender"
                            autoComplete="sex"
                            label="Gender *"
                            value={form.gender}
                            onChange={(e) =>
                              updateField('gender', e.target.value as GenderOption | '')
                            }
                            aria-invalid={Boolean(errors.gender)}
                            aria-describedby={errors.gender ? 'gender-error' : undefined}
                          >
                            <option value="">Select gender</option>
                            {GENDER_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </Select>
                          {errors.gender && (
                            <p id="gender-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                              {errors.gender}
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-1">
                          <Input
                            id="email"
                            name="email"
                            autoComplete="email"
                            spellCheck={false}
                            label="Email Address"
                            hint="Optional"
                            type="email"
                            placeholder="name@example.com…"
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                          />
                          {errors.email && (
                            <p id="email-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Textarea
                          id="reasonForVisit"
                          name="reasonForVisit"
                          autoComplete="off"
                          label="Short Reason for Visit"
                          hint="Optional · Not saved to browser storage"
                          placeholder="Brief note for your printout (avoid sharing detailed medical records here)…"
                          value={form.reasonForVisit}
                          onChange={(e) => updateField('reasonForVisit', e.target.value)}
                        />
                      </div>

                      {/* Privacy Notice */}
                      <div className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-muted/60 p-4 text-xs leading-relaxed text-ink-secondary">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                          aria-hidden="true"
                        />
                        <p>
                          <strong className="font-semibold text-ink-primary">Privacy Notice:</strong>{' '}
                          This form saves your basic booking request locally in your browser’s
                          LocalStorage only so it stays visible after refresh. No data is sent to
                          hospital staff or synced across devices, and optional visit reasons are
                          not stored in LocalStorage.
                        </p>
                      </div>

                      <div className="pt-2">
                        <Button type="submit" size="lg" className="w-full sm:w-auto">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          <span>{pagesUiCopy.appointments.submitBtn[language]}</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </form>
              </div>

              {/* Right Column: Live Selection Summary + Saved Requests */}
              <div className="space-y-6 lg:col-span-4">
                <Card className="border-brand-primary/20 bg-brand-tint/30">
                  <h2 className="text-base font-semibold text-ink-primary">
                    Your Selected Summary
                  </h2>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between gap-3 border-b border-border-subtle pb-2.5">
                      <dt className="text-ink-muted">Hospital</dt>
                      <dd className="text-right font-medium text-ink-primary">
                        {hospitalConfig.shortName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-border-subtle pb-2.5">
                      <dt className="text-ink-muted">Type</dt>
                      <dd className="text-right font-medium text-ink-primary">
                        In-Person Consultation
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-border-subtle pb-2.5">
                      <dt className="text-ink-muted">Department</dt>
                      <dd className="text-right font-medium text-ink-primary">
                        {form.department || '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-border-subtle pb-2.5">
                      <dt className="text-ink-muted">Doctor</dt>
                      <dd className="text-right font-medium text-brand-primary">
                        {selectedDoctor?.name ?? '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-border-subtle pb-2.5">
                      <dt className="text-ink-muted">Date</dt>
                      <dd className="text-right font-medium text-ink-primary">
                        {form.appointmentDate ? formatReadableDate(form.appointmentDate) : '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">Time Slot</dt>
                      <dd className="text-right font-medium text-ink-primary tabular-nums">
                        {form.timeSlot || '—'}
                      </dd>
                    </div>
                  </dl>
                </Card>

                <Card className="bg-surface-muted/55">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                      <Database className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-base font-semibold text-ink-primary">
                        Saved Browser Requests ({savedBookings.length})
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        Stored locally in this browser only (`hospital.appointments.saved_inquiries`).
                        Not transmitted to hospital staff.
                      </p>
                    </div>
                  </div>

                  {savedBookings.length === 0 ? (
                    <p className="mt-5 rounded-xl border border-dashed border-border-strong bg-surface p-5 text-center text-xs text-ink-muted">
                      No saved booking requests yet. Submit the form to create a local booking
                      reference.
                    </p>
                  ) : (
                    <ul className="mt-5 space-y-3">
                      {savedBookings.map((booking) => (
                        <li
                          key={booking.id}
                          className="rounded-xl border border-border-subtle bg-surface p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-ink-primary">
                                {booking.fullName}
                              </p>
                              <p className="mt-0.5 text-xs font-medium text-brand-primary tabular-nums">
                                {booking.referenceCode}
                              </p>
                              <p className="mt-0.5 text-xs text-ink-muted">
                                {booking.doctorName}
                              </p>
                              <p className="mt-0.5 text-xs text-ink-secondary">
                                {formatReadableDate(booking.appointmentDate)} · {booking.timeSlot}
                              </p>
                              <p className="mt-0.5 text-[0.7rem] text-ink-muted">
                                Saved {formatTimestamp(booking.submittedAt)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveSaved(booking.id)}
                              aria-label={`Remove booking request ${booking.referenceCode}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            <Badge variant="brand">{booking.department}</Badge>
                            <Badge variant="neutral">Local Booking Request</Badge>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </div>
            </div>
          )}

          {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — Contact Support Below Booking Form */}
          <Card
            padding="lg"
            className="mt-12 border-[#9fd9b6] bg-gradient-to-br from-[#eef9f2] via-[#e5f6ec] to-[#d9f0e2] print:hidden dark:border-border-strong dark:from-[#0e0e0e] dark:to-[#050505]"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-brand-accent uppercase">
                  Appointment Desk Support
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-ink-primary">
                  Need Help? Contact Our Hospital
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  If you need assistance selecting a department or prefer scheduling over the phone,
                  reach our hospital reception desk directly.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-secondary">
                  <span className="inline-flex items-center gap-2">
                    <PhoneCall className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                    <strong className="font-medium text-ink-primary tabular-nums">
                      {hospitalConfig.phone}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                    <span>
                      {address.street}, {address.city}, {address.state}
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <a
                  href={toWhatsAppHref(
                    hospitalConfig.whatsappPhone || hospitalConfig.phone,
                    `Hello ${hospitalConfig.name}, I need assistance booking an appointment.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={toTelHref(hospitalConfig.phone)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-primary-hover dark:text-black"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <ButtonLink to="/contact" variant="outline" size="lg">
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Page</span>
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  )
}
