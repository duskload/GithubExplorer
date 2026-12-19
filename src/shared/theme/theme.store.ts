import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | null;

type ThemeState = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const preferencesStorage = createAsyncStorage('github-explorer-preferences');

export const useThemeStore = create<ThemeState>()(
  persist(
    set => ({
      mode: null,
      setMode: mode => set({ mode }),
    }),
    {
      name: 'theme',
      storage: createJSONStorage(() => preferencesStorage),
      skipHydration: true,
      partialize: state => ({ mode: state.mode }),
      // Only accept known modes from storage; older or damaged values follow the device.
      merge: (saved, current) => {
        const mode = (saved as Partial<ThemeState> | null)?.mode;
        return {
          ...current,
          mode: mode === 'light' || mode === 'dark' ? mode : null,
        };
      },
    },
  ),
);
