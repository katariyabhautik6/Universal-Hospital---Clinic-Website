import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme, type ThemePreference } from '@/hooks/useTheme'
import { cn } from '@/utilities/storage'

export interface ThemeToggleProps {
  variant?: 'icon' | 'segmented'
  className?: string
}

const options: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
]

export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const { preference, resolvedTheme, setPreference, toggleTheme } = useTheme()

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label="Theme preference"
        className={cn(
          'inline-flex items-center rounded-xl border border-border-subtle bg-surface-muted p-1',
          className,
        )}
      >
        {options.map(({ value, label, icon: Icon }) => {
          const isActive = preference === value
          return (
            <button
              key={value}
              type="button"
              onClick={() => setPreference(value)}
              aria-pressed={isActive}
              className={cn(
                'inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-[background-color,color,box-shadow] cursor-pointer',
                isActive
                  ? 'bg-surface text-ink-primary shadow-xs'
                  : 'text-ink-muted hover:text-ink-primary',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-ink-primary cursor-pointer',
        className,
      )}
    >
      {resolvedTheme === 'dark' ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  )
}
