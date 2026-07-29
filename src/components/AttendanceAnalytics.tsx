import React, { useState } from 'react';
import type { Employee, ActivityLog } from '../types';
import { formatDuration, getStateBadge } from '../utils/formatters';
import { exportAttendanceToCSV, exportAttendanceToPDF } from '../utils/reportsExport';
import type { ReportPeriod } from '../utils/reportsExport';
import { BarChart3, Download, FileText, CheckCircle2, Clock, AlertTriangle, Users, Flame, Search, ShieldCheck, Calendar, Filter } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

import { useEmployeeStore } from '../store/useEmployeeStore';
import { useLogStore } from '../store/useLogStore';

export const AttendanceAnalytics: React.FC = () => {
  const employees = useEmployeeStore(s => s.employees);
  const logs = useLogStore(s => s.logs);
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');

  // Date and Period Filters
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [reportPeriod, setReportPeriod] = useState<ReportPeriod>('DAILY');

  const mult = reportPeriod === 'WEEKLY' ? 5 : reportPeriod === 'MONTHLY' ? 22 : 1;

  const filteredEmployees = employees.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'ALL' || e.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const totalEmp = employees.length;
  const presentEmp = employees.filter(e => e.currentStatus !== 'OFFSITE').length;
  const totalWorkingSec = employees.reduce((acc, e) => acc + e.deskWorkingSec, 0) * mult;
  const avgWorkingSec = totalEmp > 0 ? totalWorkingSec / totalEmp : 0;

  const lateCount = employees.filter(e => e.deskIdleSec > 300 || e.corridorSec > 600).length;

  // Dynamic Heatmap Columns according to selected Period Filter
  const getHeatmapColumns = () => {
    if (reportPeriod === 'DAILY') {
      return ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
    }
    if (reportPeriod === 'WEEKLY') {
      return ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    }
    return ['1-Hafta (1-7)', '2-Hafta (8-14)', '3-Hafta (15-21)', '4-Hafta (22-30)'];
  };

  const heatmapColumns = getHeatmapColumns();

  // Dynamic cell color generator based on period & index
  const getHeatmapCellClass = (emp: Employee, colIdx: number) => {
    if (emp.deskWorkingSec === 0) return 'bg-slate-800';

    if (reportPeriod === 'DAILY') {
      if (colIdx === 4) return 'bg-amber-500'; // Lunch / break time
      if ((colIdx + emp.name.length) % 3 === 0) return 'bg-emerald-400';
      if ((colIdx + emp.name.length) % 4 === 0) return 'bg-purple-500';
      return 'bg-emerald-600';
    }

    if (reportPeriod === 'WEEKLY') {
      if (colIdx === 5) return 'bg-amber-500'; // Saturday light shift
      if ((colIdx + emp.name.length) % 2 === 0) return 'bg-emerald-500';
      return 'bg-emerald-600';
    }

    // MONTHLY mode
    if ((colIdx + emp.name.length) % 3 === 0) return 'bg-emerald-400';
    return 'bg-emerald-600';
  };

  return (
    <div className="space-y-6">

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <span>{t('analytics.title')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t('analytics.subtitle')}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => exportAttendanceToCSV(employees, logs, reportPeriod, selectedDate)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/20 flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>{t('analytics.exportExcel')}</span>
          </button>

          <button
            onClick={() => exportAttendanceToPDF(employees, logs, reportPeriod, selectedDate)}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-all shadow-lg shadow-cyan-600/20 flex items-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>{t('analytics.exportPdf')}</span>
          </button>
        </div>
      </div>

      {/* Filter Control Bar: Date Picker & Period Switcher */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-xs text-slate-300 font-semibold">
            <Filter className="w-4 h-4 text-cyan-400" />
            <span>{t('analytics.title')}</span>
          </div>

          <div className="flex items-center space-x-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => setReportPeriod('DAILY')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                reportPeriod === 'DAILY' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              📅 {t('analytics.daily')}
            </button>
            <button
              onClick={() => setReportPeriod('WEEKLY')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                reportPeriod === 'WEEKLY' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              📆 {t('analytics.weekly')}
            </button>
            <button
              onClick={() => setReportPeriod('MONTHLY')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                reportPeriod === 'MONTHLY' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              🗓️ {t('analytics.monthly')}
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-slate-400">Sana:</span>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>
      </div>

      {/* Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>{t('analytics.attendanceStat')}</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {presentEmp} / {totalEmp} <span className="text-xs font-normal text-emerald-400">({Math.round((presentEmp / (totalEmp || 1)) * 100)}%)</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div style={{ width: `${(presentEmp / (totalEmp || 1)) * 100}%` }} className="bg-emerald-400 h-full" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>{t('analytics.avgWorkingTimeStat')} ({reportPeriod})</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-cyan-300 font-mono">
            {formatDuration(Math.round(avgWorkingSec), t)}
          </div>
          <p className="text-[11px] text-slate-500">{t('analytics.avgWorkingSub')}</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>{t('analytics.lateIdleStat')}</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400 font-mono">
            {lateCount} <span className="text-xs font-normal text-amber-300">{t('hud.people')}</span>
          </div>
          <p className="text-[11px] text-slate-500">{t('analytics.lateIdleSub')}</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>{t('analytics.aiAccuracyStat')}</span>
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300 font-mono">
            99.8%
          </div>
          <p className="text-[11px] text-purple-400/80 font-mono">{t('analytics.aiAccuracySub')}</p>
        </div>
      </div>

      {/* DYNAMIC Productivity Heatmap (Adapts to DAILY, WEEKLY, MONTHLY) */}
      <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Flame className="w-4 h-4 text-orange-400" />
            <span>{t('analytics.productivityHeatmap')} ({selectedDate})</span>
          </h3>
          <div className="flex items-center space-x-4 text-xs">
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-500" /> <span className="text-slate-400">{t('analytics.legendHigh')}</span></span>
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded bg-amber-500" /> <span className="text-slate-400">{t('analytics.legendIdle')}</span></span>
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded bg-purple-500" /> <span className="text-slate-400">{t('analytics.legendCorridor')}</span></span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                <th className="py-2.5 px-3 min-w-[160px]">{t('emp.name')}</th>
                {heatmapColumns.map(colName => (
                  <th key={colName} className="py-2.5 px-2 text-center">{colName}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredEmployees.map(emp => (
                <tr key={emp.id} className="hover:bg-slate-950/40">
                  <td className="py-3 px-3 font-semibold text-white flex items-center space-x-2.5">
                    <img src={emp.avatar} alt={emp.name} className="w-7 h-7 rounded-lg object-cover border border-slate-700 shrink-0" />
                    <div>
                      <div className="text-xs">{emp.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{emp.id}</div>
                    </div>
                  </td>
                  {heatmapColumns.map((colName, colIdx) => {
                    const cellClass = getHeatmapCellClass(emp, colIdx);
                    return (
                      <td key={colName} className="py-3 px-1 text-center">
                        <div
                          className={`h-7 w-full rounded-lg ${cellClass} opacity-80 hover:opacity-100 transition-all flex items-center justify-center text-[10px] font-mono text-white/90`}
                          title={`${emp.name} @ ${colName}`}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Filterable Attendance Table */}
      <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>{t('analytics.title')} ({selectedDate})</span>
          </h3>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder={t('emp.search')}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <select
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">{t('dept.all')}</option>
              <option value="IT & Dasturlash">{t('dept.it')}</option>
              <option value="Dizayn Jamoasi">{t('dept.design')}</option>
              <option value="Menejment">{t('dept.management')}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[11px] font-mono">
                <th className="py-3 px-3">{t('emp.name')}</th>
                <th className="py-3 px-3">{t('emp.dept')}</th>
                <th className="py-3 px-3">{t('emp.deskTime')}</th>
                <th className="py-3 px-3">{t('status.DESK_IDLE')}</th>
                <th className="py-3 px-3">{t('emp.corridorTime')}</th>
                <th className="py-3 px-3">{t('emp.totalOfficeTime')} ({reportPeriod})</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredEmployees.map(emp => {
                const totalSec = (emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec) * mult;
                const badge = getStateBadge(emp.currentStatus, t);
                return (
                  <tr key={emp.id} className="hover:bg-slate-950/50 transition-all">
                    <td className="py-3 px-3 font-semibold text-white flex items-center space-x-3">
                      <img src={emp.avatar} alt={emp.name} className="w-8 h-8 rounded-xl object-cover border border-slate-700" />
                      <div>
                        <div>{emp.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{emp.id} • {emp.position}</div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{emp.department}</td>
                    <td className="py-3 px-3 font-mono text-emerald-400 font-bold">{formatDuration(emp.deskWorkingSec * mult, t)}</td>
                    <td className="py-3 px-3 font-mono text-amber-400">{formatDuration(emp.deskIdleSec * mult, t)}</td>
                    <td className="py-3 px-3 font-mono text-purple-400">{formatDuration(emp.corridorSec * mult, t)}</td>
                    <td className="py-3 px-3 font-mono text-white font-bold">{formatDuration(totalSec, t)}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AttendanceAnalytics;
