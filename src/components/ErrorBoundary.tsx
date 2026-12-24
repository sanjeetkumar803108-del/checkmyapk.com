import React from 'react';

interface State { hasError: boolean }

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('CheckMyAPK UI error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main style={{ maxWidth: 560, margin: '12vh auto', padding: 24, textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>Something went wrong</h1>
        <p style={{ opacity: 0.75, lineHeight: 1.6 }}>
          The scanner hit an unexpected error. Your uploaded file was not stored.
          Please reload and try again.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{ marginTop: 20, padding: '10px 20px', borderRadius: 8, border: 0, background: '#10b981', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
        >
          Reload CheckMyAPK
        </button>
      </main>
    );
  }
}
