import type { ReactNode } from 'react'
import { Reveal } from '@/components/common/Reveal'
import { cn } from '@/utilities/storage'

export type ContainerSize = 'default' | 'narrow' | 'wide'

export interface ContainerProps {
  children: ReactNode
  className?: string
  size?: ContainerSize
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: 'max-w-6xl',
  default: 'max-w-none',
  wide: 'max-w-none',
}

export function Container({ children, className, size = 'default' }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-10',
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </div>
  )
}

export type SectionTone = 'default' | 'muted' | 'tint' | 'kesari' | 'green'
export type SectionSpacing = 'compact' | 'default' | 'spacious'

export interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  tone?: SectionTone
  spacing?: SectionSpacing
}

const toneClasses: Record<SectionTone, string> = {
  default: 'bg-canvas',
  muted: 'bg-surface-muted border-y border-border-subtle',
  tint: 'bg-brand-tint/60 border-y border-border-subtle',
  kesari:
    'bg-gradient-to-b from-[#fff3e4] via-[#fff8f0] to-[#ffffff] border-b border-[#f5d5b3]/70 dark:from-[#090909] dark:via-[#040404] dark:to-black dark:border-border-subtle',
  green:
    'bg-gradient-to-b from-[#f1faf4] via-[#e9f7ee] to-[#dff3e6] border-t border-[#bfe5cd] dark:from-black dark:via-[#070707] dark:to-[#0d0d0d] dark:border-border-subtle',
}

const spacingClasses: Record<SectionSpacing, string> = {
  compact: 'py-12 sm:py-16',
  default: 'py-16 sm:py-20 lg:py-24',
  spacious: 'py-20 sm:py-28 lg:py-32',
}

export function Section({
  id,
  children,
  className,
  tone = 'default',
  spacing = 'default',
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(toneClasses[tone], spacingClasses[spacing], className)}
    >
      {children}
    </section>
  )
}

export interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  title,
  description,
  action,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        isCentered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <Reveal direction="up" className={cn('max-w-2xl', isCentered && 'mx-auto')}>
        <h2 className="text-3xl font-semibold text-ink-primary sm:text-4xl leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
            {description}
          </p>
        )}
      </Reveal>
      {action && (
        <Reveal direction="right" delayMs={80} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  )
}
