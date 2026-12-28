export type ConcreteOperationType = 'add' | 'subtract' | 'multiply' | 'divide';

export type OperationType = ConcreteOperationType | 'all';

export type SelectionMode = 'numbers' | 'range';

export interface OperationMeta {
  id: ConcreteOperationType;
  symbol: string;
}

export const CONCRETE_OPERATIONS: ConcreteOperationType[] = [
  'add',
  'subtract',
  'multiply',
  'divide',
];

export const OPERATIONS: OperationMeta[] = [
  { id: 'add', symbol: '+' },
  { id: 'subtract', symbol: '−' },
  { id: 'multiply', symbol: '×' },
  { id: 'divide', symbol: '÷' },
];

export const OPERATION_MAP: Record<ConcreteOperationType, OperationMeta> = {
  add: OPERATIONS[0],
  subtract: OPERATIONS[1],
  multiply: OPERATIONS[2],
  divide: OPERATIONS[3],
};
