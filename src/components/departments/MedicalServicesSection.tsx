import {
  Activity,
  BedDouble,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Pill,
  ScanLine,
  Siren,
  Stethoscope,
} from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SmartImage } from '@/components/common/SmartImage'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader, type SectionTone } from '@/components/ui/Section'
import { medicalServicesList } from '@/config/departments.config'
import { mediaAssets } from '@/config/media.config'
import { pagesUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { MedicalServiceItem } from '@/types/hospital.types'

const serviceIcons: Record<MedicalServiceItem['iconKey'], typeof Activity> = {
  emergency: Siren,
  diagnostics: Activity,
  laboratory: FlaskConical,
  radiology: ScanLine,
  pharmacy: Pill,
  preventive: ClipboardCheck,
  inpatient: BedDouble,
  outpatient: Stethoscope,
}

export interface MedicalServicesSectionProps {
  tone?: SectionTone
}

export function MedicalServicesSection({ tone = 'muted' }: MedicalServicesSectionProps) {
  const { language } = useGuidelineLanguage()

  return (
    <Section id="medical-services" tone={tone}>
      <Container>
        <SectionHeader
          title={pagesUiCopy.departments.servicesTitle[language]}
          description={pagesUiCopy.departments.servicesDesc[language]}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {medicalServicesList.map((service, index) => {
            const Icon = serviceIcons[service.iconKey]
            return (
              <Reveal key={service.id} delayMs={(index % 4) * 65} direction="up" className="flex">
                <Card
                  interactive
                  padding="none"
                  className="group flex flex-1 flex-col overflow-hidden bg-surface"
                >
                <div className="relative overflow-hidden border-b border-border-subtle">
                  <SmartImage
                    asset={mediaAssets[service.imageKey]}
                    fallbackLabel={`${service.title} preview unavailable`}
                    imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-canvas/90 text-brand-primary shadow-sm backdrop-blur-sm"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink-primary">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-3">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-ink-muted">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
