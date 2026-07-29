import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Employee } from '../types';
import { INITIAL_EMPLOYEES } from '../mockData';

interface EmployeeState {
  employees: Employee[];
  addEmployee: (emp: Employee) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  autoRegisterEmployee: (emp: Employee) => void;
  triggerReIdDemo: (id: string, newCameraId: string, newState: Employee['currentStatus']) => void;
  tickTimers: () => void;
  resetToDefaults: () => void;
}

export const useEmployeeStore = create<EmployeeState>()(
  persist(
    (set) => ({
      employees: INITIAL_EMPLOYEES,
      addEmployee: (emp) => set((state) => ({ employees: [...state.employees, emp] })),
      updateEmployee: (id, updatedEmp) =>
        set((state) => ({
          employees: state.employees.map((e) => (e.id === id ? { ...e, ...updatedEmp } : e)),
        })),
      deleteEmployee: (id) =>
        set((state) => ({
          employees: state.employees.filter((e) => e.id !== id),
        })),
      autoRegisterEmployee: (emp) =>
        set((state) => ({
          employees: [...state.employees, { ...emp, isAutoRegistered: true }],
        })),
      triggerReIdDemo: (id, newCameraId, newState) =>
        set((state) => ({
          employees: state.employees.map((e) =>
            e.id === id
              ? {
                  ...e,
                  reIdMatchesCount: e.reIdMatchesCount + 1,
                  currentCameraLocation: newCameraId,
                  currentStatus: newState,
                  lastSeenTime: new Date().toISOString(),
                }
              : e
          ),
        })),
      tickTimers: () =>
        set((state) => ({
          employees: state.employees.map((e) => {
            let { deskWorkingSec, deskIdleSec, roomWalkingSec, corridorSec, currentStatus } = e;
            if (currentStatus === 'DESK_WORKING') deskWorkingSec += 1;
            else if (currentStatus === 'DESK_IDLE') deskIdleSec += 1;
            else if (currentStatus === 'ROOM_WALKING') roomWalkingSec += 1;
            else if (currentStatus === 'CORRIDOR_WALKING') corridorSec += 1;
            return { ...e, deskWorkingSec, deskIdleSec, roomWalkingSec, corridorSec };
          }),
        })),
      resetToDefaults: () => set({ employees: INITIAL_EMPLOYEES }),
    }),
    {
      name: 'smartvision_faceid_employees_v1',
    }
  )
);

export default useEmployeeStore;
