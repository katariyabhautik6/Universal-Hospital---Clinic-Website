import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { Section } from '@/components/ui/Section'
import { commonUiCopy, pagesUiCopy } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'

export function NotFoundPage() {
  useDocumentTitle('Page Not Found')
  const { language } = useGuidelineLanguage()

  return (
    <Section spacing="spacious" tone="kesari">
      <Container size="narrow" className="text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-brand-accent uppercase">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-ink-primary sm:text-5xl">
          {pagesUiCopy.notFound.title[language]}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-ink-secondary">
          {pagesUiCopy.notFound.desc[language]}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{pagesUiCopy.notFound.returnHome[language]}</span>
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            <span>{commonUiCopy.contactHospital[language]}</span>
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}
