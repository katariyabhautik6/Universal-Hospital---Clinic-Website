import type { ReactNode } from 'react'
import { cn } from '@/utilities/storage'

export type BadgeVariant = 'neutral' | 'brand' | 'accent' | 'gold' | 'outline'

export interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-muted text-ink-secondary border border-border-subtle',
  brand: 'bg-brand-tint text-brand-primary border border-brand-primary/18',
  accent: 'bg-accent-tint text-brand-accent border border-brand-accent/22',
  gold: 'bg-gold-tint text-[#9b3f0c] border border-brand-gold/30 dark:text-[#fed7aa]',
  outline: 'bg-transparent text-ink-secondary border border-border-strong',
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide whitespace-nowrap',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
