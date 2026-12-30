import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, FileCheck2, Search, Stethoscope, UserRound, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { hospitalDepartments } from '@/config/departments.config'
import { hospitalDoctors } from '@/config/doctors.config'
import { primaryNavigation } from '@/config/navigation.config'
import { hospitalSurgeries, hospitalTreatments } from '@/config/treatmentBilling.config'

interface SearchResultItem {
  id: string
  category: 'Page' | 'Service' | 'Doctor' | 'Compliance'
  title: string
  subtitle: string
  to: string
  keywords: string
}

export interface QuickSearchModalProps {
  open: boolean
  onClose: () => void
}

const categoryIcons = {
  Page: ArrowRight,
  Service: Stethoscope,
  Doctor: UserRound,
  Compliance: FileCheck2,
}

export function QuickSearchModal({ open, onClose }: QuickSearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  const searchIndex = useMemo<SearchResultItem[]>(() => {
    const pages: SearchResultItem[] = primaryNavigation.map((item) => ({
      id: `page-${item.to}`,
      category: 'Page',
      title: item.label,
      subtitle: `Navigate to ${item.label}`,
      to: item.to,
      keywords: item.label.toLowerCase(),
    }))

    const services: SearchResultItem[] = hospitalDepartments.map((dept) => ({
      id: `dept-${dept.id}`,
      category: 'Service',
      title: dept.name,
      subtitle: dept.shortDescription,
      to: `/departments/${dept.slug}`,
      keywords: `${dept.name} ${dept.shortDescription} ${dept.keyTreatments.join(' ')}`.toLowerCase(),
    }))

    const doctors: SearchResultItem[] = hospitalDoctors.map((doc) => ({
      id: `doc-${doc.id}`,
      category: 'Doctor',
      title: doc.name,
      subtitle: `${doc.specialty} · ${doc.credentials}`,
      to: `/doctors/${doc.id}`,
      keywords: `${doc.name} ${doc.specialty} ${doc.role} ${doc.department} ${doc.credentials} ${doc.languages.join(' ')}`.toLowerCase(),
    }))

    const treatments: SearchResultItem[] = hospitalTreatments.map((tr) => ({
      id: `treat-${tr.slug}`,
      category: 'Service',
      title: tr.name.en,
      subtitle: `${tr.departmentName.en} · Treatment Guide`,
      to: `/treatments/${tr.slug}`,
      keywords: `${tr.name.en} ${tr.departmentName.en} treatment ${tr.whatIsIt.en}`.toLowerCase(),
    }))

    const surgeries: SearchResultItem[] = hospitalSurgeries.map((surg) => ({
      id: `surg-${surg.slug}`,
      category: 'Service',
      title: surg.name.en,
      subtitle: `${surg.specialtyName.en} · ${surg.category}`,
      to: `/surgeries/${surg.slug}`,
      keywords: `${surg.name.en} ${surg.specialtyName.en} ${surg.category} surgery operation`.toLowerCase(),
    }))

    const compliance: SearchResultItem[] = [
      {
        id: 'compliance-reg',
        category: 'Compliance',
        title: 'Registration & Hospital Disclosures',
        subtitle: 'Registration authority, bed capacity & Maharashtra compliance placeholders',
        to: '/compliance',
        keywords: 'registration compliance maharashtra nursing home clinical establishment certificate',
      },
      {
        id: 'official-rates',
        category: 'Compliance',
        title: 'Official Rate Card (मराठी · हिंदी · English)',
        subtitle: 'Itemized OPD, ECG, CBC, X-Ray, MRI & ward rates in 3 languages',
        to: '/rates',
        keywords: 'official rate card rates cbc x-ray ecg ward fees marathi hindi english',
      },
      {
        id: 'dept-tariffs',
        category: 'Service',
        title: 'Department Fee Schedules (18 Specialties)',
        subtitle: 'Consultation, diagnostic, ICU & procedure fee heads per hospital department',
        to: '/departments#departments-grid',
        keywords: 'rate card tariff charges fees price list department opd icu surgery',
      },
      {
        id: 'admission-discharge',
        category: 'Page',
        title: 'Admission, 14-Step Surgery Workflow & Insurance',
        subtitle: 'Hospitalisation stages, discharge summary, TPA & cashless guidelines',
        to: '/admission-discharge',
        keywords: 'admission discharge workflow insurance tpa cashless ot operation theatre',
      },
      {
        id: 'compliance-grievance',
        category: 'Compliance',
        title: 'Patient Rights & Grievance Officer',
        subtitle: 'Dedicated contact for feedback and patient assistance',
        to: '/compliance#grievance',
        keywords: 'grievance complaint patient rights officer help',
      },
      {
        id: 'patient-info',
        category: 'Page',
        title: 'Patient Information & 11 Rights',
        subtitle: 'Patient rights, medical records, visiting guidelines, safety & FAQs',
        to: '/patient-information',
        keywords: 'patient information faq documents visiting guidelines preparation safety rights',
      },
      {
        id: 'appointments',
        category: 'Page',
        title: 'Book Appointment',
        subtitle: 'Prepare an online OPD or diagnostic visit request',
        to: '/appointments',
        keywords: 'book appointment schedule visit opd consultation',
      },
    ]

    return [
      ...compliance.slice(4),
      ...doctors,
      ...treatments,
      ...surgeries,
      ...services,
      ...compliance.slice(0, 4),
      ...pages,
    ]
  }, [])

  const filteredResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return searchIndex.slice(0, 7)
    return searchIndex.filter((item) => item.keywords.includes(trimmed))
  }, [query, searchIndex])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setQuery('')
    window.setTimeout(() => inputRef.current?.focus(), 0)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const handleSelect = (to: string) => {
    onClose()
    navigate(to)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Search hospital website"
    >
      <div
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface shadow-[var(--shadow-elevated)]">
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5 focus-within:bg-surface-muted/35">
          <Search className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            name="siteSearch"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search doctors, services, rate card, or disclosures…"
            aria-label="Search doctors, services, rate card, or disclosures"
            className="w-full rounded-md bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus-visible:ring-2 focus-visible:ring-brand-primary/35 focus-visible:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto overscroll-contain p-2">
          {filteredResults.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-ink-muted">
              No matching pages, doctors, or services found for “{query.trim()}”.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filteredResults.map((item) => {
                const Icon = categoryIcons[item.category]
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.to)}
                      className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface-muted cursor-pointer"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium text-ink-primary">
                            {item.title}
                          </span>
                          <span className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-xs font-medium text-ink-muted">
                            {item.category}
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-ink-secondary">
                          {item.subtitle}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle bg-surface-muted/50 px-4 py-2 text-xs text-ink-muted">
          <span>Quick navigation across doctors, services & compliance info</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  )
}
