import { Link } from 'react-router-dom'
import { BrandMark } from '@/assets/icons/BrandMark'
import { hospitalConfig } from '@/config/hospital.config'
import { cn } from '@/utilities/storage'

export interface BrandLogoProps {
  className?: string
  variant?: 'default' | 'inverted'
  showTagline?: boolean
}

export function BrandLogo({
  className,
  variant = 'default',
  showTagline = false,
}: BrandLogoProps) {
  const isInverted = variant === 'inverted'

  return (
    <Link
      to="/"
      className={cn(
        'group inline-flex items-center gap-3 rounded-xl focus-visible:outline-offset-4',
        className,
      )}
      aria-label={`${hospitalConfig.name} home`}
    >
      <BrandMark
        variant={variant}
        className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.05rem] font-bold tracking-[-0.03em]',
            isInverted ? 'text-white' : 'text-ink-primary',
          )}
        >
          {hospitalConfig.shortName}
        </span>
        <span
          className={cn(
            'mt-0.5 text-xs font-medium tracking-[0.06em] uppercase',
            isInverted ? 'text-slate-300' : 'text-ink-muted',
          )}
        >
          {showTagline ? hospitalConfig.tagline : 'Hospital & Clinic'}
        </span>
      </span>
    </Link>
  )
}
