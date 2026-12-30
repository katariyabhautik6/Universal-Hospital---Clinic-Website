import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled application error:', error, info.componentStack)
  }

  handleReload = () => {
    window.location.assign('/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh items-center bg-canvas py-16">
          <Container size="narrow" className="text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-accent uppercase">
              Service Interruption
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-ink-primary sm:text-4xl">
              Something went wrong displaying this page.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
              Please return to the home page to continue. Your saved browser preferences remain
              intact.
            </p>
            <div className="mt-8 flex justify-center">
              <Button onClick={this.handleReload}>Return Home</Button>
            </div>
          </Container>
        </div>
      )
    }

    return this.props.children
  }
}
