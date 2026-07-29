import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import SettingsModal from '../components/SettingsModal';
import LoginModal from '../components/LoginModal';
import { useEmployeeStore } from '../store/useEmployeeStore';
import { useUIStore } from '../store/useUIStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { useCameraStore } from '../store/useCameraStore';
import { useLogStore } from '../store/useLogStore';
import { useAuthStore } from '../store/useAuthStore';
import { Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

export const DashboardLayout: React.FC = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const tickTimers = useEmployeeStore((s) => s.tickTimers);
  const tickAiFps = useUIStore((s) => s.tickAiFps);
  const showSettingsModal = useUIStore((s) => s.showSettingsModal);
  const setShowSettingsModal = useUIStore((s) => s.setShowSettingsModal);
  const showLoginModal = useUIStore((s) => s.showLoginModal);
  const setShowLoginModal = useUIStore((s) => s.setShowLoginModal);
  const settings = useSettingsStore((s) => s.settings);
  const updateSettings = useSettingsStore((s) => s.updateSettings);

  const resetEmployees = useEmployeeStore((s) => s.resetToDefaults);
  const resetCameras = useCameraStore((s) => s.resetToDefaults);
  const resetLogs = useLogStore((s) => s.resetToDefaults);
  const resetSettings = useSettingsStore((s) => s.resetToDefaults);

  useEffect(() => {
    const interval = setInterval(() => {
      tickTimers();
      tickAiFps();
    }, 1000);
    return () => clearInterval(interval);
  }, [tickTimers, tickAiFps]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleResetDatabase = () => {
    if (confirm("Haqiqatdan ham bazani dastlabki holatga qaytarmoqchimisiz? Barcha qo'shilgan va tahrirlangan xodimlar va kameralar o'chiriladi.")) {
      resetEmployees();
      resetCameras();
      resetLogs();
      resetSettings();
      setShowSettingsModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#0f172a',
          color: '#f1f5f9',
          border: '1px solid #1e293b',
        }
      }} />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <Outlet />
      </main>

      {showSettingsModal && (
        <SettingsModal
          settings={settings}
          onSaveSettings={(newSettings) => updateSettings(newSettings)}
          onClose={() => setShowSettingsModal(false)}
          onResetDatabase={handleResetDatabase}
        />
      )}

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />

      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        SmartVision FaceID Workplace Analytics & RTSP Manager • Persistent Database Connected
      </footer>
    </div>
  );
};
