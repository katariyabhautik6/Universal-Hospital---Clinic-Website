import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/utilities/storage'

const fieldBaseClasses =
  'w-full rounded-xl border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/80 transition-colors focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15 min-h-[44px]'

export interface FieldLabelProps {
  htmlFor: string
  label: string
  hint?: string
}

export function FieldLabel({ htmlFor, label, hint }: FieldLabelProps) {
  return (
    <div className="mb-1.5 flex items-baseline justify-between gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink-primary">
        {label}
      </label>
      {hint && <span className="text-xs text-ink-muted">{hint}</span>}
    </div>
  )
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  id: string
}

export function Input({ label, hint, id, className, ...props }: InputProps) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} hint={hint} />
      <input id={id} className={cn(fieldBaseClasses, className)} {...props} />
    </div>
  )
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  hint?: string
  id: string
}

export function Select({ label, hint, id, className, children, ...props }: SelectProps) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} hint={hint} />
      <select id={id} className={cn(fieldBaseClasses, 'pr-9', className)} {...props}>
        {children}
      </select>
    </div>
  )
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hint?: string
  id: string
}

export function Textarea({ label, hint, id, className, ...props }: TextareaProps) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} hint={hint} />
      <textarea
        id={id}
        className={cn(fieldBaseClasses, 'min-h-[112px] resize-y py-3', className)}
        {...props}
      />
    </div>
  )
}
