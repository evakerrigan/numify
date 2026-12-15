export type OperationType = 'add' | 'subtract' | 'multiply' | 'divide';

export type SelectionMode = 'numbers' | 'range';

export interface OperationMeta {
  id: OperationType;
  symbol: string;
}

export const OPERATIONS: OperationMeta[] = [
  { id: 'add', symbol: '+' },
  { id: 'subtract', symbol: '−' },
  { id: 'multiply', symbol: '×' },
  { id: 'divide', symbol: '÷' },
];

export const OPERATION_MAP: Record<OperationType, OperationMeta> = {
  add: OPERATIONS[0],
  subtract: OPERATIONS[1],
  multiply: OPERATIONS[2],
  divide: OPERATIONS[3],
};
