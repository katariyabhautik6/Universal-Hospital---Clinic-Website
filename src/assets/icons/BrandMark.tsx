import type { SVGProps } from 'react'

export interface BrandMarkProps extends SVGProps<SVGSVGElement> {
  /** Render the monochrome mark when placed inside dark or colored containers. */
  variant?: 'default' | 'inverted'
}

/**
 * Minimal architectural medical cross with a soft teal meridian core.
 * Replace this SVG when customizing for a different hospital brand.
 */
export function BrandMark({ variant = 'default', className, ...props }: BrandMarkProps) {
  const isInverted = variant === 'inverted'

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        width="36"
        height="36"
        rx="10"
        fill={isInverted ? 'rgba(22,70,130,0.12)' : 'var(--brand-primary)'}
      />
      <path
        d="M18 8.5v19M8.5 18h19"
        stroke={isInverted ? '#164682' : '#FFFFFF'}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle
        cx="18"
        cy="18"
        r="3.2"
        fill={isInverted ? '#E2742B' : '#FF9933'}
      />
    </svg>
  )
}
