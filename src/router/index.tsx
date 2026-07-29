import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { ProtectedRoute } from './ProtectedRoute';
import GlobalErrorBoundary from '../components/GlobalErrorBoundary';

const LiveMonitoringPage = lazy(() => import('../components/live/LiveMonitoringPage'));
const CameraManager = lazy(() => import('../components/CameraManager'));
const EmployeesPage = lazy(() => import('../components/employees/EmployeesPage'));
const AttendanceAnalytics = lazy(() => import('../components/AttendanceAnalytics'));
const SettingsPage = lazy(() => import('../components/SettingsModal'));
const LoginPage = lazy(() => import('../components/LoginPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

const LoadingFallback = () => (
  <div className="flex h-full min-h-[50vh] w-full items-center justify-center bg-slate-950">
    <div className="flex flex-col items-center space-y-4">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-cyan-500"></div>
      <p className="text-sm text-slate-400 animate-pulse">SmartVision AI yuklanmoqda...</p>
    </div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/login',
    errorElement: <GlobalErrorBoundary />,
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: '/',
    errorElement: <GlobalErrorBoundary />,
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/live" replace />,
      },
      {
        path: 'live',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<LoadingFallback />}>
              <LiveMonitoringPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: 'cameras',
        element: (
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Suspense fallback={<LoadingFallback />}>
              <CameraManager />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: 'employees',
        element: (
          <ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}>
            <Suspense fallback={<LoadingFallback />}>
              <EmployeesPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: 'analytics',
        element: (
          <ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}>
            <Suspense fallback={<LoadingFallback />}>
              <AttendanceAnalytics />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
]);
