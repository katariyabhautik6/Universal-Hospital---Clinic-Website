import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/utilities/storage'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverted'
export type ButtonSize = 'sm' | 'md' | 'lg'

const baseClasses =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-medium transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none whitespace-nowrap disabled:pointer-events-none disabled:opacity-50'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#164584] via-[#1c56a1] to-[#2466ba] text-white shadow-[0_10px_22px_-8px_rgba(24,74,140,0.42)] hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-8px_rgba(24,74,140,0.5)] active:translate-y-0 active:scale-[0.98] before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:w-1/2 before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-[#fed7aa]/35 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-[320%] dark:from-[#7eb4f5] dark:via-[#64a2f0] dark:to-[#4f88cf] dark:text-[#0b1b33]',
  secondary:
    'bg-brand-tint text-brand-primary border border-brand-primary/20 hover:-translate-y-0.5 hover:border-brand-accent/45 hover:bg-medical-100 hover:shadow-sm active:translate-y-0 dark:hover:bg-brand-primary/20',
  outline:
    'bg-surface text-ink-primary border border-border-strong hover:-translate-y-0.5 hover:border-[#df6e24]/55 hover:bg-[#fff4e6] hover:text-[#9b3f0c] hover:shadow-sm active:translate-y-0 dark:hover:bg-surface-muted dark:hover:text-[#fdba74]',
  ghost:
    'text-ink-secondary hover:bg-brand-tint/60 hover:text-brand-primary active:scale-[0.98]',
  inverted:
    'bg-[#184a8c] text-white border border-[#184a8c] shadow-[0_10px_26px_-6px_rgba(24,74,140,0.28)] hover:-translate-y-0.5 hover:bg-[#133b70] hover:shadow-[0_16px_32px_-8px_rgba(24,74,140,0.34)] active:translate-y-0 active:scale-[0.98] before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:w-1/2 before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-[#fed7aa]/22 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-[320%] dark:bg-white dark:text-[#164584] dark:border-white',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 text-sm',
  md: 'min-h-[44px] px-5 text-sm',
  lg: 'min-h-[48px] px-6 text-base',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

export interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </Link>
  )
}
