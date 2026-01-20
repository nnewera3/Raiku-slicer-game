import React from 'react'

interface ErrorBoundaryProps {
  children: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Game Error:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-raiku-black text-raiku-white p-4">
          <h1 className="text-4xl font-bold mb-4 text-raiku-neon">Oops! Something went wrong</h1>
          <p className="text-raiku-lightGrey mb-4">The game encountered an error. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-raiku-neon text-raiku-black font-bold rounded-xl hover:bg-raiku-white transition-colors"
          >
            Reload Game
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
