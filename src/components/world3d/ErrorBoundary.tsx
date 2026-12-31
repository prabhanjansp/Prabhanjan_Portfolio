import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onFallbackToClassic?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('[3D Portfolio ErrorBoundary]', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-[100dvh] flex-col items-center justify-center bg-zinc-950 px-6 py-12 text-center text-zinc-100"
        >
          <div className="max-w-md rounded-2xl border border-rose-500/30 bg-zinc-900/95 p-8 shadow-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-400">
              {'// recovery mode'}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              3D World Encountered an Error
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              {this.state.errorMessage}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2 font-mono text-xs font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-95"
              >
                Retry 3D World
              </button>
              {this.props.onFallbackToClassic && (
                <button
                  type="button"
                  onClick={() => {
                    this.props.onFallbackToClassic?.();
                    this.handleReset();
                  }}
                  className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 font-mono text-xs font-semibold text-zinc-100 transition hover:border-orange-500/50 hover:bg-zinc-700"
                >
                  Back to 2D Portfolio
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
