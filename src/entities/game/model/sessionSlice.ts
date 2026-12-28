import { OPERATION_MAP } from '@/shared/types';
import { getTranslations } from '@/shared/i18n';
import { useLanguageStore } from '@/shared/stores';
import { computeExpectedResult, createProblem } from '../lib/problemGenerator';
import { validateGameSetup } from '../lib/validateSetup';
import { type GameSliceCreator, type SessionSlice } from './types';

let feedbackTimerId: ReturnType<typeof setTimeout> | null = null;

const clearFeedbackTimer = () => {
  if (feedbackTimerId !== null) {
    clearTimeout(feedbackTimerId);
    feedbackTimerId = null;
  }
};

const sanitizeAnswer = (value: string): string => {
  const digitsOnly = value.replace(/[^\d]/g, '');
  const withoutLeadingZeros = digitsOnly.replace(/^0+(?=\d)/, '');
  return withoutLeadingZeros.slice(0, 4);
};

export const createSessionSlice: GameSliceCreator<SessionSlice> = (
  set,
  get
) => ({
  isGameStarted: false,
  currentOperation: null,
  count: 0,
  badCount: 0,
  goodCount: 0,
  firstNumber: null,
  secondNumber: null,
  answer: '',

  setGameStarted: (value) => set({ isGameStarted: value }),
  incrementCount: () => set((state) => ({ count: state.count + 1 })),
  incrementGoodCount: () =>
    set((state) => ({ goodCount: state.goodCount + 1 })),
  incrementBadCount: () => set((state) => ({ badCount: state.badCount + 1 })),
  resetCounts: () => set({ count: 0, badCount: 0, goodCount: 0 }),

  setFirstNumber: (num) => set({ firstNumber: num }),
  setSecondNumber: (num) => set({ secondNumber: num }),
  setAnswer: (value) => {
    if (feedbackTimerId !== null) return;
    set({ answer: sanitizeAnswer(value) });
  },

  generateNewProblem: () => {
    const state = get();
    if (!state.operation) return;
    if (
      state.selectionMode === 'range' &&
      (state.rangeMin === null || state.rangeMax === null)
    ) {
      return;
    }

    const problem = createProblem(
      state.operation,
      state.selectionMode,
      state.selectedNumbers,
      state.rangeMin ?? 1,
      state.rangeMax ?? 10
    );

    if (!problem) return;

    set({
      currentOperation: state.isGameStarted ? problem.operation : null,
      firstNumber: state.isGameStarted ? problem.firstNumber : null,
      secondNumber: state.isGameStarted ? problem.secondNumber : null,
      answer: '',
    });
  },

  startGame: () => {
    const state = get();
    const { gameMessages } = getTranslations(
      useLanguageStore.getState().language
    );

    const validationError = validateGameSetup(
      {
        operation: state.operation,
        selectionMode: state.selectionMode,
        selectedNumbers: state.selectedNumbers,
        rangeMin: state.rangeMin,
        rangeMax: state.rangeMax,
        attemptsCount: state.attemptsCount,
      },
      gameMessages
    );

    if (validationError || !state.operation) {
      if (validationError) set({ message: validationError });
      return false;
    }

    const problem = createProblem(
      state.operation,
      state.selectionMode,
      state.selectedNumbers,
      state.rangeMin ?? 1,
      state.rangeMax ?? 10
    );

    if (!problem) {
      set({ message: gameMessages.failedToCreateProblem });
      return false;
    }

    clearFeedbackTimer();

    set({
      isGameStarted: true,
      currentOperation: problem.operation,
      isRedBackground: false,
      message: '',
      firstNumber: problem.firstNumber,
      secondNumber: problem.secondNumber,
      answer: '',
      count: 0,
      badCount: 0,
      goodCount: 0,
    });

    return true;
  },

  checkAnswer: () => {
    if (feedbackTimerId !== null) return;

    const state = get();
    const { firstNumber, secondNumber, answer, currentOperation, operation } =
      state;
    const { gameMessages } = getTranslations(
      useLanguageStore.getState().language
    );

    const activeOperation =
      currentOperation ?? (operation !== 'all' ? operation : null);

    if (firstNumber === null || secondNumber === null || !activeOperation)
      return;

    const expectedResult = computeExpectedResult(
      activeOperation,
      firstNumber,
      secondNumber
    );
    const opSymbol = OPERATION_MAP[activeOperation].symbol;
    const userAnswer = parseInt(answer, 10);

    if (isNaN(userAnswer)) {
      clearFeedbackTimer();
      set({
        showSuccessCheckmark: false,
        showFailureCheckmark: true,
        isRedBackground: false,
        message: gameMessages.emptyAnswer,
      });
      return;
    }

    clearFeedbackTimer();
    set((s) => ({ count: s.count + 1 }));

    if (expectedResult === userAnswer) {
      set((s) => ({
        goodCount: s.goodCount + 1,
        showSuccessCheckmark: true,
        showFailureCheckmark: false,
        isRedBackground: false,
        message: gameMessages.correctAnswer(
          `${firstNumber} ${opSymbol} ${secondNumber} = ${userAnswer}`
        ),
      }));

      const newGoodCount = get().goodCount;
      const attemptsTarget = state.attemptsCount;

      if (newGoodCount >= attemptsTarget && attemptsTarget !== 0) {
        get().openSuccessModal();
      } else {
        get().generateNewProblem();
      }
    } else {
      const beforeMessage = `${firstNumber} ${opSymbol} ${secondNumber}`;
      set({
        badCount: state.badCount + 1,
        showSuccessCheckmark: false,
        showFailureCheckmark: true,
        isRedBackground: true,
        message: '',
      });

      feedbackTimerId = setTimeout(() => {
        feedbackTimerId = null;
        if (!get().isGameStarted) return;

        const currentMessages = getTranslations(
          useLanguageStore.getState().language
        ).gameMessages;
        set({
          isRedBackground: false,
          message: currentMessages.wrongAnswer(
            `${beforeMessage} = ${userAnswer}`,
            expectedResult
          ),
        });
        get().generateNewProblem();
      }, 1000);
    }
  },

  resetGame: () => {
    clearFeedbackTimer();
    set({
      isGameStarted: false,
      currentOperation: null,
      isRedBackground: false,
      count: 0,
      badCount: 0,
      goodCount: 0,
      firstNumber: null,
      secondNumber: null,
      answer: '',
      showSuccessCheckmark: false,
      showFailureCheckmark: false,
      message: '',
    });
  },
});
