import { Award, Calendar, Clock, GraduationCap, Stethoscope, UserRound } from 'lucide-react'
import { SmartImage } from '@/components/common/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { DoctorProfile } from '@/types/hospital.types'

export interface DoctorCardProps {
  doctor: DoctorProfile
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const { language } = useGuidelineLanguage()
  return (
    <Card
      id={doctor.id}
      interactive
      padding="none"
      className="group flex scroll-mt-24 flex-col overflow-hidden"
    >
      <div className="relative overflow-hidden border-b border-border-subtle">
        <SmartImage
          asset={mediaAssets[doctor.imageKey]}
          fallbackLabel={`Portrait unavailable · ${doctor.name}`}
          imageClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#184a8c]/40 via-[#184a8c]/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="accent" className="text-xs">
            <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{doctor.specialty}</span>
          </Badge>
        </div>

        <h3 className="mt-3.5 text-xl font-semibold text-ink-primary">{doctor.name}</h3>
        <p className="mt-1 text-sm font-medium text-brand-primary">{doctor.department} Department</p>

        <dl className="mt-4 space-y-2 text-xs text-ink-secondary">
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
            <div>
              <dt className="sr-only">Qualifications</dt>
              <dd className="leading-relaxed">{doctor.credentials}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
            <div>
              <dt className="sr-only">Experience</dt>
              <dd className="font-medium text-ink-primary">{doctor.experienceLabel}</dd>
            </div>
          </div>
          {doctor.availableTimings[0] && (
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
              <div>
                <dt className="sr-only">OPD Schedule</dt>
                <dd className="text-ink-secondary">
                  {doctor.availableTimings[0].days} · {doctor.availableTimings[0].hours}
                </dd>
              </div>
            </div>
          )}
        </dl>

        <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-border-subtle pt-4 sm:grid-cols-2">
          <ButtonLink to={`/doctors/${doctor.id}`} variant="outline" size="sm">
            <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{commonUiCopy.viewProfile[language]}</span>
          </ButtonLink>
          <ButtonLink to={`/appointments?doctor=${doctor.id}`} size="sm">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{commonUiCopy.bookAppointment[language]}</span>
          </ButtonLink>
        </div>
      </div>
    </Card>
  )
}
