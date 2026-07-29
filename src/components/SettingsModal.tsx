import React from 'react';
import type { AISettings } from '../types';
import { Sliders, ShieldCheck, Cpu, Check, RefreshCcw, Trash2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface SettingsModalProps {
  settings: AISettings;
  onSaveSettings: (settings: AISettings) => void;
  onClose: () => void;
  onResetDatabase?: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onSaveSettings,
  onClose,
  onResetDatabase
}) => {
  const { t } = useLanguage();
  const [current, setCurrent] = React.useState<AISettings>(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(current);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <span>{t('settings.title')}</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-xs">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-slate-200 font-semibold flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t('settings.cosineThreshold')}</span>
              </label>
              <span className="font-mono font-bold text-emerald-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                {current.cosineThreshold}
              </span>
            </div>
            <input
              type="range"
              min="0.30"
              max="0.80"
              step="0.01"
              value={current.cosineThreshold}
              onChange={e => setCurrent({ ...current, cosineThreshold: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-slate-200 font-semibold flex items-center space-x-1.5">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>{t('settings.yoloConfidence')}</span>
              </label>
              <span className="font-mono font-bold text-cyan-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                {current.yoloConfidence}
              </span>
            </div>
            <input
              type="range"
              min="0.25"
              max="0.90"
              step="0.05"
              value={current.yoloConfidence}
              onChange={e => setCurrent({ ...current, yoloConfidence: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <label className="text-slate-200 font-semibold block">
              {t('settings.idleTimeout')}
            </label>
            <input
              type="number"
              value={current.idleTimeoutSec}
              onChange={e => setCurrent({ ...current, idleTimeoutSec: parseInt(e.target.value) || 60 })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono"
            />
          </div>

          {/* Danger Zone / Database Reset */}
          {onResetDatabase && (
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <label className="text-rose-400 font-semibold flex items-center space-x-1.5">
                <Trash2 className="w-4 h-4 text-rose-400" />
                <span>{t('settings.resetDb')}</span>
              </label>
              <div className="flex items-center justify-between bg-rose-950/20 border border-rose-500/20 p-3 rounded-xl">
                <p className="text-[11px] text-slate-400 max-w-[280px]">
                  {t('settings.resetDbDesc')}
                </p>
                <button
                  type="button"
                  onClick={onResetDatabase}
                  className="px-3 py-2 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-semibold flex items-center space-x-1.5 transition-all"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>{t('settings.resetDb')}</span>
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              {t('settings.cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-semibold flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{t('settings.save')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsModal;
