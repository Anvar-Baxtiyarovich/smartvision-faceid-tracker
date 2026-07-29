import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AISettings } from '../types';
import { INITIAL_SETTINGS } from '../mockData';

interface SettingsState {
  settings: AISettings;
  updateSettings: (newSettings: Partial<AISettings>) => void;
  resetToDefaults: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: INITIAL_SETTINGS,
      updateSettings: (newSettings) => set((state) => ({ settings: { ...state.settings, ...newSettings } })),
      resetToDefaults: () => set({ settings: INITIAL_SETTINGS }),
    }),
    {
      name: 'smartvision_faceid_settings_v1',
    }
  )
);

export default useSettingsStore;
