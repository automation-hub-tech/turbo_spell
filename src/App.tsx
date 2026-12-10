import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminPage } from './pages/AdminPage';
import { ChildPage } from './pages/ChildPage';
import { HomePage } from './pages/HomePage';

type BoundaryProps = { children: ReactNode };
type BoundaryState = { error: Error | null };

class ErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="page">
          <section className="panel">
            <h1>賽道暫時打滑了</h1>
            <p>請重新整理頁面，再試一次。</p>
            <button className="btn btn-yellow btn-xl" type="button" onClick={() => window.location.reload()}>
              重新整理
            </button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/darren" element={<ChildPage key="darren" childId="darren" />} />
        <Route path="/jasper" element={<ChildPage key="jasper" childId="jasper" />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}
