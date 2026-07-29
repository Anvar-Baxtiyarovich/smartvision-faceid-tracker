import React, { useState } from 'react';
import type { Employee } from '../types';
import { formatDuration, downloadCSV } from '../utils/formatters';
import { FileText, Printer, ShieldCheck, FileSpreadsheet } from 'lucide-react';

interface ReportExportProps {
  employees: Employee[];
}

export const ReportExport: React.FC<ReportExportProps> = ({ employees }) => {
  const [selectedDate] = useState<string>('2026-07-29');

  const handleExportCSV = () => {
    const headers = [
      "Xodim ID",
      "Ism Familiya",
      "Lavozim",
      "Bo'lim",
      "Ish Stolida Ishlash (sekund)",
      "Ish Stolida Bekorchi (sekund)",
      "Xonada Bekor Yurish (sekund)",
      "Koridorda Yurish (sekund)",
      "Re-ID Mos Kelish Soni",
      "Samadorlik Foizi"
    ];

    const rows = employees.map(emp => {
      const total = emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec;
      const eff = total > 0 ? Math.round((emp.deskWorkingSec / total) * 100) : 0;
      return [
        emp.id,
        `"${emp.name}"`,
        `"${emp.position}"`,
        `"${emp.department}"`,
        emp.deskWorkingSec.toString(),
        emp.deskIdleSec.toString(),
        emp.roomWalkingSec.toString(),
        emp.corridorSec.toString(),
        emp.reIdMatchesCount.toString(),
        `${eff}%`
      ];
    });

    downloadCSV(`xodimlar_ish_vaqti_hisobot_${selectedDate}.csv`, [headers, ...rows]);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <FileText className="w-6 h-6 text-cyan-400" />
            <span>Hisobotlarni Shakllantirish va Yuklab Olish</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Xodimlarning kunlik/haftalik ish vaqti hisobotini Excel (CSV) va Chop etish (PDF) shaklida oling.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/20 flex items-center space-x-2 shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Excel (CSV) Yuklab Olish</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center space-x-2 shrink-0"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Chop Etish / PDF</span>
          </button>
        </div>
      </div>

      <div id="printable-report" className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              <h3 className="text-2xl font-black text-white">SmartVision Workplace Analytics Report</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Rasmiy Face ID va IP Kameralar Ish Vaqti Monitoring Hisoboti
            </p>
          </div>

          <div className="text-right text-xs space-y-1 font-mono text-slate-400">
            <div>Sana: <strong className="text-white">{selectedDate}</strong></div>
            <div>Tizim versiyasi: <strong className="text-cyan-400">FaceID Re-ID v2.4</strong></div>
            <div>Barcha Kameralar: <strong className="text-emerald-400">FAOL</strong></div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-3">Xodim ID / Ismi</th>
                <th className="py-3 px-3">Boʻlim & Lavozim</th>
                <th className="py-3 px-3">Ish Stolida</th>
                <th className="py-3 px-3">Bekorchi Vaqt</th>
                <th className="py-3 px-3">Koridorda</th>
                <th className="py-3 px-3">Xonada Yurish</th>
                <th className="py-3 px-3 text-center">Re-ID Match</th>
                <th className="py-3 px-3 text-right">Samadorlik</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-200">
              {employees.map(emp => {
                const totalSec = emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec;
                const effScore = totalSec > 0 ? Math.round((emp.deskWorkingSec / totalSec) * 100) : 0;

                return (
                  <tr key={emp.id} className="hover:bg-slate-800/40 transition-all">
                    <td className="py-3 px-3">
                      <div className="flex items-center space-x-2.5">
                        <img src={emp.avatar} alt={emp.name} className="w-8 h-8 rounded-lg object-cover border border-slate-700" />
                        <div>
                          <div className="font-bold text-white">{emp.name}</div>
                          <div className="text-[10px] text-cyan-400 font-mono">{emp.id}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <div className="font-medium text-slate-200">{emp.department}</div>
                      <div className="text-[10px] text-slate-400">{emp.position}</div>
                    </td>

                    <td className="py-3 px-3 font-mono font-bold text-emerald-400">
                      {formatDuration(emp.deskWorkingSec)}
                    </td>

                    <td className="py-3 px-3 font-mono text-amber-400">
                      {formatDuration(emp.deskIdleSec)}
                    </td>

                    <td className="py-3 px-3 font-mono text-purple-400">
                      {formatDuration(emp.corridorSec)}
                    </td>

                    <td className="py-3 px-3 font-mono text-blue-400">
                      {formatDuration(emp.roomWalkingSec)}
                    </td>

                    <td className="py-3 px-3 text-center font-mono text-cyan-400 font-bold">
                      {emp.reIdMatchesCount}x
                    </td>

                    <td className="py-3 px-3 text-right">
                      <span className={`px-2 py-1 rounded font-bold font-mono ${
                        effScore >= 70 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {effScore}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Ushbu hisobot AI Face ID va InsightFace 512D Vector match tizimi tomonidan avtomatik tasdiqlangan.</span>
          </div>
          <span className="font-mono text-cyan-400">SmartVision Automated Verification</span>
        </div>
      </div>
    </div>
  );
};
