import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { hospitalConfig } from '@/config/hospital.config'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { STORAGE_KEYS } from '@/utilities/storage'
import {
  ThemeContext,
  type ResolvedTheme,
  type ThemeContextValue,
  type ThemePreference,
} from '@/hooks/useTheme'

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [preference, setPreference] = useLocalStorage<ThemePreference>(
    STORAGE_KEYS.themePreference,
    hospitalConfig.defaults.theme,
  )
  const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)')

  const resolvedTheme: ResolvedTheme =
    preference === 'system' ? (systemPrefersDark ? 'dark' : 'light') : preference

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolvedTheme === 'dark')
    root.style.colorScheme = resolvedTheme

    const themeColorMeta = document.querySelector('meta[name="theme-color"]')
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        resolvedTheme === 'dark' ? '#000000' : '#ffffff',
      )
    }
  }, [resolvedTheme])

  const toggleTheme = useCallback(() => {
    setPreference((current) => {
      const effective =
        current === 'system' ? (systemPrefersDark ? 'dark' : 'light') : current
      return effective === 'dark' ? 'light' : 'dark'
    })
  }, [setPreference, systemPrefersDark])

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, setPreference, toggleTheme }),
    [preference, resolvedTheme, setPreference, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
