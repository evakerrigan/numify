import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createSessionSlice } from './sessionSlice';
import { createSetupSlice } from './setupSlice';
import { type GameState } from './types';
import { createUiSlice } from './uiSlice';

const SETUP_STORAGE_KEY = 'numify-game-setup';

export const useGameStore = create<GameState>()(
  persist(
    (...a) => ({
      ...createSetupSlice(...a),
      ...createSessionSlice(...a),
      ...createUiSlice(...a),
    }),
    {
      name: SETUP_STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        operation: state.operation,
        selectionMode: state.selectionMode,
        rangeMin: state.rangeMin,
        rangeMax: state.rangeMax,
        selectedNumbers: state.selectedNumbers,
        attemptsCount: state.attemptsCount,
      }),
    }
  )
);
