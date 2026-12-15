import { useTranslation } from '@/shared/i18n';
import { useGameStore } from '../model/gameStore';
import { hasValidNumberSelection } from './validateSetup';

interface DefaultPrompts {
  numbers: string;
  range: string;
}

/**
 * Computes game setup readiness, blinking prompt flags, and the localized prompt text.
 */
export const useGameSetupStatus = (defaultPrompts: DefaultPrompts) => {
  const operation = useGameStore((s) => s.operation);
  const selectionMode = useGameStore((s) => s.selectionMode);
  const rangeMin = useGameStore((s) => s.rangeMin);
  const rangeMax = useGameStore((s) => s.rangeMax);
  const selectedNumbers = useGameStore((s) => s.selectedNumbers);
  const attemptsCount = useGameStore((s) => s.attemptsCount);
  const isGameStarted = useGameStore((s) => s.isGameStarted);
  const { t } = useTranslation();

  const hasOperation = operation !== null;
  const hasValidSelection = hasValidNumberSelection({
    operation,
    selectionMode,
    selectedNumbers,
    rangeMin,
    rangeMax,
  });

  const isOperationBlinking = !hasOperation && !isGameStarted;
  const isNumbersBlinking =
    hasOperation && !hasValidSelection && !isGameStarted;
  const isAttemptsBlinking =
    hasOperation && hasValidSelection && attemptsCount <= 0 && !isGameStarted;
  const isReadyToStart =
    hasOperation && hasValidSelection && attemptsCount > 0 && !isGameStarted;

  const promptText = operation
    ? selectionMode === 'numbers'
      ? t.operations[operation].numbersPrompt
      : t.operations[operation].rangePrompt
    : selectionMode === 'numbers'
      ? defaultPrompts.numbers
      : defaultPrompts.range;

  return {
    hasOperation,
    hasValidSelection,
    isOperationBlinking,
    isNumbersBlinking,
    isAttemptsBlinking,
    isReadyToStart,
    promptText,
  };
};
