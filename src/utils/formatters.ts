import type { ActivityState } from '../types';

export const formatDuration = (totalSeconds: number, t?: (key: string) => string): string => {
  const getUnit = (key: string, fallback: string) => (t ? t(key) : fallback);
  if (!totalSeconds || totalSeconds <= 0) return `0 ${getUnit('fmt.minutes', 'daq')}`;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  if (hours > 0) {
    return `${hours} ${getUnit('fmt.hours', 'soat')} ${minutes} ${getUnit('fmt.minutes', 'daq')}`;
  }
  if (minutes > 0) {
    return `${minutes} ${getUnit('fmt.minutes', 'daq')} ${seconds} ${getUnit('fmt.seconds', 'son')}`;
  }
  return `${seconds} ${getUnit('fmt.seconds', 'son')}`;
};

export const formatDurationShort = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  if (hours > 0) return `${hours}s ${minutes}m`;
  return `${minutes}m`;
};

export const getStateBadge = (state: ActivityState, t?: (key: string) => string) => {
  const getLabel = (key: string, fallback: string) => (t ? t(key) : fallback);
  switch (state) {
    case 'DESK_WORKING':
      return { label: getLabel('status.DESK_WORKING', 'Stolda Ishlamoqda'), bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' };
    case 'DESK_IDLE':
      return { label: getLabel('status.DESK_IDLE', 'Stolda Bekorchi'), bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' };
    case 'ROOM_WALKING':
      return { label: getLabel('status.ROOM_WALKING', 'Xonada Yurmoqda'), bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' };
    case 'CORRIDOR_WALKING':
      return { label: getLabel('status.CORRIDOR_WALKING', 'Koridorda Yurmoqda'), bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30' };
    case 'OFFSITE':
      return { label: getLabel('status.OFFSITE', 'Ofisda Yo\'q'), bg: 'bg-slate-500/20', text: 'text-slate-400', border: 'border-slate-500/30' };
  }
};

export const downloadCSV = (filename: string, rows: string[][]) => {
  const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + rows.map(e => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
