import {
  getRandomCongratulationIndex,
  getRandomGifNumber,
} from '../lib/rewards';
import { type GameSliceCreator, type UiSlice } from './types';

export const createUiSlice: GameSliceCreator<UiSlice> = (set, get) => ({
  showSuccessCheckmark: false,
  showFailureCheckmark: false,
  message: '',
  isRedBackground: false,
  isSuccessModalOpen: false,
  isInstructionModalOpen: false,
  currentGifNumber: 1,
  congratulationIndex: 0,

  openSuccessModal: () =>
    set({
      isSuccessModalOpen: true,
      currentGifNumber: getRandomGifNumber(),
      congratulationIndex: getRandomCongratulationIndex(),
    }),

  closeSuccessModal: () => {
    set({ isSuccessModalOpen: false });
    get().resetGame();
  },

  openInstructionModal: () => set({ isInstructionModalOpen: true }),
  closeInstructionModal: () => set({ isInstructionModalOpen: false }),
});
