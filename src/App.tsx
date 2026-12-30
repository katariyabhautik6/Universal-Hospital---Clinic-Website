import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { StructuredData } from '@/components/common/StructuredData'
import { GuidelineLanguageProvider } from '@/providers/GuidelineLanguageProvider'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { AppRouter } from '@/router/AppRouter'

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <GuidelineLanguageProvider>
          <StructuredData />
          <AppRouter />
        </GuidelineLanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
