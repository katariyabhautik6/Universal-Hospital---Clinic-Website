import { useState, type FormEvent } from 'react'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  PhoneCall,
  Send,
  Trash2,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Input, Select, Textarea } from '@/components/ui/Input'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import { complaintCategoriesList } from '@/config/maharashtraGuidelines.config'
import { mediaAssets } from '@/config/media.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { SavedContactMessage } from '@/types/hospital.types'
import type { LocalizedText } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import {
  createReferenceCode,
  formatTimestamp,
  toMailHref,
  toTelHref,
} from '@/utilities/storage'
import { STORAGE_KEYS, writeStorage } from '@/utilities/storage'

interface ContactFormState {
  inquiryType: 'general' | 'complaint'
  complaintCategory: string
  fullName: string
  mobileNumber: string
  email: string
  subject: string
  message: string
}

interface ContactFormErrors {
  complaintCategory?: string
  fullName?: string
  mobileNumber?: string
  email?: string
  subject?: string
  message?: string
}

const emptyContactForm: ContactFormState = {
  inquiryType: 'general',
  complaintCategory: '',
  fullName: '',
  mobileNumber: '',
  email: '',
  subject: '',
  message: '',
}

const contactCopy: Record<'grievanceHeading', LocalizedText> = {
  grievanceHeading: {
    en: 'Inquiry & Patient Complaint / Grievance Form',
    mr: 'चौकशी व रुग्ण तक्रार निवारण अर्ज',
    hi: 'पूछताछ और रोगी शिकायत निवारण फॉर्म',
  },
}

export function ContactPage() {
  useDocumentTitle(
    'Contact, Emergency & Grievances',
    `Contact ${hospitalConfig.name} for 24/7 emergency assistance, 108 EMS info, patient complaints/grievance desk, campus hours, and directions.`,
  )

  const { language } = useGuidelineLanguage()
  const { address, hours, compliance } = hospitalConfig
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)

  const [form, setForm] = useState<ContactFormState>(emptyContactForm)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [savedMessages, setSavedMessages] = useLocalStorage<SavedContactMessage[]>(
    STORAGE_KEYS.contactMessages,
    [],
  )
  const [successCode, setSuccessCode] = useState<string | null>(null)
  const [lastSavedType, setLastSavedType] = useState<'general' | 'complaint'>('general')
  const [storageWarning, setStorageWarning] = useState<string | null>(null)

  const mapQuery = encodeURIComponent(
    `${hospitalConfig.name}, ${address.city}, ${address.state}, ${address.country}`,
  )
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`

  const updateField = <K extends keyof ContactFormState>(field: K, value: ContactFormState[K]) => {
    setSuccessCode(null)
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const validate = (): ContactFormErrors => {
    const next: ContactFormErrors = {}
    const digits = form.mobileNumber.replace(/[^\d]/g, '')

    if (form.inquiryType === 'complaint' && !form.complaintCategory) {
      next.complaintCategory = 'Please select a complaint category.'
    }
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }
    if (!form.mobileNumber.trim()) {
      next.mobileNumber = 'Mobile number is required.'
    } else if (digits.length < 10 || digits.length > 15) {
      next.mobileNumber = 'Please enter a valid 10-to-15 digit mobile number.'
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter details of at least 10 characters.'
    }
    return next
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStorageWarning(null)
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      const fieldIdMap: Record<keyof ContactFormErrors, string> = {
        complaintCategory: 'complaintCategory',
        fullName: 'contactFullName',
        mobileNumber: 'contactMobile',
        email: 'contactEmail',
        subject: 'contactSubject',
        message: 'contactMessage',
      }
      const firstKey = Object.keys(validationErrors)[0] as keyof ContactFormErrors | undefined
      if (firstKey) {
        window.setTimeout(() => document.getElementById(fieldIdMap[firstKey])?.focus(), 0)
      }
      return
    }

    const prefix = form.inquiryType === 'complaint' ? 'GRV' : 'MSG'
    const refCode = createReferenceCode(prefix)
    const entry: SavedContactMessage = {
      id: crypto.randomUUID(),
      referenceCode: refCode,
      inquiryType: form.inquiryType,
      complaintCategory:
        form.inquiryType === 'complaint' ? form.complaintCategory : undefined,
      fullName: form.fullName.trim(),
      mobileNumber: form.mobileNumber.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
      status: 'saved-locally',
    }

    const updated = [entry, ...savedMessages]
    const savedOk = writeStorage(STORAGE_KEYS.contactMessages, updated)
    if (!savedOk) {
      setStorageWarning(
        'Your browser prevented saving to LocalStorage. Note your reference code before leaving.',
      )
    }
    setSavedMessages(updated)
    setLastSavedType(form.inquiryType)
    setSuccessCode(refCode)
    setForm({ ...emptyContactForm, inquiryType: form.inquiryType })
    setErrors({})
  }

  const handleDeleteMessage = (id: string) => {
    setSavedMessages((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Contact Hero + Light Kesari Cards */}
      <section className="relative isolate overflow-hidden bg-black">
        {!heroFailed && (
          <img
            src={mediaAssets.campusEmergencyWing.src}
            alt={mediaAssets.campusEmergencyWing.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-[50%_48%] transition-opacity duration-500',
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
            items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={32} scaleBoost={0.02}>
            <div className="mt-8 max-w-2xl animate-[fade-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                Contact Our Hospital
              </h1>
              <p className="mt-4 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                We Are Here to Help You
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                Reach {hospitalConfig.name} for outpatient scheduling, 24/7 emergency guidance,
                campus directions, and patient grievance redressal.
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* Contact Information Cards (Light Kesari fading to Crisp White) */}
      <Section spacing="compact" tone="kesari">
        <Container className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delayMs={0} direction="up" className="flex">
              <Card className="flex-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-tint text-brand-accent">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-ink-primary">
                  Hospital Phone Number
                </h2>
                <dl className="mt-3 space-y-2 text-sm text-ink-secondary">
                  <div>
                    <dt className="text-xs text-ink-muted">Reception Desk</dt>
                    <dd>
                      <a
                        href={toTelHref(hospitalConfig.phone)}
                        className="font-medium text-ink-primary tabular-nums hover:text-brand-primary"
                      >
                        {hospitalConfig.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">24/7 Emergency</dt>
                    <dd>
                      <a
                        href={toTelHref(hospitalConfig.emergencyPhone)}
                        className="font-medium text-brand-accent tabular-nums hover:underline"
                      >
                        {hospitalConfig.emergencyPhone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </Card>
            </Reveal>

            <Reveal delayMs={70} direction="up" className="flex">
              <Card className="flex-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-ink-primary">Email & Grievance</h2>
                <a
                  href={toMailHref(hospitalConfig.email)}
                  className="mt-3 inline-block break-all text-sm font-medium text-brand-primary hover:underline"
                >
                  {hospitalConfig.email}
                </a>
                <p className="mt-2 text-xs text-ink-muted">
                  Grievance Officer ({compliance.grievanceOfficer.phone}):{' '}
                  <a
                    href={toMailHref(compliance.grievanceOfficer.email)}
                    className="break-all hover:text-brand-primary"
                  >
                    {compliance.grievanceOfficer.email}
                  </a>
                </p>
              </Card>
            </Reveal>

            <Reveal delayMs={140} direction="up" className="flex">
              <Card className="flex-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-tint text-brand-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-ink-primary">Hospital Address</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {address.street}
                  <br />
                  {address.district}, {address.city}
                  <br />
                  {address.state} {address.postalCode}, {address.country}
                </p>
              </Card>
            </Reveal>

            <Reveal delayMs={210} direction="up" className="flex">
              <Card className="flex-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-ink-primary">Working Hours</h2>
                <dl className="mt-3 space-y-1.5 text-xs text-ink-secondary">
                  <div>
                    <dt className="text-ink-muted">Emergency</dt>
                    <dd className="font-medium text-ink-primary">{hours.emergency}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Outpatient OPD</dt>
                    <dd>{hours.outpatient}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Visiting</dt>
                    <dd>{hours.visiting}</dd>
                  </div>
                </dl>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* BAND 2 (MIDDLE 1/3): CRISP WHITE — Contact & Patient Complaint/Grievance Form */}
      <Section id="grievance" tone="default" className="scroll-mt-24">
        <Container>
          <Reveal direction="up">
            <div className="grid gap-8 lg:grid-cols-12">
            <Card padding="lg" className="bg-surface lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-semibold text-ink-primary">
                    {contactCopy.grievanceHeading[language]}
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Choose General Inquiry or Patient Complaint / Grievance below.
                  </p>
                </div>
              </div>

              {successCode && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-brand-accent/25 bg-accent-tint p-4 text-sm text-ink-primary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      {lastSavedType === 'complaint'
                        ? `Complaint draft saved locally in your browser (${successCode}) — Not submitted to hospital staff`
                        : `Inquiry draft saved locally in your browser (${successCode}) — Not delivered to hospital staff`}
                    </p>
                    <p className="mt-1 text-xs text-ink-secondary">
                      This browser-only draft confirms form validation without an active server. To
                      file a real complaint right now, call the Grievance Officer directly or use
                      the Reception Complaint Register.
                    </p>
                  </div>
                </div>
              )}

              {storageWarning && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-ink-primary"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <p>{storageWarning}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Inquiry Type Switcher */}
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select submission type">
                  <button
                    type="button"
                    aria-pressed={form.inquiryType === 'general'}
                    onClick={() => updateField('inquiryType', 'general')}
                    className={cn(
                      'rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                      form.inquiryType === 'general'
                        ? 'border-brand-primary bg-brand-primary text-white dark:text-black'
                        : 'border-border-strong bg-surface text-ink-secondary hover:border-brand-primary/40',
                    )}
                  >
                    General Inquiry
                  </button>
                  <button
                    type="button"
                    aria-pressed={form.inquiryType === 'complaint'}
                    onClick={() => updateField('inquiryType', 'complaint')}
                    className={cn(
                      'rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                      form.inquiryType === 'complaint'
                        ? 'border-brand-accent bg-brand-accent text-white'
                        : 'border-border-strong bg-surface text-ink-secondary hover:border-brand-accent/50',
                    )}
                  >
                    Patient Complaint / Grievance
                  </button>
                </div>

                {form.inquiryType === 'complaint' && (
                  <div>
                    <Select
                      id="complaintCategory"
                      name="complaintCategory"
                      label="Complaint Category *"
                      value={form.complaintCategory}
                      onChange={(e) => updateField('complaintCategory', e.target.value)}
                      aria-invalid={Boolean(errors.complaintCategory)}
                      aria-describedby={errors.complaintCategory ? 'complaintCategory-error' : undefined}
                    >
                      <option value="">Select complaint category…</option>
                      {complaintCategoriesList.map((cat) => (
                        <option key={cat.id} value={cat.label.en}>
                          {cat.label[language]}
                        </option>
                      ))}
                    </Select>
                    {errors.complaintCategory && (
                      <p id="complaintCategory-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.complaintCategory}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Input
                      id="contactFullName"
                      name="fullName"
                      autoComplete="name"
                      label="Full Name *"
                      placeholder="Your full name…"
                      required
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contactFullName-error' : undefined}
                    />
                    {errors.fullName && (
                      <p id="contactFullName-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      id="contactMobile"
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
                      aria-describedby={errors.mobileNumber ? 'contactMobile-error' : undefined}
                    />
                    {errors.mobileNumber && (
                      <p id="contactMobile-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Input
                      id="contactEmail"
                      name="email"
                      autoComplete="email"
                      spellCheck={false}
                      label="Email *"
                      type="email"
                      placeholder="name@example.com…"
                      required
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contactEmail-error' : undefined}
                    />
                    {errors.email && (
                      <p id="contactEmail-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      id="contactSubject"
                      name="subject"
                      autoComplete="off"
                      label="Subject *"
                      placeholder={
                        form.inquiryType === 'complaint'
                          ? 'Brief summary of your concern…'
                          : 'e.g. Appointment inquiry…'
                      }
                      required
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contactSubject-error' : undefined}
                    />
                    {errors.subject && (
                      <p id="contactSubject-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Textarea
                    id="contactMessage"
                    name="message"
                    autoComplete="off"
                    label={
                      form.inquiryType === 'complaint'
                        ? 'Complaint Details (Avoid sensitive medical reports) *'
                        : 'Message *'
                    }
                    placeholder="Write your inquiry or grievance details clearly…"
                    required
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contactMessage-error' : undefined}
                  />
                  {errors.message && (
                    <p id="contactMessage-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" size="lg">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {form.inquiryType === 'complaint'
                      ? 'Save Complaint Draft Locally'
                      : 'Save Inquiry Draft Locally'}
                  </span>
                </Button>
              </form>
            </Card>

            {/* Saved Contact Messages */}
            <Card className="bg-surface lg:col-span-5">
              <h3 className="text-base font-semibold text-ink-primary">
                Saved Local Drafts ({savedMessages.length})
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Persists locally in this browser (`hospital.contact.saved_messages`) for reference
                only until an authenticated backend API is connected.
              </p>

              {savedMessages.length === 0 ? (
                <p className="mt-6 rounded-xl border border-dashed border-border-strong bg-surface-muted/40 p-6 text-center text-xs text-ink-muted">
                  No local contact or grievance drafts saved yet.
                </p>
              ) : (
                <ul className="mt-5 space-y-3">
                  {savedMessages.map((msg) => (
                    <li
                      key={msg.id}
                      className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {msg.inquiryType === 'complaint' && (
                              <Badge variant="gold" className="px-2 py-0.5 text-[0.65rem]">
                                {msg.complaintCategory ?? 'Complaint'}
                              </Badge>
                            )}
                            <p className="truncate text-sm font-semibold text-ink-primary">
                              {msg.subject}
                            </p>
                          </div>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {msg.fullName} · {msg.referenceCode} · {formatTimestamp(msg.submittedAt)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          aria-label={`Delete message ${msg.referenceCode}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-surface hover:text-ink-primary cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-ink-secondary">{msg.message}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
          </Reveal>
        </Container>
      </Section>

      {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — Hospital Location & Google Maps Embed */}
      <Section id="location" tone="green">
        <Container>
          <SectionHeader
            title="Find Our Hospital"
            description="View our hospital campus address and directions below."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5 flex">
              <Card padding="lg" className="flex w-full flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-ink-primary">
                    {hospitalConfig.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {address.street}
                    <br />
                    {address.district}, {address.city}
                    <br />
                    {address.state} {address.postalCode}, {address.country}
                  </p>
                  <p className="mt-4 text-xs text-ink-muted">
                    Reception: <span className="tabular-nums">{hospitalConfig.phone}</span> ·
                    Emergency: <span className="tabular-nums">{hospitalConfig.emergencyPhone}</span>
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={hospitalConfig.mapSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-primary-hover dark:text-black"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={toTelHref(hospitalConfig.phone)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-5 text-sm font-medium text-ink-primary transition-colors hover:border-brand-primary/40 hover:bg-surface-muted"
                  >
                    <PhoneCall className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </Card>
            </Reveal>

            <Reveal direction="right" delayMs={80} className="lg:col-span-7">
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted shadow-[var(--shadow-card)]">
                <iframe
                  title={`Map showing configurable location query for ${hospitalConfig.name}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[320px] w-full border-0 sm:h-[380px]"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
