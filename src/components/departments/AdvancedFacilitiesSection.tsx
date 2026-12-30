import { useState } from 'react'
import {
  Accessibility,
  Ambulance,
  Biohazard,
  DoorOpen,
  Film,
  Flame,
  HeartPulse,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SmartImage } from '@/components/common/SmartImage'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container, Section, SectionHeader, type SectionTone } from '@/components/ui/Section'
import { advancedFacilitiesList } from '@/config/departments.config'
import { hospitalSafetyChecklist } from '@/config/maharashtraGuidelines.config'
import { facilitiesVideoConfig, mediaAssets } from '@/config/media.config'
import { pagesUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { HeroVideoConfig, LocalizedText } from '@/types/hospital.types'

const safetyIcons = {
  fire: Flame,
  exit: DoorOpen,
  infection: HeartPulse,
  bmw: Biohazard,
  clean: Sparkles,
  safety: ShieldCheck,
  access: Accessibility,
  ambulance: Ambulance,
} as const

const safetyCopy: Record<'heading' | 'sub', LocalizedText> = {
  heading: {
    en: 'Hospital Safety, Hygiene & Statutory Readiness',
    mr: 'रुग्णालय सुरक्षा, स्वच्छता आणि वैधानिक सज्जता',
    hi: 'अस्पताल सुरक्षा, स्वच्छता और वैधानिक तैयारी',
  },
  sub: {
    en: 'Preparedness standards for fire safety, exits, infection prevention, biomedical waste segregation, accessibility, and 108 EMS ambulance coordination (verify approvals per hospital records).',
    mr: 'अग्निसुरक्षा, आपत्कालीन मार्ग, संसर्ग प्रतिबंध, जैव-वैद्यकीय कचरा व्यवस्थापन, व्हीलचेअर सुलभता व १०८ रुग्णवाहिका समन्वय (रुग्णालयाकडून प्रमाणित करणे आवश्यक).',
    hi: 'अग्नि सुरक्षा, आपातकालीन निकास, संक्रमण नियंत्रण, बायो-मेडिकल कचरा प्रबंधन, सुलभता और 108 एम्बुलेंस समन्वय (अस्पताल रिकॉर्ड द्वारा सत्यापित करें)।',
  },
}

export interface AdvancedFacilitiesSectionProps {
  tone?: SectionTone
}

export function AdvancedFacilitiesSection({ tone = 'default' }: AdvancedFacilitiesSectionProps) {
  const { language } = useGuidelineLanguage()

  return (
    <Section id="advanced-facilities" tone={tone}>
      <Container>
        <SectionHeader
          title={pagesUiCopy.departments.facilitiesTitle[language]}
          description={pagesUiCopy.departments.facilitiesDesc[language]}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advancedFacilitiesList.map((facility, idx) => (
            <Reveal key={facility.id} delayMs={idx * 75} direction="up" className="flex">
              <Card
                interactive
                padding="none"
                className="group flex flex-1 flex-col overflow-hidden bg-surface"
              >
                <div className="overflow-hidden border-b border-border-subtle">
                  <SmartImage
                    asset={mediaAssets[facility.imageKey]}
                    fallbackLabel={`${facility.title} unavailable`}
                    imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink-primary">{facility.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {facility.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Part 10: Hospital Safety, Biomedical Waste, Fire Safety & Accessibility */}
        <div id="safety" className="mt-14 scroll-mt-24">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-semibold text-ink-primary sm:text-3xl leading-[1.16]">
              {safetyCopy.heading[language]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {safetyCopy.sub[language]}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hospitalSafetyChecklist.map((item, idx) => {
              const Icon = safetyIcons[item.iconKey]
              return (
                <Reveal key={item.id} delayMs={(idx % 4) * 60} direction="up" className="flex">
                  <Card interactive className="flex-1 bg-surface">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h4 className="mt-3.5 text-sm font-semibold text-ink-primary">
                      {item.title[language]}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {item.description[language]}
                    </p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Short Hospital Medical Facilities Video (Thumbnail + Controls, No Audio Autoplay) */}
        <div className="mt-14 rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted/45 p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-semibold text-ink-primary sm:text-3xl leading-[1.16]">
                Inside Our Clinical & Diagnostic Spaces
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Preview our procedure suites, diagnostic imaging area, patient recovery rooms, and
                reception environment. Playback includes standard video controls and muted visual
                preview with no autoplaying audio.
              </p>
            </div>

            <div className="lg:col-span-7">
              <HospitalTourVideo config={facilitiesVideoConfig} />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

function HospitalTourVideo({ config }: { config: HeroVideoConfig }) {
  const poster = mediaAssets[config.posterKey]
  const [isPlayingView, setIsPlayingView] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  const hasVideoSource = Boolean(config.mp4Src || config.webmSrc) && !videoFailed

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-border-subtle bg-surface p-2 shadow-[var(--shadow-elevated)]">
      <div className="relative aspect-video w-full overflow-hidden rounded-[1.1rem] bg-[#07192d]">
        {isPlayingView && hasVideoSource ? (
          <video
            className="h-full w-full object-cover"
            controls
            playsInline
            muted
            preload="metadata"
            poster={poster.src}
            aria-label={config.ariaLabel}
            onError={() => setVideoFailed(true)}
          >
            {config.webmSrc && <source src={config.webmSrc} type="video/webm" />}
            {config.mp4Src && <source src={config.mp4Src} type="video/mp4" />}
          </video>
        ) : isPlayingView && !hasVideoSource ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#092f52] via-[#0f4c81] to-[#135f5a] p-6 text-center text-white sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/12 backdrop-blur-sm">
              <Film className="h-7 w-7 text-teal-soft-200" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold sm:text-2xl">
              Hospital Tour Video Placeholder
            </h3>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-200">
              No tour video file is connected yet. Place your recorded{' '}
              <code className="rounded bg-white/15 px-1.5 py-0.5 text-xs">
                hospital-tour.mp4
              </code>{' '}
              inside <code className="rounded bg-white/15 px-1.5 py-0.5 text-xs">src/assets/videos/</code>{' '}
              and link it in{' '}
              <code className="rounded bg-white/15 px-1.5 py-0.5 text-xs">
                src/config/media.config.ts
              </code>{' '}
              to enable playback with controls.
            </p>
            <Button
              variant="inverted"
              size="sm"
              className="mt-6"
              onClick={() => setIsPlayingView(false)}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Back to Thumbnail</span>
            </Button>
          </div>
        ) : (
          <>
            <img
              src={poster.src}
              alt={poster.alt}
              width={1280}
              height={720}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07192d]/80 via-[#07192d]/32 to-[#07192d]/16"
            />

            <button
              type="button"
              onClick={() => setIsPlayingView(true)}
              aria-label="Play hospital tour video"
              className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white cursor-pointer"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/35 bg-white/18 shadow-xl backdrop-blur-md transition-[transform,background-color,color] duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-[#0f4c81]">
                <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-white/25 bg-[#07192d]/55 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-100 backdrop-blur-sm sm:text-sm">
                {hasVideoSource ? 'Watch Guided Tour' : 'Tour Video Placeholder · Click to Preview Slot'}
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
