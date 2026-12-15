import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Language } from '@/shared/i18n';

const STORAGE_KEY = 'numify-language';

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'ru',

      setLanguage: (language) => {
        set({ language });
      },

      toggleLanguage: () => {
        const nextLanguage: Language = get().language === 'ru' ? 'en' : 'ru';
        set({ language: nextLanguage });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ language: state.language }),
    }
  )
);
