import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ maxWidth: 640, margin: '80px auto', padding: '0 24px', fontFamily: 'Inter, sans-serif', color: '#1F242E' }}>
          <h1 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 400, marginBottom: 16 }}>
            Raffles Tuition Centre
          </h1>
          <p>
            Something went wrong while loading interactive features. Please reload the page, or contact us directly at{' '}
            <a href="tel:+6590012345">+65 9001 2345</a> or{' '}
            <a href="mailto:hello@rafflestuition.sg">hello@rafflestuition.sg</a>.
          </p>
        </main>
      );
    }

    return this.props.children;
  }
}
