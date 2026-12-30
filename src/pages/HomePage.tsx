import { useMemo } from 'react'
import {
  Activity,
  ArrowRight,
  Award,
  Baby,
  Bone,
  Brain,
  Building2,
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  HeartHandshake,
  IndianRupee,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { AnimatedStatCounter } from '@/components/home/AnimatedStatCounter'
import { TestimonialSlider } from '@/components/home/TestimonialSlider'
import { HeroMedia } from '@/components/media/HeroMedia'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import {
  departmentTariffUiCopy,
  getDepartmentTariffs,
} from '@/config/departmentTariffs.config'
import { heroVideoConfig, mediaAssets } from '@/config/media.config'
import {
  coreDepartmentPreviews,
  hospitalHighlights,
  leadershipPreviews,
  sampleTestimonials,
  whyChooseUsItems,
} from '@/config/navigation.config'
import {
  commonUiCopy,
  deptTranslations,
  footerUiCopy,
  homePageCopy,
} from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { DepartmentIconKey, WhyChooseUsItem } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import { toMailHref, toTelHref } from '@/utilities/storage'

const statIcons = {
  doctors: Stethoscope,
  departments: Building2,
  patients: HeartHandshake,
  years: Award,
} as const

const departmentIcons: Record<DepartmentIconKey, typeof Activity> = {
  cardiology: Activity,
  orthopedics: Bone,
  neurology: Brain,
  pediatrics: Baby,
  dermatology: Sparkles,
  generalMedicine: Stethoscope,
}

const whyChooseIcons: Record<WhyChooseUsItem['iconKey'], typeof Users> = {
  team: Users,
  equipment: Activity,
  care: HeartHandshake,
  facility: ShieldCheck,
}

export function HomePage() {
  useDocumentTitle(undefined, hospitalConfig.seo.defaultDescription)
  const { address } = hospitalConfig
  const { language } = useGuidelineLanguage()

  const localizedTestimonials = useMemo(
    () =>
      sampleTestimonials.map((item, idx) => {
        const localized = homePageCopy.testimonialsList[idx]
        return localized
          ? {
              ...item,
              quote: localized.quote[language],
              context: localized.context[language],
            }
          : item
      }),
    [language],
  )

  return (
    <>
      {/* BAND 1 (TOP 1/3): Crystal-Clear AIIMS Rajkot Hero Video + Light Kesari Highlights */}
      <section className="relative isolate flex min-h-[calc(100svh-74px)] items-center overflow-hidden bg-black">
        <HeroMedia
          config={heroVideoConfig}
          overlay="clear"
          showMotionToggle
          className="absolute inset-0 h-full w-full"
        />

        <Container className="relative z-10 py-10 sm:py-14 lg:py-16">
          <ScrollParallax offsetPx={36} scaleBoost={0.025}>
            <div className="max-w-3xl">
              <h1 className="text-4xl font-semibold tracking-[-0.035em] text-white drop-shadow-[0_2px_18px_rgba(11,18,32,0.72)] animate-[fade-in_0.65s_cubic-bezier(0.22,1,0.36,1)_both] sm:text-6xl lg:text-[4.35rem] leading-[1.03]">
                {homePageCopy.heroTitleStart[language]}
                <span className="mt-1.5 block text-[#ffd2a0]">
                  {homePageCopy.heroTitleMiddle[language]}{' '}
                  <span className="font-serif font-medium text-[#b8f0ce]">
                    {homePageCopy.heroTitleEnd[language]}
                  </span>
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#f6f8fb] drop-shadow-[0_1px_12px_rgba(11,18,32,0.65)] animate-[fade-in_0.7s_cubic-bezier(0.22,1,0.36,1)_120ms_both] sm:text-base lg:text-lg">
                {homePageCopy.heroDesc[language]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 animate-[fade-in_0.75s_cubic-bezier(0.22,1,0.36,1)_220ms_both]">
                <ButtonLink to="/appointments" variant="inverted" size="lg" className="rounded-full px-7">
                  <Calendar className="h-4 w-4 text-[#ffd2a0]" aria-hidden="true" />
                  <span>{commonUiCopy.bookAnAppointment[language]}</span>
                </ButtonLink>
                <ButtonLink
                  to="/services"
                  variant="outline"
                  size="lg"
                  className="rounded-full border-white/60 bg-white/15 px-6 text-white backdrop-blur-md hover:border-[#ffd2a0] hover:bg-white/25 hover:text-white"
                >
                <span>{homePageCopy.exploreServices[language]}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/95 drop-shadow-[0_1px_8px_rgba(11,18,32,0.6)] animate-[fade-in_0.8s_cubic-bezier(0.22,1,0.36,1)_300ms_both] sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ffb36b]" aria-hidden="true" />
                <strong className="font-semibold text-white">{homePageCopy.pillSpecialties[language]}</strong>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                <strong className="font-semibold text-white">{homePageCopy.pillDiagnostics[language]}</strong>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#6ee5a3]" aria-hidden="true" />
                <strong className="font-semibold text-white">{homePageCopy.pillUrgent[language]}</strong>
              </span>
            </div>
            </div>
          </ScrollParallax>
        </Container>

        {/* Scroll Cue */}
        <a
          href="#highlights"
          aria-label={homePageCopy.scroll[language]}
          className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold tracking-[0.14em] text-white/90 drop-shadow-[0_1px_6px_rgba(11,18,32,0.7)] uppercase transition-colors hover:text-[#ffd2a0] sm:inline-flex"
        >
          <span>{homePageCopy.scroll[language]}</span>
          <ChevronDown className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </section>

      {/* 2. Impact Stats Bento Strip (Light Kesari Continuation) */}
      <section
        id="highlights"
        className="border-b border-[#f5d5b3] bg-gradient-to-b from-[#fff2e2] via-[#fff6eb] to-[#fffaf4] py-6 sm:py-8 dark:border-border-subtle dark:from-[#0a0a0a] dark:to-black"
      >
        <Container>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {hospitalHighlights.map((stat, index) => {
              const Icon = statIcons[stat.id as keyof typeof statIcons] ?? Stethoscope
              const localizedStat = homePageCopy.stats.find((s) => s.id === stat.id)
              const displayValue = stat.id === 'departments' ? '18+' : stat.value
              return (
                <Reveal key={stat.id} delayMs={index * 80}>
                  <Card
                    interactive
                    className="group h-full border-[#f5d5b3]/70 bg-white/95 text-center sm:text-left dark:border-border-subtle dark:bg-surface"
                  >
                    <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:items-start">
                      <p className="font-serif text-3xl font-semibold tracking-tight text-brand-primary tabular-nums sm:text-4xl dark:text-[#7eb4f5]">
                        <AnimatedStatCounter value={displayValue} />
                      </p>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#df6e24]/20 bg-gold-tint text-[#9b3f0c] transition-[transform,background-color,border-color,color] duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-brand-primary group-hover:text-white dark:text-[#fed7aa]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-ink-primary">
                      {localizedStat?.label[language] ?? stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {localizedStat?.note[language] ?? stat.note}
                    </p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 3. About Hospital Editorial Split (Top 1/3 Light Kesari fading cleanly into White) */}
      <Section
        tone="kesari"
        className="py-9 sm:py-11 lg:py-12"
      >
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="left" className="lg:col-span-6">
              <ScrollParallax offsetPx={28} scaleBoost={0.045}>
                <div className="group overflow-hidden rounded-[1.5rem] border border-[#f2cfa8] bg-white p-2 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] dark:border-border-strong dark:bg-surface">
                  <div className="overflow-hidden rounded-[1.15rem]">
                    <SmartImage
                      asset={mediaAssets.campusExterior}
                      imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </ScrollParallax>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <h2 className="text-3xl font-semibold text-ink-primary sm:text-4xl leading-[1.14]">
                {homePageCopy.aboutHeadingStart[language]}{' '}
                <span className="font-serif font-medium text-[#cf5d18] italic dark:text-[#fdba74]">
                  {homePageCopy.aboutHeadingHighlight[language]}
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
                {homePageCopy.aboutPara1[language]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {homePageCopy.aboutPara2[language]}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {homePageCopy.accreditations.map((item, idx) => (
                  <Badge
                    key={item.en}
                    variant={idx === 1 ? 'gold' : 'brand'}
                    className="transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item[language]}</span>
                  </Badge>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink to="/about" size="lg" className="rounded-full px-7">
                  <span>{commonUiCopy.learnMore[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink to="/compliance" variant="outline" size="lg" className="rounded-full px-6">
                  <span>{homePageCopy.disclosuresBtn[language]}</span>
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* BAND 2 (MIDDLE 1/3): PURE WHITE + ASHOKA NAVY — Explore Our Departments */}
      <Section tone="default" className="py-9 sm:py-11 lg:py-12">
        <Container>
          <Reveal>
            <SectionHeader
              title={homePageCopy.deptSectionTitle[language]}
              description={homePageCopy.deptSectionDesc[language]}
              action={
                <ButtonLink to="/departments" variant="outline" className="rounded-full">
                  <span>{commonUiCopy.allDepartments[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {coreDepartmentPreviews.map((department, index) => {
              const Icon = departmentIcons[department.iconKey]
              const isFlagship = index < 2
              const deptTr = deptTranslations[department.slug]
              const deptTariffs = getDepartmentTariffs(department.slug).slice(0, 2)
              return (
                <Reveal
                  key={department.id}
                  delayMs={index * 65}
                  className={cn(isFlagship ? 'sm:col-span-2 lg:col-span-6' : 'lg:col-span-3')}
                >
                  <Card
                    interactive
                    padding="none"
                    className={cn(
                      'group flex h-full flex-col overflow-hidden',
                      isFlagship && 'sm:grid sm:grid-cols-12',
                    )}
                  >
                    <div
                      className={cn(
                        'relative overflow-hidden border-b border-border-subtle',
                        isFlagship && 'sm:col-span-5 sm:border-r sm:border-b-0',
                      )}
                    >
                      <SmartImage
                        asset={mediaAssets[department.imageKey]}
                        className={cn(isFlagship && 'sm:h-full')}
                        imageClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#184a8c]/28 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/40 bg-white/94 text-brand-primary shadow-sm backdrop-blur-sm transition-[transform,background-color,border-color,color] duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-brand-primary group-hover:text-white"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div
                      className={cn(
                        'flex flex-1 flex-col justify-between p-5 sm:p-6',
                        isFlagship && 'sm:col-span-7',
                      )}
                    >
                      <div>
                        <h3 className="text-xl font-semibold text-ink-primary transition-colors group-hover:text-brand-primary">
                          {deptTr?.name[language] ?? department.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {deptTr?.shortDescription[language] ?? department.summary}
                        </p>

                        {deptTariffs.length > 0 && (
                          <div className="mt-3.5 border-t border-border-subtle pt-3">
                            <p className="flex items-center gap-1 text-xs font-semibold tracking-wider text-brand-primary uppercase">
                              <IndianRupee className="h-3.5 w-3.5 text-[#df6e24]" aria-hidden="true" />
                              <span>{departmentTariffUiCopy.boxHeading[language]}</span>
                            </p>
                            <ul className="mt-1.5 space-y-1">
                              {deptTariffs.map((fee) => (
                                <li
                                  key={fee.id}
                                  className="flex items-baseline justify-between gap-2 text-xs"
                                >
                                  <span className="truncate text-ink-secondary">
                                    {fee.serviceName[language]}
                                  </span>
                                  <span className="shrink-0 font-semibold text-ink-primary tabular-nums">
                                    {fee.approvedPriceInr !== null
                                      ? `₹${fee.approvedPriceInr.toLocaleString('en-IN')}`
                                      : departmentTariffUiCopy.askDesk[language]}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <Link
                        to={`/departments/${department.slug}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-[#cf5d18]"
                      >
                        <span>{commonUiCopy.viewDetails[language]}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Featured Doctors (Middle 1/3 Crisp White Band) */}
      <Section
        tone="default"
        className="border-t border-border-subtle/70 py-9 sm:py-11 lg:py-12"
      >
        <Container>
          <Reveal>
            <SectionHeader
              title={homePageCopy.doctorsSectionTitle[language]}
              description={homePageCopy.doctorsSectionDesc[language]}
              action={
                <ButtonLink to="/doctors" variant="outline" className="rounded-full">
                  <span>{homePageCopy.viewAllDoctors[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {leadershipPreviews.map((doctor, index) => (
              <Reveal key={doctor.id} delayMs={index * 75}>
                <Card
                  interactive
                  padding="none"
                  className="group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative overflow-hidden border-b border-border-subtle">
                    <SmartImage
                      asset={mediaAssets[doctor.imageKey]}
                      imageClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#184a8c]/45 via-[#184a8c]/14 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 translate-y-2 rounded-full border border-white/40 bg-[#184a8c]/85 px-3 py-1 text-xs font-medium text-[#fff4e6] opacity-0 backdrop-blur-sm transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {doctor.experienceLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="gold" className="text-xs">
                        {doctor.department}
                      </Badge>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-ink-primary transition-colors group-hover:text-brand-primary">
                      {doctor.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-brand-primary">{doctor.role}</p>
                    <p className="mt-2 text-xs text-ink-secondary">{doctor.credentials}</p>

                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-border-subtle pt-4">
                      <ButtonLink to={`/doctors/${doctor.id}`} variant="outline" size="sm">
                        {commonUiCopy.viewProfile[language]}
                      </ButtonLink>
                      <ButtonLink to={`/appointments?doctor=${doctor.id}`} size="sm">
                        {commonUiCopy.bookShort[language]}
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Why Choose Us (Middle 1/3 Crisp White) */}
      <Section tone="default" className="border-t border-border-subtle/70 py-9 sm:py-11 lg:py-12">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="left" className="lg:col-span-6">
              <h2 className="text-3xl font-semibold text-ink-primary sm:text-4xl leading-[1.14]">
                {homePageCopy.whyTitleStart[language]}{' '}
                <span className="font-serif font-medium text-[#184a8c] italic dark:text-[#7eb4f5]">
                  {homePageCopy.whyTitleHighlight[language]}
                </span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {homePageCopy.whyDesc[language]}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {whyChooseUsItems.map((item, idx) => {
                  const Icon = whyChooseIcons[item.iconKey]
                  const localizedWhy = homePageCopy.whyItems[idx]
                  return (
                    <Card
                      key={item.id}
                      interactive
                      padding="sm"
                      className="group bg-white dark:bg-surface"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary transition-[transform,background-color,color] duration-300 group-hover:scale-105 group-hover:bg-brand-primary group-hover:text-white dark:group-hover:text-[#0b1b33]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <h3 className="text-sm font-semibold text-ink-primary">
                          {localizedWhy?.title[language] ?? item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                        {localizedWhy?.desc[language] ?? item.description}
                      </p>
                    </Card>
                  )
                })}
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <ScrollParallax offsetPx={28} scaleBoost={0.045}>
                <div className="group overflow-hidden rounded-[1.5rem] border border-border-subtle bg-white p-2 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] dark:border-border-strong dark:bg-surface">
                  <div className="overflow-hidden rounded-[1.15rem]">
                    <SmartImage
                      asset={mediaAssets.diagnosticsMri}
                      imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </ScrollParallax>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — Patient Testimonials */}
      <Section
        tone="green"
        className="py-9 sm:py-11 lg:py-12"
      >
        <Container>
          <Reveal>
            <SectionHeader
              title={homePageCopy.testimonialsTitle[language]}
              description={homePageCopy.testimonialsDesc[language]}
              className="mb-5"
            />
            <TestimonialSlider items={localizedTestimonials} />
          </Reveal>
        </Container>
      </Section>

      {/* 8. Contact Preview (Bottom 1/3 Light India Green Band) */}
      <Section className="bg-gradient-to-b from-[#e8f6ed] to-[#dff3e6] py-9 sm:py-11 lg:py-12 dark:from-[#080808] dark:to-black">
        <Container>
          <Reveal>
            <SectionHeader
              title={homePageCopy.contactPreviewTitle[language]}
              description={homePageCopy.contactPreviewDesc[language]}
              action={
                <ButtonLink to="/contact" variant="outline" className="rounded-full bg-white/85">
                  <span>{homePageCopy.fullContactPage[language]}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-7 grid gap-5 lg:grid-cols-12">
            <Reveal direction="left" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <Card interactive className="group border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e7f7ed] text-[#115e34] transition-colors duration-300 group-hover:bg-[#157a42] group-hover:text-white dark:bg-brand-tint dark:text-[#86d3a7]">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink-primary">
                    {homePageCopy.addressTitle[language]}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {address.street}
                  <br />
                  {address.district}, {address.city}, {address.state} {address.postalCode}
                </p>
              </Card>

              <Card interactive className="group border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e7f7ed] text-[#115e34] transition-colors duration-300 group-hover:bg-[#157a42] group-hover:text-white dark:bg-brand-tint dark:text-[#86d3a7]">
                    <PhoneCall className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink-primary">
                    {homePageCopy.phoneTitle[language]}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-ink-secondary">
                  {homePageCopy.receptionLabel[language]}:{' '}
                  <a
                    href={toTelHref(hospitalConfig.phone)}
                    className="font-medium text-ink-primary tabular-nums hover:text-brand-primary"
                  >
                    {hospitalConfig.phone}
                  </a>
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  {homePageCopy.emergencyLabel[language]}:{' '}
                  <a
                    href={toTelHref(hospitalConfig.emergencyPhone)}
                    className="font-medium text-[#115e34] tabular-nums hover:underline dark:text-[#86d3a7]"
                  >
                    {hospitalConfig.emergencyPhone}
                  </a>
                </p>
              </Card>

              <Card interactive className="group border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e7f7ed] text-[#115e34] transition-colors duration-300 group-hover:bg-[#157a42] group-hover:text-white dark:bg-brand-tint dark:text-[#86d3a7]">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink-primary">
                    {homePageCopy.emailTitle[language]}
                  </h3>
                </div>
                <a
                  href={toMailHref(hospitalConfig.email)}
                  className="mt-3 inline-block break-all text-sm font-medium text-brand-primary hover:underline"
                >
                  {hospitalConfig.email}
                </a>
              </Card>

              <Card interactive className="group border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e7f7ed] text-[#115e34] transition-colors duration-300 group-hover:bg-[#157a42] group-hover:text-white dark:bg-brand-tint dark:text-[#86d3a7]">
                    <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink-primary">
                    {homePageCopy.hoursTitle[language]}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-ink-secondary">{footerUiCopy.hours[language]}</p>
                <p className="mt-1 text-xs text-ink-muted">{homePageCopy.pillUrgent[language]}</p>
              </Card>
            </Reveal>

            {/* Light India Green Map Integration Card */}
            <Reveal direction="right" className="lg:col-span-5">
              <Card
                interactive
                padding="none"
                className="flex h-full flex-col justify-between overflow-hidden border-[#98d6b1] bg-gradient-to-br from-[#d9f1e2] via-[#e7f7ed] to-[#cdebd8] p-7 text-[#113f26] shadow-[var(--shadow-card)] dark:border-border-strong dark:from-[#121212] dark:via-[#0c0c0c] dark:to-[#050505] dark:text-[#f5f5f5]"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#86d3a7] bg-white/85 text-[#115e34] backdrop-blur-sm dark:border-[#4db87b]/40 dark:bg-white/10 dark:text-[#86d3a7]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-[#113f26] dark:text-white">
                      {homePageCopy.mapTitle[language]}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#25573a] dark:text-[#c7ded0]">
                    {homePageCopy.mapDesc[language]}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={hospitalConfig.mapSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#184a8c] px-5 text-sm font-semibold text-white shadow-sm transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#133b70]"
                  >
                    <span>{homePageCopy.openMapsBtn[language]}</span>
                    <ExternalLink className="h-4 w-4 text-[#fed7aa]" aria-hidden="true" />
                  </a>
                  <ButtonLink
                    to="/contact"
                    variant="outline"
                    className="rounded-full border-[#157a42]/40 bg-white/85 text-[#113f26] hover:border-[#157a42] hover:bg-white dark:border-white/30 dark:bg-white/10 dark:text-white"
                  >
                    {homePageCopy.directionsBtn[language]}
                  </ButtonLink>
                </div>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
