import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { GuidelineLanguage } from '@/types/hospital.types'
import { STORAGE_KEYS } from '@/utilities/storage'
import {
  GuidelineLanguageContext,
  type GuidelineLanguageContextValue,
} from '@/hooks/useGuidelineLanguage'

interface GuidelineLanguageProviderProps {
  children: ReactNode
}

export function GuidelineLanguageProvider({ children }: GuidelineLanguageProviderProps) {
  const [language, setStoredLanguage] = useLocalStorage<GuidelineLanguage>(
    STORAGE_KEYS.guidelineLanguage,
    'en',
  )

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback(
    (next: GuidelineLanguage) => {
      setStoredLanguage(next)
    },
    [setStoredLanguage],
  )

  const value = useMemo<GuidelineLanguageContextValue>(
    () => ({ language, setLanguage }),
    [language, setLanguage],
  )

  return (
    <GuidelineLanguageContext.Provider value={value}>
      {children}
    </GuidelineLanguageContext.Provider>
  )
}
