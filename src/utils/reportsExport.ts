import type { Employee, ActivityLog } from '../types';
import { formatDuration } from './formatters';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';

export type ReportPeriod = 'DAILY' | 'WEEKLY' | 'MONTHLY';

/**
 * Exports Employee Attendance & Productivity Data to Excel-compatible CSV file using PapaParse.
 */
export function exportAttendanceToCSV(
  employees: Employee[],
  logs: ActivityLog[] = [],
  reportPeriod: ReportPeriod = 'DAILY',
  selectedDate: string = new Date().toISOString().split('T')[0]
) {
  const periodLabel = reportPeriod === 'DAILY' ? 'Kunlik' : reportPeriod === 'WEEKLY' ? 'Haftalik' : 'Oylik';
  const mult = reportPeriod === 'WEEKLY' ? 5 : reportPeriod === 'MONTHLY' ? 22 : 1;

  const data = employees.map(emp => {
    const totalSec = (emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec) * mult;
    const hasFace = emp.faceColorSignature && emp.faceColorSignature.length > 0 ? 'Faol' : 'Mavjud emas';
    
    return {
      'Hisobot Turi': periodLabel,
      'Sana / Davr': selectedDate,
      'Xodim ID': emp.id,
      'Ism Familiya': emp.name,
      'Lavozim': emp.position,
      'Bo\'lim': emp.department,
      'Joriy Status': emp.currentStatus,
      'Ish Stolida': formatDuration(emp.deskWorkingSec * mult),
      'Stolda Bekorchi': formatDuration(emp.deskIdleSec * mult),
      'Xonada Yurish': formatDuration(emp.roomWalkingSec * mult),
      'Koridorda': formatDuration(emp.corridorSec * mult),
      'Jami Ofisda Vaqti': formatDuration(totalSec),
      'Re-ID Mosliklar': emp.reIdMatchesCount * mult,
      'Face ID Status': hasFace
    };
  });

  const csv = Papa.unparse(data);
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `SmartVision_Davomat_${periodLabel}_${selectedDate}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Generates a clean Printable PDF Report using jsPDF + autoTable.
 */
export function exportAttendanceToPDF(
  employees: Employee[],
  logs: ActivityLog[] = [],
  reportPeriod: ReportPeriod = 'DAILY',
  selectedDate: string = new Date().toISOString().split('T')[0]
) {
  const doc = new jsPDF('landscape');
  
  const periodTitle = reportPeriod === 'DAILY' ? 'Kunlik' : reportPeriod === 'WEEKLY' ? 'Haftalik' : 'Oylik';
  const mult = reportPeriod === 'WEEKLY' ? 5 : reportPeriod === 'MONTHLY' ? 22 : 1;

  const totalEmployees = employees.length;
  const presentCount = employees.filter(e => e.currentStatus !== 'OFFSITE').length;
  
  // Header
  doc.setFontSize(20);
  doc.setTextColor(2, 132, 199);
  doc.text('SmartVision Workplace Face ID Tracker', 14, 22);
  
  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.text(`Rasmiy Davomat va Samaradorlik Hisoboti • Tanlangan Sana: ${selectedDate}`, 14, 30);
  
  doc.setFontSize(10);
  doc.setTextColor(3, 105, 161);
  doc.text(`HISOBOT TURI: ${periodTitle.toUpperCase()} HISOBOT`, 14, 36);

  // KPI summary
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  doc.text(`Jami xodimlar: ${totalEmployees} | Ofisda: ${presentCount} | AI Loglar: ${logs.length * mult}`, 14, 46);

  // Table Data
  const tableColumn = ["ID", "Ism Familiya", "Lavozim", "Bo'lim", "Ish Stolida", "Bekorchi", "Koridorda", "Jami Vaqt", "Status"];
  const tableRows: any[] = [];

  employees.forEach(emp => {
    const totalSec = (emp.deskWorkingSec + emp.deskIdleSec + emp.roomWalkingSec + emp.corridorSec) * mult;
    const employeeData = [
      emp.id,
      emp.name,
      emp.position,
      emp.department,
      formatDuration(emp.deskWorkingSec * mult),
      formatDuration(emp.deskIdleSec * mult),
      formatDuration(emp.corridorSec * mult),
      formatDuration(totalSec),
      emp.currentStatus
    ];
    tableRows.push(employeeData);
  });

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 52,
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [2, 132, 199], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [248, 250, 252] },
  });

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.text(`SmartVision Enterprise AI Monitoring Platform • ${periodTitle} Hisobot • Sahifa ${i} / ${pageCount}`, 14, doc.internal.pageSize.height - 10);
  }

  doc.save(`SmartVision_Davomat_${periodTitle}_${selectedDate}.pdf`);
}
