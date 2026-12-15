import { getTranslations } from '@/shared/i18n';
import { useLanguageStore } from '@/shared/stores';

/**
 * Returns a random congratulation index for the success modal.
 */
export const getRandomCongratulationIndex = () => {
  const { congratulations } = getTranslations(
    useLanguageStore.getState().language
  ).successModal;
  return Math.floor(Math.random() * congratulations.length);
};

/**
 * Returns a random gif index (1..4) for the success modal.
 */
export const getRandomGifNumber = () => Math.floor(Math.random() * 4) + 1;
