import React from 'react';
import { Camera, Cpu, Users, ShieldCheck, Settings, LogOut, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';
import { useCameraStore } from '../store/useCameraStore';
import { useEmployeeStore } from '../store/useEmployeeStore';
import { useUIStore } from '../store/useUIStore';
import { useAuthStore } from '../store/useAuthStore';
import { useLocation, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  
  const cameras = useCameraStore(s => s.cameras);
  const employees = useEmployeeStore(s => s.employees);
  const aiFps = useUIStore(s => s.aiFps);
  const setShowSettingsModal = useUIStore(s => s.setShowSettingsModal);
  const currentUser = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);

  const location = useLocation();
  const navigate = useNavigate();

  const activeTab = location.pathname.includes('cameras') ? 'cameras'
    : location.pathname.includes('employees') ? 'employees'
    : location.pathname.includes('analytics') ? 'analytics'
    : 'live';

  const setActiveTab = (tab: string) => navigate(`/${tab}`);

  const onOpenSettings = () => setShowSettingsModal(true);
  const onLogout = () => {
    logout();
    navigate('/login');
  };

  const onlineCameras = cameras.filter(c => c.status === 'ONLINE').length;
  const activeEmployees = employees.filter(e => e.currentStatus !== 'OFFSITE').length;

  const role = currentUser?.role || 'ADMIN';

  // Role Badge Styling
  const getRoleBadge = () => {
    if (role === 'ADMIN') {
      return { bg: 'bg-amber-500/20 text-amber-300 border-amber-500/30', label: '👑 ADMIN' };
    }
    if (role === 'MANAGER') {
      return { bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30', label: '💼 MANAGER' };
    }
    return { bg: 'bg-purple-500/20 text-purple-300 border-purple-500/30', label: '🛡️ SECURITY' };
  };

  const roleBadge = getRoleBadge();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'uz', label: 'UZ', flag: '🇺🇿' },
    { code: 'ru', label: 'RU', flag: '🇷🇺' },
    { code: 'en', label: 'EN', flag: '🇬🇧' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-cyan-400 animate-pulse" />
                </div>
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  {t('header.title')}
                </h1>
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full border ${roleBadge.bg}`}>
                  {roleBadge.label}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {t('header.subtitle')}
              </p>
            </div>
          </div>

          {/* System HUD Status Stats */}
          <div className="hidden lg:flex items-center space-x-3 bg-slate-950/60 p-1.5 rounded-2xl border border-slate-800/80 text-xs">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
              <Camera className="w-4 h-4 text-emerald-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">{t('hud.cameras')}</span>
                <span className="font-bold text-white">{onlineCameras}/{cameras.length} {t('hud.active')}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
              <Users className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">{t('hud.activeEmployees')}</span>
                <span className="font-bold text-white">{activeEmployees}/{employees.length} {t('hud.people')}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
              <Cpu className="w-4 h-4 text-purple-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">{t('hud.aiFps')}</span>
                <span className="font-bold text-emerald-400">{aiFps} FPS</span>
              </div>
            </div>
          </div>

          {/* Nav Tabs & Language Selector & User Profile */}
          <div className="flex items-center space-x-3">
            <nav className="flex bg-slate-950/80 p-1 rounded-2xl border border-slate-800/80 text-sm">
              <button
                onClick={() => setActiveTab('live')}
                className={`px-3.5 py-2 rounded-xl font-medium transition-all ${
                  activeTab === 'live'
                    ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                }`}
              >
                {t('nav.live')}
              </button>

              {role === 'ADMIN' && (
                <button
                  onClick={() => setActiveTab('cameras')}
                  className={`px-3.5 py-2 rounded-xl font-medium transition-all ${
                    activeTab === 'cameras'
                      ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-600/25'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  {t('nav.cameras')}
                </button>
              )}

              {(role === 'ADMIN' || role === 'MANAGER') && (
                <button
                  onClick={() => setActiveTab('employees')}
                  className={`px-3.5 py-2 rounded-xl font-medium transition-all ${
                    activeTab === 'employees'
                      ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-600/25'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  {t('nav.employees')}
                </button>
              )}

              {(role === 'ADMIN' || role === 'MANAGER') && (
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`px-3.5 py-2 rounded-xl font-medium transition-all ${
                    activeTab === 'analytics'
                      ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-600/25'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  {t('nav.analytics')}
                </button>
              )}
            </nav>

            {/* Language Switcher */}
            <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <Globe className="w-3.5 h-3.5 text-cyan-400 ml-1.5 mr-0.5" />
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 rounded-lg font-bold transition-all ${
                    language === lang.code
                      ? 'bg-cyan-600 text-white shadow'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                  title={lang.label}
                >
                  {lang.flag} {lang.label}
                </button>
              ))}
            </div>

            {/* Active User Info Badge */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                alt="User"
                className="w-7 h-7 rounded-lg object-cover border border-slate-700"
              />
              <div className="hidden sm:block text-left">
                <div className="font-bold text-white text-[11px] leading-tight">
                  {currentUser?.name.split(' ')[0] || 'Admin'}
                </div>
                <div className="text-[9px] text-slate-400 font-mono">{currentUser?.role || 'ADMIN'}</div>
              </div>
            </div>

            {/* Log Out Button */}
            <button
              onClick={onLogout}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-rose-600/30 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-500/40 transition-all text-xs flex items-center space-x-1"
              title={t('logout')}
            >
              <LogOut className="w-4 h-4" />
            </button>

            {role === 'ADMIN' && (
              <button
                onClick={onOpenSettings}
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-all shadow-md"
                title={t('settings.title')}
              >
                <Settings className="w-5 h-5" />
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
