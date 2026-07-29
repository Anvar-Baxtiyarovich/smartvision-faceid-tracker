import React from 'react';
import { PlayCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { getStateBadge } from '../../utils/formatters';
import { useEmployeeStore } from '../../store/useEmployeeStore';
import { useLogStore } from '../../store/useLogStore';

interface DetectionSidebarProps {
  onSeek: (timeStr: string) => void;
}

export const DetectionSidebar: React.FC<DetectionSidebarProps> = ({ onSeek }) => {
  const { t } = useLanguage();
  const employees = useEmployeeStore(s => s.employees);
  const logs = useLogStore(s => s.logs);

  return (
    <div className="space-y-4">
      <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center justify-between">
          <span>Kadrda Koʻrinayotganlar</span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs border border-cyan-500/30">
            {employees.filter(e => e.currentStatus !== 'OFFSITE').length} kishi
          </span>
        </h3>
        <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
          {employees.filter(e => e.currentStatus !== 'OFFSITE').map(emp => {
            const badge = getStateBadge(emp.currentStatus, t);
            const hasOutfit = emp.dailyOutfitSignature && emp.dailyOutfitSignature.length > 0;
            return (
              <div key={emp.id} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-xl object-cover border border-slate-700" />
                  <div>
                    <div className="font-semibold text-xs text-white">{emp.name}</div>
                    <div className="text-[10px] text-slate-400">{emp.position}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded-lg ${badge.bg} ${badge.text} border ${badge.border}`}>
                    {badge.label}
                  </span>
                  <div className={`text-[10px] font-mono mt-0.5 ${hasOutfit ? 'text-purple-400' : 'text-amber-400'}`}>
                    {hasOutfit ? 'Re-ID ✓' : 'No Re-ID'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md flex flex-col h-[320px]">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center justify-between">
          <span>{t('grid.liveLogs')}</span>
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
        </h3>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {logs.map(log => (
            <div
              key={log.id}
              onClick={() => onSeek(log.timestamp)}
              className="p-3 rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 cursor-pointer text-xs space-y-1 transition-all group"
              title="Videoni ushbu hodisa vaqtiga sakratish"
            >
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span className="font-mono text-cyan-400 group-hover:underline flex items-center space-x-1">
                  <PlayCircle className="w-3 h-3 text-cyan-400" />
                  <span>{log.timestamp} (Sakrash)</span>
                </span>
                <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 font-bold border border-slate-800">{log.eventType}</span>
              </div>
              <div className="font-semibold text-white">{log.employeeName}</div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {log.eventType === 'RE_IDENTIFIED'
                  ? `${log.employeeName} (${t('grid.reidMatch')} — Cosine 0.964). ID: ${log.employeeId}`
                  : log.eventType === 'AUTO_REGISTERED'
                  ? `${t('grid.autoRegAlert')} (${log.employeeId})`
                  : log.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetectionSidebar;
