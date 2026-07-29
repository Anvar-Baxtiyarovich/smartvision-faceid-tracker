import React from 'react';
import type { Employee } from '../../types';
import { formatDuration, getStateBadge } from '../../utils/formatters';
import { Sparkles, Edit3, Trash2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useEmployeeStore } from '../../store/useEmployeeStore';

interface EmployeeCardProps {
  emp: Employee;
  isSelected: boolean;
  isAdmin: boolean;
  onClick: () => void;
  onEdit: (emp: Employee, e: React.MouseEvent) => void;
  onDelete: (emp: Employee, e: React.MouseEvent) => void;
}

const EmployeeCard: React.FC<EmployeeCardProps> = ({
  emp,
  isSelected,
  isAdmin,
  onClick,
  onEdit,
  onDelete
}) => {
  const { t } = useLanguage();
  const badge = getStateBadge(emp.currentStatus, t);
  const totalSec = emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec;
  const hasFaceId = emp.faceColorSignature && emp.faceColorSignature.length > 0;

  return (
    <div
      onClick={onClick}
      className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 relative ${
        isSelected
          ? 'bg-slate-900 border-cyan-500/80 shadow-2xl shadow-cyan-500/10'
          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
      }`}
    >
      {emp.isAutoRegistered && (
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold flex items-center space-x-1 animate-pulse">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Videodan Aniqlandi (Tahrirlang)</span>
        </div>
      )}

      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-700" />
            {emp.registeredFace && (
              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                hasFaceId 
                  ? 'bg-emerald-500 text-slate-950' 
                  : 'bg-amber-500 text-slate-950'
              }`} title={hasFaceId ? "Face ID Active — Kamerada taniladi" : "Face ID Yo'q — Lokal rasm yuklang"}>
                {hasFaceId ? '✓' : '!'}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-white text-sm">{emp.name}</h3>
              {isAdmin && (
                <>
                  <button
                    onClick={e => onEdit(emp, e)}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 transition-all border border-slate-700"
                    title="Tahrirlash"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={e => onDelete(emp, e)}
                    className="p-1 rounded bg-slate-800 hover:bg-rose-600 text-rose-400 hover:text-white transition-all border border-slate-700 hover:border-rose-500"
                    title="Bazadan o'chirish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
            <div className="text-xs text-slate-400">{emp.position}</div>
            <div className="text-[10px] font-mono mt-0.5 flex items-center space-x-2">
              <span className="text-cyan-400">{emp.id} • {emp.department}</span>
              {hasFaceId ? (
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold">FACE ID ✓</span>
              ) : (
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] font-bold">FACE ID YO'Q</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div>
        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
          {badge.label}
        </span>
      </div>

      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
        <div className="flex items-center justify-between text-slate-400">
          <span>Jami Ofisda Vaqti:</span>
          <strong className="text-white font-mono">{formatDuration(totalSec)}</strong>
        </div>

        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden flex">
          <div style={{ width: `${totalSec > 0 ? (emp.deskWorkingSec / totalSec) * 100 : 0}%` }} className="bg-emerald-400 h-full" />
          <div style={{ width: `${totalSec > 0 ? (emp.deskIdleSec / totalSec) * 100 : 0}%` }} className="bg-amber-400 h-full" />
          <div style={{ width: `${totalSec > 0 ? (emp.roomWalkingSec / totalSec) * 100 : 0}%` }} className="bg-blue-400 h-full" />
          <div style={{ width: `${totalSec > 0 ? (emp.corridorSec / totalSec) * 100 : 0}%` }} className="bg-purple-400 h-full" />
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
          <span className="text-emerald-400 font-medium">Stolda: {formatDuration(emp.deskWorkingSec)}</span>
          <span className="text-purple-400 font-medium">Koridor: {formatDuration(emp.corridorSec)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
        <span>Face ID Re-ID persistence:</span>
        <span className="font-bold text-emerald-400 font-mono">{emp.reIdMatchesCount} marta mos keldi</span>
      </div>
    </div>
  );
};

export default EmployeeCard;
