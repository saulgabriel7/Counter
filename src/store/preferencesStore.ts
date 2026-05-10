import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark';

interface PreferencesState {
    theme: ThemeMode;
    haptics: boolean;
    setTheme: (theme: ThemeMode) => void;
    toggleTheme: () => void;
    setHaptics: (enabled: boolean) => void;
    toggleHaptics: () => void;
}

export const usePreferencesStore = create<PreferencesState>()(
    persist(
        (set) => ({
            theme: 'light',
            haptics: true,

            setTheme: (theme) => set({ theme }),
            toggleTheme: () =>
                set((state) => ({
                    theme: state.theme === 'light' ? 'dark' : 'light',
                })),

            setHaptics: (enabled) => set({ haptics: enabled }),
            toggleHaptics: () =>
                set((state) => ({ haptics: !state.haptics })),
        }),
        {
            name: 'counter-preferences',
            storage: createJSONStorage(() => AsyncStorage),
        },
    ),
);
