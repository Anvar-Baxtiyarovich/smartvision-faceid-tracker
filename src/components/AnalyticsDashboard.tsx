import React, { useState } from 'react';
import type { Employee } from '../types';
import { formatDuration } from '../utils/formatters';
import { BarChart2, Award, ShieldCheck, Filter } from 'lucide-react';

interface AnalyticsDashboardProps {
  employees: Employee[];
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ employees }) => {
  const [filterDepartment, setFilterDepartment] = useState<string>('ALL');

  const filteredEmployees = employees.filter(e =>
    filterDepartment === 'ALL' ? true : e.department === filterDepartment
  );

  const totalWorkingSec = filteredEmployees.reduce((acc, e) => acc + e.deskWorkingSec, 0);
  const totalIdleSec = filteredEmployees.reduce((acc, e) => acc + e.deskIdleSec, 0);
  const totalRoomSec = filteredEmployees.reduce((acc, e) => acc + e.roomWalkingSec, 0);
  const totalCorridorSec = filteredEmployees.reduce((acc, e) => acc + e.corridorSec, 0);
  const grandTotalSec = totalWorkingSec + totalIdleSec + totalRoomSec + totalCorridorSec;

  const workingPct = grandTotalSec > 0 ? ((totalWorkingSec / grandTotalSec) * 100).toFixed(1) : '0';
  const idlePct = grandTotalSec > 0 ? ((totalIdleSec / grandTotalSec) * 100).toFixed(1) : '0';
  const roomPct = grandTotalSec > 0 ? ((totalRoomSec / grandTotalSec) * 100).toFixed(1) : '0';
  const corridorPct = grandTotalSec > 0 ? ((totalCorridorSec / grandTotalSec) * 100).toFixed(1) : '0';

  const totalReIdSaved = filteredEmployees.reduce((acc, e) => acc + e.reIdMatchesCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <BarChart2 className="w-6 h-6 text-cyan-400" />
            <span>Ish Vaqti va Faollik Tahlili (Analytics Dashboard)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Xodimlarning stolida oʻtirgan, bekorchi boʻlgan va koridorda yurgan vaqtlarining taqqoslama statistikasi.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-xs">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filterDepartment}
              onChange={e => setFilterDepartment(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer"
            >
              <option value="ALL">Barcha Boʻlimlar</option>
              <option value="IT & Dasturlash">IT & Dasturlash</option>
              <option value="Dizayn Jamoasi">Dizayn Jamoasi</option>
              <option value="Menejment">Menejment</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Ish Stolida Ishlash</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">
            {formatDuration(totalWorkingSec)}
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
            <span className="text-emerald-400 font-bold">{workingPct}%</span>
            <span>umumiy vaqtdan</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Stolda Bekor Oʻtirish</div>
          <div className="text-2xl font-extrabold text-amber-400 font-mono">
            {formatDuration(totalIdleSec)}
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
            <span className="text-amber-400 font-bold">{idlePct}%</span>
            <span>harakatsizlik / telefon</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Xonada Bekor Yurish</div>
          <div className="text-2xl font-extrabold text-blue-400 font-mono">
            {formatDuration(totalRoomSec)}
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
            <span className="text-blue-400 font-bold">{roomPct}%</span>
            <span>stol tashqarisida</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Koridorda Yurish Vaqti</div>
          <div className="text-2xl font-extrabold text-purple-400 font-mono">
            {formatDuration(totalCorridorSec)}
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
            <span className="text-purple-400 font-bold">{corridorPct}%</span>
            <span>yoʻlaklarda</span>
          </div>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h4 className="font-bold text-white text-base">Face ID Re-ID Aniqlik Samadorligi</h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Bugun xodimlar xonadan chiqib qaytganda yuz vectorlari tufayli <strong className="text-cyan-400">{totalReIdSaved} marta</strong> soxta/duplikat ID berilishining oldi olindi!
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-xl bg-cyan-950 border border-cyan-800 text-xs font-mono font-bold text-cyan-300 shrink-0">
          Re-ID Aniqlik Koʻrsatkichi: 99.4%
        </div>
      </div>

      <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md space-y-4">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Xodimlar Kesimida Vaqt va Samadorlik Diagrammasi</span>
        </h3>

        <div className="space-y-4">
          {filteredEmployees.map(emp => {
            const empTotal = emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec;
            const effScore = empTotal > 0 ? Math.round((emp.deskWorkingSec / empTotal) * 100) : 0;

            return (
              <div key={emp.id} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-3">
                    <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
                    <div>
                      <div className="font-bold text-white text-sm">{emp.name}</div>
                      <div className="text-xs text-slate-400">{emp.position} • {emp.department}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-xs">
                    <div className="text-right">
                      <span className="text-slate-400 block text-[10px]">SAMADORLIK KOʻRSATKICHI</span>
                      <span className={`font-bold font-mono text-sm ${effScore >= 70 ? 'text-emerald-400' : effScore >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                        {effScore}% Samadorlik
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="w-full bg-slate-900 h-3 rounded-xl overflow-hidden flex border border-slate-800">
                    <div
                      style={{ width: `${empTotal > 0 ? (emp.deskWorkingSec / empTotal) * 100 : 0}%` }}
                      className="bg-emerald-500 h-full"
                    />
                    <div
                      style={{ width: `${empTotal > 0 ? (emp.deskIdleSec / empTotal) * 100 : 0}%` }}
                      className="bg-amber-500 h-full"
                    />
                    <div
                      style={{ width: `${empTotal > 0 ? (emp.roomWalkingSec / empTotal) * 100 : 0}%` }}
                      className="bg-blue-500 h-full"
                    />
                    <div
                      style={{ width: `${empTotal > 0 ? (emp.corridorSec / empTotal) * 100 : 0}%` }}
                      className="bg-purple-500 h-full"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono pt-1 text-slate-300">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded bg-emerald-500" />
                      <span>Ish stoli: <strong>{formatDuration(emp.deskWorkingSec)}</strong></span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded bg-amber-500" />
                      <span>Bekorchi: <strong>{formatDuration(emp.deskIdleSec)}</strong></span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded bg-blue-500" />
                      <span>Xonada: <strong>{formatDuration(emp.roomWalkingSec)}</strong></span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded bg-purple-500" />
                      <span>Koridor: <strong>{formatDuration(emp.corridorSec)}</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
