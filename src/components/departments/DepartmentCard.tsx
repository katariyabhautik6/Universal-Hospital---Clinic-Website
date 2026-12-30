import { ArrowRight, Calendar, CheckCircle2, IndianRupee, UserRound } from 'lucide-react'
import { SmartImage } from '@/components/common/SmartImage'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import {
  departmentTariffUiCopy,
  getDepartmentConsultationFee,
  getDepartmentTariffs,
} from '@/config/departmentTariffs.config'
import { getBookingDoctorsByDepartment } from '@/config/doctors.config'
import { mediaAssets } from '@/config/media.config'
import { commonUiCopy, deptTranslations } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { DepartmentDetail } from '@/types/hospital.types'
import { departmentIconMap } from './departmentIcons'

export interface DepartmentCardProps {
  department: DepartmentDetail
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  const Icon = departmentIconMap[department.iconKey]
  const { language } = useGuidelineLanguage()
  const deptTr = deptTranslations[department.slug]
  const displayName = deptTr?.name[language] ?? department.name
  const displayDesc = deptTr?.shortDescription[language] ?? department.shortDescription
  const deptTariffs = getDepartmentTariffs(department.slug).slice(0, 3)
  const deptDoctors = getBookingDoctorsByDepartment(department.name)
  const leadDoctor = deptDoctors[0] ?? null
  const consultationFeeInr = getDepartmentConsultationFee(department.slug)

  return (
    <Card
      id={department.slug}
      interactive
      padding="none"
      className="group flex scroll-mt-24 flex-col overflow-hidden"
    >
      <div className="relative overflow-hidden border-b border-border-subtle">
        <SmartImage
          asset={mediaAssets[department.imageKey]}
          fallbackLabel={`${displayName} image unavailable`}
          imageClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#184a8c]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute top-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/40 bg-white/92 text-brand-primary shadow-sm backdrop-blur-sm transition-[transform,background-color,border-color,color] duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#df6e24] group-hover:to-[#184a8c] group-hover:text-white"
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-ink-primary transition-colors group-hover:text-brand-primary">
          {displayName}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{displayDesc}</p>

        <ul className="mt-4 flex-1 space-y-1.5 border-t border-border-subtle pt-4">
          {department.keyTreatments.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-ink-secondary">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {deptTariffs.length > 0 && (
          <div className="mt-4 border-t border-border-subtle pt-3.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-primary uppercase">
              <IndianRupee className="h-3.5 w-3.5 text-[#df6e24]" aria-hidden="true" />
              <span>{departmentTariffUiCopy.boxHeading[language]}</span>
            </p>
            {leadDoctor && (
              <p className="mt-1.5 flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5 text-xs">
                <span className="inline-flex items-center gap-1 truncate font-medium text-ink-primary">
                  <UserRound className="h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
                  <span className="truncate">{leadDoctor.name}</span>
                </span>
                <span className="shrink-0 font-semibold text-[#115e34] dark:text-[#6ee5a3] tabular-nums">
                  ₹{consultationFeeInr.toLocaleString('en-IN')}
                </span>
              </p>
            )}
            <ul className="mt-2 space-y-1.5">
              {deptTariffs.map((fee) => (
                <li
                  key={fee.id}
                  className="flex items-baseline justify-between gap-2 text-xs leading-snug"
                >
                  <span className="min-w-0 truncate text-ink-secondary">
                    {fee.serviceName[language]}
                  </span>
                  <span className="shrink-0 font-semibold text-ink-primary tabular-nums">
                    {fee.approvedPriceInr === null
                      ? `${fee.unitLabel[language]} · ${departmentTariffUiCopy.askDesk[language]}`
                      : fee.approvedPriceInr === 0
                        ? fee.unitLabel[language]
                        : `₹${fee.approvedPriceInr.toLocaleString('en-IN')}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border-subtle pt-4 sm:grid-cols-2">
          <ButtonLink to={`/departments/${department.slug}`} variant="outline" size="sm">
            <span>{commonUiCopy.viewDetails[language]}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            to={`/appointments?department=${department.slug}${
              leadDoctor ? `&doctor=${leadDoctor.id}` : ''
            }`}
            size="sm"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{commonUiCopy.bookAppointment[language]}</span>
          </ButtonLink>
        </div>
      </div>
    </Card>
  )
}
