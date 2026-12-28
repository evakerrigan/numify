import {
  CONCRETE_OPERATIONS,
  type ConcreteOperationType,
  type OperationType,
  type SelectionMode,
} from '@/shared/types';

const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const createConcreteProblem = (
  operation: ConcreteOperationType,
  selectionMode: SelectionMode,
  selectedNumbers: number[],
  rangeMin: number,
  rangeMax: number
): { firstNumber: number; secondNumber: number } | null => {
  if (selectionMode === 'numbers') {
    if (selectedNumbers.length === 0) return null;

    switch (operation) {
      case 'multiply': {
        const firstNumber =
          selectedNumbers[randomInt(0, selectedNumbers.length - 1)];
        const secondNumber = randomInt(2, 9);
        return { firstNumber, secondNumber };
      }
      case 'divide': {
        const validDivisors = selectedNumbers.filter((n) => n > 0);
        if (validDivisors.length === 0) return null;
        const secondNumber =
          validDivisors[randomInt(0, validDivisors.length - 1)];
        const quotient = randomInt(1, 10);
        return { firstNumber: secondNumber * quotient, secondNumber };
      }
      case 'add': {
        const firstNumber =
          selectedNumbers[randomInt(0, selectedNumbers.length - 1)];
        const secondNumber = randomInt(0, 10);
        return { firstNumber, secondNumber };
      }
      case 'subtract': {
        const secondNumber =
          selectedNumbers[randomInt(0, selectedNumbers.length - 1)];
        const diff = randomInt(0, 10);
        return { firstNumber: secondNumber + diff, secondNumber };
      }
    }
  }

  // Range mode
  const min = Math.max(0, Math.min(rangeMin, rangeMax));
  const max = Math.min(1000, Math.max(rangeMin, rangeMax));

  switch (operation) {
    case 'add': {
      const firstNumber = randomInt(min, max);
      const secondNumber = randomInt(min, max);
      return { firstNumber, secondNumber };
    }
    case 'subtract': {
      const a = randomInt(min, max);
      const b = randomInt(min, max);
      return {
        firstNumber: Math.max(a, b),
        secondNumber: Math.min(a, b),
      };
    }
    case 'multiply': {
      const firstNumber = randomInt(min, max);
      if (firstNumber === 0) {
        return { firstNumber: 0, secondNumber: randomInt(min, max) };
      }
      const maxSecond = Math.min(max, Math.floor(9999 / firstNumber));
      const secondNumber =
        maxSecond >= min
          ? randomInt(min, maxSecond)
          : randomInt(1, Math.max(1, Math.floor(9999 / firstNumber)));
      return { firstNumber, secondNumber };
    }
    case 'divide': {
      if (max < 1) return null;
      if (max < 4) {
        const secondNumber = randomInt(Math.max(1, min), max);
        return { firstNumber: secondNumber, secondNumber };
      }
      const minFactor = Math.max(2, min);
      const maxSmallFactor = Math.max(minFactor, Math.floor(Math.sqrt(max)));
      const a = randomInt(minFactor, maxSmallFactor);
      const maxOtherFactor = Math.max(2, Math.floor(max / a));
      const minOtherFactor = Math.min(minFactor, maxOtherFactor);
      const b = randomInt(minOtherFactor, maxOtherFactor);
      const dividend = a * b;
      const secondNumber = Math.random() < 0.5 ? a : b;
      return { firstNumber: dividend, secondNumber };
    }
  }
};

/**
 * Generates an arithmetic problem based on the selected operation and mode.
 */
export const createProblem = (
  operation: OperationType,
  selectionMode: SelectionMode,
  selectedNumbers: number[],
  rangeMin: number,
  rangeMax: number
): {
  firstNumber: number;
  secondNumber: number;
  operation: ConcreteOperationType;
} | null => {
  if (operation !== 'all') {
    const problem = createConcreteProblem(
      operation,
      selectionMode,
      selectedNumbers,
      rangeMin,
      rangeMax
    );
    return problem ? { ...problem, operation } : null;
  }

  const maxRange = Math.min(1000, Math.max(rangeMin, rangeMax));
  const canDivide =
    selectionMode === 'numbers'
      ? selectedNumbers.some((n) => n > 0)
      : maxRange >= 1;

  const candidates = canDivide
    ? CONCRETE_OPERATIONS
    : CONCRETE_OPERATIONS.filter((op) => op !== 'divide');

  const chosenOperation = candidates[randomInt(0, candidates.length - 1)];
  const problem = createConcreteProblem(
    chosenOperation,
    selectionMode,
    selectedNumbers,
    rangeMin,
    rangeMax
  );
  return problem ? { ...problem, operation: chosenOperation } : null;
};

/**
 * Computes the expected result for an arithmetic problem.
 */
export const computeExpectedResult = (
  operation: ConcreteOperationType,
  firstNumber: number,
  secondNumber: number
): number => {
  switch (operation) {
    case 'add':
      return firstNumber + secondNumber;
    case 'subtract':
      return firstNumber - secondNumber;
    case 'multiply':
      return firstNumber * secondNumber;
    case 'divide':
      return firstNumber / secondNumber;
  }
};
