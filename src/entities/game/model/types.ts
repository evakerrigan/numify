import { type StateCreator } from 'zustand';
import {
  type ConcreteOperationType,
  type OperationType,
  type SelectionMode,
} from '@/shared/types';

export interface SetupSlice {
  operation: OperationType | null;
  selectionMode: SelectionMode;
  rangeMin: number | null;
  rangeMax: number | null;
  selectedNumbers: number[];
  attemptsCount: number;

  setOperation: (op: OperationType) => void;
  setSelectionMode: (mode: SelectionMode) => void;
  setRange: (min: number | null, max: number | null) => void;
  setAttemptsCount: (value: number) => void;

  addSelectedNumber: (num: number) => void;
  removeSelectedNumber: (num: number) => void;
  clearSelectedNumbers: () => void;
  selectAllNumbers: () => void;
}

export interface SessionSlice {
  isGameStarted: boolean;
  currentOperation: ConcreteOperationType | null;
  count: number;
  badCount: number;
  goodCount: number;
  firstNumber: number | null;
  secondNumber: number | null;
  answer: string;

  setGameStarted: (value: boolean) => void;
  incrementCount: () => void;
  incrementGoodCount: () => void;
  incrementBadCount: () => void;
  resetCounts: () => void;

  setFirstNumber: (num: number | null) => void;
  setSecondNumber: (num: number | null) => void;
  setAnswer: (value: string) => void;

  generateNewProblem: () => void;
  startGame: () => boolean;
  checkAnswer: () => void;
  resetGame: () => void;
}

export interface UiSlice {
  showSuccessCheckmark: boolean;
  showFailureCheckmark: boolean;
  message: string;
  isRedBackground: boolean;

  isSuccessModalOpen: boolean;
  isInstructionModalOpen: boolean;
  currentGifNumber: number;
  congratulationIndex: number;

  openSuccessModal: () => void;
  closeSuccessModal: () => void;
  openInstructionModal: () => void;
  closeInstructionModal: () => void;
}

export type GameState = SetupSlice & SessionSlice & UiSlice;

export type GameSliceCreator<T> = StateCreator<GameState, [], [], T>;
