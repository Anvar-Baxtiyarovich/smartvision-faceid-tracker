import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ActivityLog } from '../types';
import { INITIAL_LOGS } from '../mockData';

interface LogState {
  logs: ActivityLog[];
  addLog: (log: ActivityLog) => void;
  resetToDefaults: () => void;
}

export const useLogStore = create<LogState>()(
  persist(
    (set) => ({
      logs: INITIAL_LOGS,
      addLog: (log) => set((state) => ({ logs: [log, ...state.logs] })),
      resetToDefaults: () => set({ logs: INITIAL_LOGS }),
    }),
    {
      name: 'smartvision_faceid_logs_v1',
    }
  )
);

export default useLogStore;
