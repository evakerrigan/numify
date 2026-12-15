import { type OperationType, type SelectionMode } from '@/shared/types';
import { type Translations } from '@/shared/i18n';

export interface GameSetupParams {
  operation: OperationType | null;
  selectionMode: SelectionMode;
  selectedNumbers: number[];
  rangeMin: number | null;
  rangeMax: number | null;
  attemptsCount: number;
}

/**
 * Checks whether the current number or range selection is valid for the selected operation.
 */
export const hasValidNumberSelection = ({
  operation,
  selectionMode,
  selectedNumbers,
  rangeMin,
  rangeMax,
}: Omit<GameSetupParams, 'attemptsCount'>): boolean => {
  if (selectionMode === 'numbers') {
    return (
      selectedNumbers.length > 0 &&
      !(operation === 'divide' && selectedNumbers.every((n) => n === 0))
    );
  }

  return (
    rangeMin !== null &&
    rangeMax !== null &&
    !isNaN(rangeMin) &&
    !isNaN(rangeMax) &&
    rangeMin >= 0 &&
    rangeMax >= 0 &&
    rangeMax >= rangeMin &&
    (operation !== 'divide' || rangeMax > 0)
  );
};

/**
 * Validates game setup parameters before starting a session.
 * Returns a localized error message or null if valid.
 */
export const validateGameSetup = (
  params: GameSetupParams,
  gameMessages: Translations['gameMessages']
): string | null => {
  if (!params.operation) {
    return gameMessages.selectOperation;
  }

  if (params.selectionMode === 'numbers') {
    if (params.selectedNumbers.length === 0) {
      return gameMessages.selectAtLeastOneNumber;
    }
    if (
      params.operation === 'divide' &&
      params.selectedNumbers.every((n) => n === 0)
    ) {
      return gameMessages.cannotDivideByZero;
    }
  } else {
    if (
      params.rangeMin === null ||
      params.rangeMax === null ||
      isNaN(params.rangeMin) ||
      isNaN(params.rangeMax) ||
      params.rangeMin < 0 ||
      params.rangeMax < 0 ||
      params.rangeMin > params.rangeMax
    ) {
      return gameMessages.selectRange;
    }
    if (params.operation === 'divide' && params.rangeMax === 0) {
      return gameMessages.divideRangeMustIncludePositive;
    }
  }

  if (params.attemptsCount <= 0) {
    return gameMessages.enterPositiveAttempts;
  }

  return null;
};
