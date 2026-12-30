import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Award,
  Compass,
  Eye,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { HospitalGalleryGrid, PhotoLightbox } from '@/components/about/PhotoLightbox'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { HeroMedia } from '@/components/media/HeroMedia'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import { aboutHeroVideoConfig, mediaAssets } from '@/config/media.config'
import {
  aboutWhyChooseItems,
  hospitalFacilities,
  hospitalPhotoGallery,
  missionVisionValues,
} from '@/config/navigation.config'
import { commonUiCopy, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { AboutHighlightItem, MissionVisionValueItem } from '@/types/hospital.types'

const missionIcons: Record<MissionVisionValueItem['id'], typeof Target> = {
  mission: Target,
  vision: Eye,
  values: Compass,
}

const whyChooseIcons: Record<AboutHighlightItem['iconKey'], typeof Users> = {
  team: Users,
  care: HeartHandshake,
  equipment: Activity,
  environment: Sparkles,
  safety: ShieldCheck,
  quality: Award,
}

export function AboutPage() {
  useDocumentTitle(
    'About Us',
    `Learn about ${hospitalConfig.name}, our mission, clinical facilities, photo gallery, and commitment to patient care.`,
  )

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const { language } = useGuidelineLanguage()

  return (
    <>
      {/* BAND 1 (TOP 1/3): Crystal-Clear Hero Video + Light Kesari Intro */}
      <section className="relative isolate overflow-hidden bg-black">
        <HeroMedia
          config={aboutHeroVideoConfig}
          overlay="clear"
          showMotionToggle={false}
          className="absolute inset-0 h-full w-full"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[
              { label: commonUiCopy.home[language], to: '/' },
              { label: pagesUiCopy.about.breadcrumb[language] },
            ]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={32} scaleBoost={0.02}>
            <div className="mt-8 max-w-2xl">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                {pagesUiCopy.about.heroTitle[language]}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                {pagesUiCopy.about.heroSubtitle[language]}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                {pagesUiCopy.about.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* 2. Hospital Introduction ("Who We Are") — Light Kesari Band */}
      <Section tone="kesari">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal direction="left" className="lg:col-span-6">
              <ScrollParallax offsetPx={22} scaleBoost={0.03}>
                <div className="overflow-hidden rounded-[1.5rem] border border-border-subtle bg-surface shadow-[var(--shadow-card)]">
                  <SmartImage asset={mediaAssets.medicalTeamWalk} />
                </div>
              </ScrollParallax>
            </Reveal>

            <Reveal direction="right" delayMs={90} className="lg:col-span-6">
              <h2 className="text-3xl font-semibold text-ink-primary sm:text-4xl leading-[1.14]">
                {pagesUiCopy.about.whoTitle[language]}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
                {pagesUiCopy.about.whoPara1[language]}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {pagesUiCopy.about.whoPara2[language]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink to="/contact" size="lg">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>{commonUiCopy.contactUs[language]}</span>
                </ButtonLink>
                <ButtonLink to="/doctors" variant="outline" size="lg">
                  <span>{pagesUiCopy.about.meetDoctorsBtn[language]}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* BAND 2 (MIDDLE 1/3): CRISP WHITE — Mission, Vision & Values */}
      <Section id="mission" tone="default" className="scroll-mt-24">
        <Container>
          <SectionHeader
            eyebrow="Guiding Principles"
            title={pagesUiCopy.about.mvvTitle[language]}
            description={pagesUiCopy.about.mvvDesc[language]}
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {missionVisionValues.map((item, idx) => {
              const Icon = missionIcons[item.id]
              return (
                <Reveal key={item.id} delayMs={idx * 85} direction="up" className="flex">
                  <Card
                    interactive
                    padding="lg"
                    className="flex flex-1 flex-col bg-surface"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-tint to-accent-tint text-brand-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-ink-primary">{item.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* 4. Our Hospital Facilities */}
      <Section id="facilities" className="scroll-mt-24">
        <Container>
          <SectionHeader
            title={pagesUiCopy.about.facilitiesTitle[language]}
            description={pagesUiCopy.about.facilitiesDesc[language]}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hospitalFacilities.map((facility, idx) => (
              <Reveal key={facility.id} delayMs={(idx % 3) * 75} direction="up" className="flex">
                <Card
                  interactive
                  padding="none"
                  className="group flex flex-1 flex-col overflow-hidden"
                >
                  <div className="overflow-hidden">
                    <SmartImage
                      asset={mediaAssets[facility.imageKey]}
                      imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-ink-primary">{facility.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {facility.description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Why Choose Our Hospital (White transitioning cleanly toward Green) */}
      <Section tone="default" className="border-t border-border-subtle/70">
        <Container>
          <SectionHeader
            eyebrow="Our Commitment"
            title={pagesUiCopy.about.whyTitle[language]}
            description={pagesUiCopy.about.mvvDesc[language]}
            align="center"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutWhyChooseItems.map((item, idx) => {
              const Icon = whyChooseIcons[item.iconKey]
              return (
                <Reveal key={item.id} delayMs={(idx % 3) * 70} direction="up" className="flex">
                  <Card interactive className="flex-1 bg-surface">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-ink-primary">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — Hospital Photo Gallery */}
      <Section id="gallery" tone="green" className="scroll-mt-24">
        <Container>
          <SectionHeader
            title={pagesUiCopy.about.galleryTitle[language]}
            description="Select any photograph to view it in fullscreen mode with next, previous, and keyboard navigation controls."
          />

          <div className="mt-12">
            <HospitalGalleryGrid
              items={hospitalPhotoGallery}
              onOpen={(index) => setLightboxIndex(index)}
            />
          </div>
        </Container>
      </Section>

      {/* 7. Final Section (Light India Green) */}
      <section className="relative overflow-hidden border-t border-[#a8dcb9] bg-gradient-to-br from-[#e7f7ed] via-[#dcf3e5] to-[#d0eedb] py-16 text-[#113f26] dark:border-border-subtle dark:from-[#0c0c0c] dark:via-[#070707] dark:to-black dark:text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-[#86d3a7]/30 blur-3xl"
        />
        <Container className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#113f26] dark:text-white sm:text-4xl leading-[1.12]">
              {pagesUiCopy.about.ctaTitle[language]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#25573a] dark:text-slate-200">
              {pagesUiCopy.about.ctaDesc[language]}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink to="/doctors" variant="inverted" size="lg">
              <span>{pagesUiCopy.about.meetDoctorsBtn[language]}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              to="/contact"
              variant="outline"
              size="lg"
              className="border-[#157a42]/40 bg-white/85 text-[#113f26] hover:border-[#157a42] hover:bg-white dark:border-white/35 dark:bg-white/10 dark:text-white"
            >
              <span>{commonUiCopy.contactHospital[language]}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <PhotoLightbox
        items={hospitalPhotoGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </>
  )
}
