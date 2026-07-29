import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { IPCamera } from '../types';
import { INITIAL_CAMERAS } from '../mockData';

interface CameraState {
  cameras: IPCamera[];
  addCamera: (camera: IPCamera) => void;
  deleteCamera: (id: string) => void;
  toggleCamera: (id: string) => void;
  resetToDefaults: () => void;
}

export const useCameraStore = create<CameraState>()(
  persist(
    (set) => ({
      cameras: INITIAL_CAMERAS,
      addCamera: (camera) => set((state) => ({ cameras: [...state.cameras, camera] })),
      deleteCamera: (id) => set((state) => ({ cameras: state.cameras.filter((c) => c.id !== id) })),
      toggleCamera: (id) =>
        set((state) => ({
          cameras: state.cameras.map((c) =>
            c.id === id ? { ...c, status: c.status === 'ONLINE' ? 'OFFLINE' : 'ONLINE' } : c
          ),
        })),
      resetToDefaults: () => set({ cameras: INITIAL_CAMERAS }),
    }),
    {
      name: 'smartvision_faceid_cameras_v1',
    }
  )
);

export default useCameraStore;
