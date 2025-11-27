
import './App.css'
import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

const UserLoginPage = lazy(() => import('./pages/LoginPage.tsx'));

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-slate-600">
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<UserLoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  )
}

export default App
