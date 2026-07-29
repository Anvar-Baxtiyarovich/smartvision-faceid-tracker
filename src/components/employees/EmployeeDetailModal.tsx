import React from 'react';
import type { Employee } from '../../types';
import { formatDuration } from '../../utils/formatters';
import { Fingerprint, Clock, Edit3 } from 'lucide-react';

interface EmployeeDetailModalProps {
  selectedEmp: Employee | null;
  onEdit: (emp: Employee, e: React.MouseEvent) => void;
}

const EmployeeDetailModal: React.FC<EmployeeDetailModalProps> = ({ selectedEmp, onEdit }) => {
  if (!selectedEmp) return null;

  return (
    <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-md space-y-5">
      <div className="flex items-center space-x-4 border-b border-slate-800 pb-4">
        <img src={selectedEmp.avatar} alt={selectedEmp.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-500/50 shadow-lg" />
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-white text-lg">{selectedEmp.name}</h3>
            <button
              onClick={e => onEdit(selectedEmp, e)}
              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-400">{selectedEmp.position}</p>
          <div className="flex items-center space-x-2 mt-1">
            {selectedEmp.faceColorSignature && selectedEmp.faceColorSignature.length > 0 ? (
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                Face ID Active ({selectedEmp.faceColorSignature.length}-D)
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                Face ID Yo'q — Lokal Rasm Yuklang
              </span>
            )}
            <span className="text-xs text-slate-400">{selectedEmp.id}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
          <Fingerprint className="w-4 h-4 text-cyan-400" />
          <span>Face Color Signature (432-D)</span>
        </h4>
        <p className="text-[11px] text-slate-400">
          {selectedEmp.faceColorSignature && selectedEmp.faceColorSignature.length > 0
            ? "Bu vektor xodimning yuzini webcam va videoda avtomatik tanish uchun ishlatiladi:"
            : "Hozircha bu xodim uchun yuz imzosi yaratilmagan. Tahrirlash → Lokal rasm yuklab, yuz imzosi yarating."}
        </p>

        {selectedEmp.faceColorSignature && selectedEmp.faceColorSignature.length > 0 ? (
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] text-cyan-300 grid grid-cols-6 gap-1 max-h-36 overflow-y-auto">
            {selectedEmp.faceColorSignature.slice(0, 48).map((val, idx) => (
              <div key={idx} className="p-0.5 rounded bg-slate-900 border border-slate-800 text-center">
                {val.toFixed(3)}
              </div>
            ))}
            {selectedEmp.faceColorSignature.length > 48 && (
              <div className="col-span-6 text-center text-slate-500 text-[10px] pt-1">
                ... yana {selectedEmp.faceColorSignature.length - 48} ta qiymat
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-slate-950 border border-amber-500/30 font-mono text-[10px] text-amber-300 text-center">
            Yuz imzosi mavjud emas
          </div>
        )}
      </div>

      <div className="space-y-3 border-t border-slate-800 pt-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
          <Clock className="w-4 h-4 text-purple-400" />
          <span>Bugungi Vaqt Taqsimoti</span>
        </h4>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
            <span className="text-slate-400 block text-[10px]">ISH STOLIDA ISHLASH</span>
            <strong className="text-emerald-400 text-sm font-mono">{formatDuration(selectedEmp.deskWorkingSec)}</strong>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30">
            <span className="text-slate-400 block text-[10px]">STOLDA BEKORCHI</span>
            <strong className="text-amber-400 text-sm font-mono">{formatDuration(selectedEmp.deskIdleSec)}</strong>
          </div>
          <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/30">
            <span className="text-slate-400 block text-[10px]">XONADA YURISH</span>
            <strong className="text-blue-400 text-sm font-mono">{formatDuration(selectedEmp.roomWalkingSec)}</strong>
          </div>
          <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30">
            <span className="text-slate-400 block text-[10px]">KORIDORDA YURISH</span>
            <strong className="text-purple-400 text-sm font-mono">{formatDuration(selectedEmp.corridorSec)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailModal;
