import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthGuard } from '@/features/auth/AuthGuard'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { LoginPage } from '@/features/auth/LoginPage'
import { SignupPage } from '@/features/auth/SignupPage'

const DashboardPage = lazy(() =>
  import('@/features/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage }))
)
const AnalyticsPage = lazy(() =>
  import('@/features/analytics/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage }))
)
const PatientsPage = lazy(() =>
  import('@/features/patients/PatientsPage').then((m) => ({ default: m.PatientsPage }))
)
const PatientDetailPage = lazy(() =>
  import('@/features/patients/PatientDetailPage').then((m) => ({ default: m.PatientDetailPage }))
)

function PageFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-primary-container border-t-transparent rounded-full animate-spin" />
        <p className="font-pill-callout text-pill-callout text-on-surface-variant">Loading...</p>
      </div>
    </div>
  )
}

export function AppRouter() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/dashboard"
          element={
            <AuthGuard>
              <ErrorBoundary>
                <Suspense fallback={<PageFallback />}>
                  <DashboardPage />
                </Suspense>
              </ErrorBoundary>
            </AuthGuard>
          }
        />
        <Route
          path="/analytics"
          element={
            <AuthGuard>
              <ErrorBoundary>
                <Suspense fallback={<PageFallback />}>
                  <AnalyticsPage />
                </Suspense>
              </ErrorBoundary>
            </AuthGuard>
          }
        />
        <Route
          path="/patients"
          element={
            <AuthGuard>
              <ErrorBoundary>
                <Suspense fallback={<PageFallback />}>
                  <PatientsPage />
                </Suspense>
              </ErrorBoundary>
            </AuthGuard>
          }
        />
        <Route
          path="/patients/:id"
          element={
            <AuthGuard>
              <ErrorBoundary>
                <Suspense fallback={<PageFallback />}>
                  <PatientDetailPage />
                </Suspense>
              </ErrorBoundary>
            </AuthGuard>
          }
        />

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
