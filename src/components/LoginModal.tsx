import React, { useState } from 'react';
import type { User, UserRole } from '../types';
import { ShieldCheck, Lock, UserCheck, Key, ArrowRight, Crown, Briefcase, ShieldAlert } from 'lucide-react';
import { DEMO_USERS, useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('ADMIN');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);

  const login = useAuthStore(s => s.login);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSelectDemo = (u: User) => {
    setSelectedRole(u.role);
    setUsername(u.username);
    setPassword(`${u.username}123`);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = DEMO_USERS.find(u => u.role === selectedRole);
    if (found) {
      login(found);
      navigate('/live');
      onClose();
    } else {
      setError("Foydalanuvchi nomi yoki parol noto'g'ri.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Top Header */}
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-cyan-400" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">SmartVision AI Access Control</h3>
            <p className="text-xs text-slate-400">Tizimga kirish va Ruxsatlar darajasini tanlash</p>
          </div>
        </div>

        {/* Quick Demo Selectors */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            Demo Hisoblar (Bir Bosishda Tanlang):
          </label>
          <div className="grid grid-cols-3 gap-2">
            {DEMO_USERS.map(u => {
              const isSelected = selectedRole === u.role;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleSelectDemo(u)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-gradient-to-b from-cyan-950/80 to-slate-900 border-cyan-500/80 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    {u.role === 'ADMIN' ? (
                      <Crown className="w-4 h-4 text-amber-400" />
                    ) : u.role === 'MANAGER' ? (
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-purple-400" />
                    )}
                    {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />}
                  </div>
                  <div className="font-bold text-xs text-white">{u.role}</div>
                  <div className="text-[10px] text-slate-400 truncate">{u.name.split(' ')[0]}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1 flex items-center space-x-1.5">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Foydalanuvchi Nomi</span>
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1 flex items-center space-x-1.5">
              <Key className="w-3.5 h-3.5 text-cyan-400" />
              <span>Parol</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 font-medium text-center">
              {error}
            </div>
          )}

          {/* Role Summary Box */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="font-bold text-slate-200 flex items-center space-x-1.5">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ruxsatlar Imkoniyati ({selectedRole}):</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {selectedRole === 'ADMIN'
                ? "👑 Bosh Admin: To'liq ruxsat (Kameralar, Xodimlar CRUD, Sozlamalar, Analitika Hisobotlar)."
                : selectedRole === 'MANAGER'
                ? "💼 HR Menejer: Jonli kameralar, Xodimlarni ko'rish, Analitika (O'chirish va Sozlamalar taqiqlangan)."
                : "🛡️ Xavfsizlik Xodimi: Faqat Jonli Kameralar va Hodisalar Logi ko'rinadi."}
            </p>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              Bekor Qilish
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-semibold flex items-center space-x-1.5 shadow-lg shadow-cyan-600/25"
            >
              <span>Tizimga Kirish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
