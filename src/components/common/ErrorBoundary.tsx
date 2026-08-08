import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  declare props: Readonly<Props>;
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('EchoRoots Uncaught Exception:', error, errorInfo);
  }

  public handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#1E1B18] text-[#F5EDE4] flex items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md w-full p-8 rounded-3xl bg-[#2C2420] border border-[#C46A4A]/30 shadow-2xl space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#C46A4A]/15 border border-[#C46A4A]/30 flex items-center justify-center text-3xl">
              🏛️
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-wide">
                Momentary Heritage Disturbance
              </h1>
              <p className="text-xs text-[#F5EDE4]/70 leading-relaxed">
                EchoRoots encountered an unexpected rendering event. Your saved monuments and journey history remain completely safe.
              </p>
            </div>

            <button
              onClick={this.handleReload}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold text-xs uppercase tracking-widest hover:opacity-95 transition-all shadow-md cursor-pointer min-h-[44px]"
            >
              RELOAD ECHOROOTS
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
