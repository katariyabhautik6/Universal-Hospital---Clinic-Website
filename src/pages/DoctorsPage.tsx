import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  Calendar,
  GraduationCap,
  Languages,
  PhoneCall,
  RotateCcw,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { DoctorCard } from '@/components/doctors/DoctorCard'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import {
  doctorSpecialties,
  featuredDoctor,
  hospitalDoctors,
  medicalTeamDoctors,
} from '@/config/doctors.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { DoctorSpecialty } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'

type ExperienceSortOrder = 'default' | 'desc' | 'asc'

export function DoctorsPage() {
  useDocumentTitle(
    'Our Doctors',
    `Meet the experienced doctors and medical specialists at ${hospitalConfig.name}. Browse specialties, profiles, and book appointments.`,
  )

  const location = useLocation()
  const { language } = useGuidelineLanguage()
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState<'all' | DoctorSpecialty>('all')
  const [sortOrder, setSortOrder] = useState<ExperienceSortOrder>('default')

  // Support deep links like /doctors#dr-arjun-nair from HomePage
  useEffect(() => {
    if (!location.hash) return
    const targetId = location.hash.slice(1)
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedSpecialty !== 'all' || sortOrder !== 'default'

  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    // Unfiltered view shows the 6 distinct specialty doctors so no portrait repeats
    // with the Featured Doctor section; searching by name searches all hospital doctors.
    const basePool = query.length > 0 ? hospitalDoctors : medicalTeamDoctors

    const matching = basePool.filter((doctor) => {
      const matchesSpecialty =
        selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty
      const matchesName =
        query.length === 0 ||
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialty.toLowerCase().includes(query) ||
        doctor.department.toLowerCase().includes(query)

      return matchesSpecialty && matchesName
    })

    if (sortOrder === 'desc') {
      return [...matching].sort((a, b) => b.experienceYears - a.experienceYears)
    }
    if (sortOrder === 'asc') {
      return [...matching].sort((a, b) => a.experienceYears - b.experienceYears)
    }
    return matching
  }, [searchQuery, selectedSpecialty, sortOrder])

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedSpecialty('all')
    setSortOrder('default')
  }

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Doctors Hero + Light Kesari Intro */}
      <section className="relative isolate overflow-hidden bg-black">
        {!heroFailed && (
          <img
            src={mediaAssets.doctorsTeamHero.src}
            alt={mediaAssets.doctorsTeamHero.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-[50%_24%] transition-opacity duration-500',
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
              { label: pagesUiCopy.doctors.breadcrumb[language] },
            ]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={32} scaleBoost={0.02}>
            <div className="mt-8 max-w-2xl animate-[fade-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                {pagesUiCopy.doctors.heroTitle[language]}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                {pagesUiCopy.doctors.heroSub[language]}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                {pagesUiCopy.doctors.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* 2. Doctors Introduction (Light Kesari Continuation) */}
      <Section spacing="compact" tone="kesari">
        <Container>
          <Reveal direction="up">
            <div className="grid items-center gap-8 rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted/45 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold text-ink-primary sm:text-3xl leading-[1.18]">
                {pagesUiCopy.doctors.philosophyTitle[language]}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                At {hospitalConfig.name}, our specialists collaborate under one roof across
                cardiology, orthopedics, neurology, pediatrics, dermatology, and internal medicine —
                providing clear guidance in English, Marathi, and Hindi.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">Multispecialty Care</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Coordinated referrals across six core outpatient & inpatient departments.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-brand-accent">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">Verified Standards</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Structured fields ready for state medical council registration numbers.
                  </p>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3. Featured Doctor Section */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            title={pagesUiCopy.doctors.featuredTitle[language]}
            description={pagesUiCopy.doctors.featuredDesc[language]}
          />

          <Reveal direction="scale" delayMs={60}>
            <Card
              id={featuredDoctor.id}
              padding="none"
              className="mt-10 overflow-hidden bg-surface shadow-[var(--shadow-card)]"
            >
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Portrait */}
              <div className="relative bg-surface-muted lg:col-span-5">
                <SmartImage
                  asset={mediaAssets[featuredDoctor.imageKey]}
                  priority
                  fallbackLabel={`Portrait unavailable · ${featuredDoctor.name}`}
                  className="h-full min-h-[280px] sm:min-h-[340px]"
                  imageClassName="transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                      <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{featuredDoctor.specialty}</span>
                    </Badge>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold text-ink-primary sm:text-3xl">
                    {featuredDoctor.name}
                  </h3>
                  <p className="mt-1 text-base font-medium text-brand-primary">
                    {featuredDoctor.role}
                  </p>

                  <div className="mt-5 grid gap-3 rounded-2xl border border-border-subtle bg-surface-muted/50 p-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase">
                          Qualifications
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink-primary">
                          {featuredDoctor.credentials}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase">
                          Experience
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink-primary">
                          {featuredDoctor.experienceLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {featuredDoctor.shortIntro}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Languages className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                      <span>{featuredDoctor.languages.join(', ')}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-6">
                  <ButtonLink to={`/appointments?doctor=${featuredDoctor.id}`} size="lg">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>{commonUiCopy.bookAppointment[language]}</span>
                  </ButtonLink>
                  <ButtonLink to={`/doctors/${featuredDoctor.id}`} variant="outline" size="lg">
                    <UserRound className="h-4 w-4" aria-hidden="true" />
                    <span>{commonUiCopy.viewProfile[language]}</span>
                  </ButtonLink>
                </div>
              </div>
            </div>
            </Card>
          </Reveal>
        </Container>
      </Section>

      {/* 4 & 5. Our Medical Team with Search, Specialty Filter & Experience Sort */}
      <Section id="medical-team">
        <Container>
          <SectionHeader
            title={pagesUiCopy.doctors.teamTitle[language]}
            description={pagesUiCopy.doctors.teamDesc[language]}
          />

          {/* Search & Filter Controls */}
          <div className="mt-10 rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted/50 p-4 sm:p-5">
            <div className="grid gap-4 md:grid-cols-12">
              {/* Search by name */}
              <div className="md:col-span-5">
                <label
                  htmlFor="doctor-search"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                >
                  {pagesUiCopy.doctors.searchLabel[language]}
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="doctor-search"
                    name="doctorSearch"
                    autoComplete="off"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={pagesUiCopy.doctors.searchPlaceholder[language]}
                    className="min-h-[44px] w-full rounded-xl border border-border-strong bg-surface pr-10 pl-10 text-sm text-ink-primary placeholder:text-ink-muted/80 transition-colors focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/25 focus-visible:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search query"
                      className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink-primary cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter by medical specialty */}
              <div className="sm:col-span-6 md:col-span-4">
                <label
                  htmlFor="specialty-filter"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                >
                  {pagesUiCopy.doctors.specialtyLabel[language]}
                </label>
                <select
                  id="specialty-filter"
                  name="specialtyFilter"
                  value={selectedSpecialty}
                  onChange={(event) =>
                    setSelectedSpecialty(event.target.value as 'all' | DoctorSpecialty)
                  }
                  className="min-h-[44px] w-full rounded-xl border border-border-strong bg-surface px-3.5 text-sm text-ink-primary transition-colors focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/25 focus-visible:outline-none"
                >
                  <option value="all">{pagesUiCopy.doctors.allSpecialties[language]}</option>
                  {doctorSpecialties.map((specialty) => (
                    <option key={specialty} value={specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort by experience */}
              <div className="sm:col-span-6 md:col-span-3">
                <label
                  htmlFor="experience-sort"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                >
                  Sort by Experience
                </label>
                <select
                  id="experience-sort"
                  name="experienceSort"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value as ExperienceSortOrder)}
                  className="min-h-[44px] w-full rounded-xl border border-border-strong bg-surface px-3.5 text-sm text-ink-primary transition-colors focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/25 focus-visible:outline-none"
                >
                  <option value="default">Default Order</option>
                  <option value="desc">Most Experienced First</option>
                  <option value="asc">Least Experienced First</option>
                </select>
              </div>
            </div>

            {/* Quick Specialty Chips + Result Count */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick specialty filter">
                <button
                  type="button"
                  onClick={() => setSelectedSpecialty('all')}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    selectedSpecialty === 'all'
                      ? 'bg-brand-primary text-white dark:text-slate-950'
                      : 'border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary',
                  )}
                >
                  All
                </button>
                {doctorSpecialties.map((specialty) => (
                  <button
                    key={specialty}
                    type="button"
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={cn(
                      'rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      selectedSpecialty === specialty
                        ? 'bg-brand-primary text-white dark:text-slate-950'
                        : 'border border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary',
                    )}
                  >
                    {specialty}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-ink-muted">
                <span>
                  Showing <strong className="font-semibold text-ink-primary">{filteredDoctors.length}</strong>{' '}
                  {filteredDoctors.length === 1 ? 'doctor' : 'doctors'}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 font-medium text-brand-primary hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Doctor Cards Grid or Empty State */}
          {filteredDoctors.length === 0 ? (
            <Card className="mt-8 bg-surface-muted/40 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-tint text-brand-primary">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink-primary">
                No matching doctors found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                No doctors at {hospitalConfig.name} matched
                {searchQuery.trim() ? ` “${searchQuery.trim()}”` : ' your selected filters'}
                {selectedSpecialty !== 'all' ? ` in ${selectedSpecialty}` : ''}. Try adjusting
                your search or clearing filters to view all specialists.
              </p>
              <div className="mt-6">
                <Button variant="outline" onClick={resetFilters}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset Search & Filters</span>
                </Button>
              </div>
            </Card>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDoctors.map((doctor, index) => (
                <Reveal key={doctor.id} delayMs={(index % 3) * 75} direction="up" className="flex">
                  <DoctorCard doctor={doctor} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — Medical Team CTA */}
      <section className="relative overflow-hidden border-t border-[#a8dcb9] bg-gradient-to-br from-[#e7f7ed] via-[#dcf3e5] to-[#d0eedb] py-16 text-[#113f26] dark:border-border-subtle dark:from-[#0c0c0c] dark:via-[#070707] dark:to-black dark:text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-[#86d3a7]/30 blur-3xl"
        />
        <Container className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#113f26] dark:text-white sm:text-4xl leading-[1.12]">
              {pagesUiCopy.doctors.ctaTitle[language]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#25573a] dark:text-slate-200">
              {pagesUiCopy.about.ctaDesc[language]}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink to="/appointments" variant="inverted" size="lg">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{commonUiCopy.bookAppointment[language]}</span>
            </ButtonLink>
            <ButtonLink
              to="/contact"
              variant="outline"
              size="lg"
              className="border-[#157a42]/40 bg-white/85 text-[#113f26] hover:border-[#157a42] hover:bg-white dark:border-white/35 dark:bg-white/10 dark:text-white"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{commonUiCopy.contactHospital[language]}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
