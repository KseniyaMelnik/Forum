import type { ReactNode } from 'react';
import { Component } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
    this.handleRetry = this.handleRetry.bind(this);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleRetry() {
    this.setState({ hasError: false, error: undefined });
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return <>{this.props.fallback}</>;

      return (
        <div className="min-h-screen w-full flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-gray-900 border border-gray-800 rounded-2xl p-6 text-gray-100 space-y-3">
            <h2 className="text-xl font-semibold">Something went wrong</h2>
            <p className="text-gray-300">
              An unexpected error occurred. You can try to continue working with the app.
            </p>
            <div className="flex gap-2">
              <button
                onClick={this.handleRetry}
                className="py-2 px-4 rounded-xl bg-gray-800 border border-gray-700 hover:bg-gray-700 transition"
              >
                Try again
              </button>
              <button
                onClick={() => window.location.reload()}
                className="py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition"
              >
                Reload page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
