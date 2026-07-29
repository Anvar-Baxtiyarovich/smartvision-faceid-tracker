import { create } from 'zustand';

interface UIState {
  showSettingsModal: boolean;
  showBackendCodeModal: boolean;
  showLoginModal: boolean;
  aiFps: number;
  setShowSettingsModal: (show: boolean) => void;
  setShowBackendCodeModal: (show: boolean) => void;
  setShowLoginModal: (show: boolean) => void;
  tickAiFps: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  showSettingsModal: false,
  showBackendCodeModal: false,
  showLoginModal: false,
  aiFps: 28.5,
  setShowSettingsModal: (show) => set({ showSettingsModal: show }),
  setShowBackendCodeModal: (show) => set({ showBackendCodeModal: show }),
  setShowLoginModal: (show) => set({ showLoginModal: show }),
  tickAiFps: () => set({ aiFps: Number((28.5 + Math.random() * 2.0).toFixed(1)) }),
}));

export default useUIStore;
