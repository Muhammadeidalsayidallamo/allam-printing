import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught React Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      const isFileProtocol = window.location.protocol === 'file:';

      return (
        <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl space-y-6">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 text-red-500 rounded-full flex items-center justify-center mx-auto text-3xl">
              ⚠️
            </div>
            
            <h1 className="text-2xl font-bold text-zinc-100">
              حدث خطأ أثناء تحميل التطبيق
            </h1>
            
            {isFileProtocol ? (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-amber-200 text-sm leading-relaxed text-right dir-rtl">
                <p className="font-bold mb-2">💡 تنبيه للفتح المباشر:</p>
                <p>
                  يبدو أنك تحاول فتح ملف HTML مباشرة من المتصفح (file:///). تطبيقات React و Vite تتطلب تشغيل خادم محلي مثل:
                </p>
                <code className="block bg-zinc-950 p-2 rounded my-2 text-sky-400 font-mono text-xs">
                  npm run dev
                </code>
                <p>أو فتح التطبيق عبر عنوان الخادم Localhost.</p>
              </div>
            ) : (
              <p className="text-zinc-400 text-sm">
                عذراً، حدث خطأ غير متوقع. يمكنك محاولة إعادة تحميل الصفحة.
              </p>
            )}

            {this.state.error && (
              <pre className="bg-zinc-950 text-xs text-red-400 p-3 rounded-lg overflow-x-auto text-left max-h-32 font-mono">
                {this.state.error.toString()}
              </pre>
            )}

            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 px-6 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-bold rounded-xl transition-all shadow-lg shadow-sky-500/20"
            >
              إعادة تحميل الصفحة
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
