import { createContext, useContext } from 'react'
import type { GuidelineLanguage } from '@/types/hospital.types'

export interface GuidelineLanguageContextValue {
  language: GuidelineLanguage
  setLanguage: (language: GuidelineLanguage) => void
}

export const GuidelineLanguageContext = createContext<GuidelineLanguageContextValue | null>(null)

export function useGuidelineLanguage(): GuidelineLanguageContextValue {
  const context = useContext(GuidelineLanguageContext)
  if (!context) {
    throw new Error('useGuidelineLanguage must be used within a GuidelineLanguageProvider')
  }
  return context
}
