import { type GameSliceCreator, type SetupSlice } from './types';

export const createSetupSlice: GameSliceCreator<SetupSlice> = (set, get) => ({
  operation: null,
  selectionMode: 'numbers',
  rangeMin: null,
  rangeMax: null,
  selectedNumbers: [],
  attemptsCount: 10,

  setOperation: (op) => {
    set((state) => {
      if (state.isGameStarted) return state;
      const filteredNumbers =
        op === 'divide'
          ? state.selectedNumbers.filter((n) => n > 0)
          : state.selectedNumbers;
      return {
        operation: op,
        selectedNumbers: filteredNumbers,
        message: '',
      };
    });
  },

  setSelectionMode: (mode) => {
    set((state) => {
      if (state.isGameStarted) return state;
      return { selectionMode: mode, message: '' };
    });
  },

  setRange: (min, max) => {
    set((state) => {
      if (state.isGameStarted) return state;
      return { rangeMin: min, rangeMax: max, message: '' };
    });
  },

  setAttemptsCount: (value) => {
    set({ attemptsCount: value });
  },

  addSelectedNumber: (num) => {
    set((state) => {
      if (state.operation === 'divide' && num === 0) return state;
      if (!state.selectedNumbers.includes(num)) {
        return { selectedNumbers: [...state.selectedNumbers, num] };
      }
      return state;
    });
  },

  removeSelectedNumber: (num) => {
    set((state) => ({
      selectedNumbers: state.selectedNumbers.filter((n) => n !== num),
    }));
  },

  clearSelectedNumbers: () => {
    set({ selectedNumbers: [] });
  },

  selectAllNumbers: () => {
    const isDivide = get().operation === 'divide';
    const allNumbers = isDivide
      ? Array.from({ length: 10 }, (_, i) => i + 1)
      : Array.from({ length: 11 }, (_, i) => i);
    set({ selectedNumbers: allNumbers, attemptsCount: 50 });
  },
});
