import { c } from './complex.js';

const INV_SQRT2 = 1 / Math.SQRT2;
const COS_PI_8 = Math.cos(Math.PI / 4);
const SIN_PI_8 = Math.sin(Math.PI / 4);

export const GATE_CATALOG = {
  H: {
    code: 'H',
    name: 'Hadamard',
    description: 'Creates an equal superposition from a computational basis state.',
    matrix: [
      [c(INV_SQRT2), c(INV_SQRT2)],
      [c(INV_SQRT2), c(-INV_SQRT2)]
    ]
  },
  X: {
    code: 'X',
    name: 'Pauli-X',
    description: 'Quantum NOT gate that flips |0⟩ to |1⟩ and |1⟩ to |0⟩.',
    matrix: [
      [c(0), c(1)],
      [c(1), c(0)]
    ]
  },
  Y: {
    code: 'Y',
    name: 'Pauli-Y',
    description: 'Rotates the qubit state by π radians around the Y-axis of the Bloch sphere.',
    matrix: [
      [c(0), c(0, -1)],
      [c(0, 1), c(0)]
    ]
  },
  Z: {
    code: 'Z',
    name: 'Pauli-Z',
    description: 'Leaves |0⟩ unchanged and flips the relative phase of |1⟩ by -1.',
    matrix: [
      [c(1), c(0)],
      [c(0), c(-1)]
    ]
  },
  S: {
    code: 'S',
    name: 'Phase (S)',
    description: 'Applies a 90° (π/2) phase shift to the |1⟩ amplitude.',
    matrix: [
      [c(1), c(0)],
      [c(0), c(0, 1)]
    ]
  },
  T: {
    code: 'T',
    name: 'T Gate (π/8)',
    description: 'Applies a 45° (π/4) phase shift to the |1⟩ amplitude.',
    matrix: [
      [c(1), c(0)],
      [c(0), c(COS_PI_8, SIN_PI_8)]
    ]
  },
  CX: {
    code: 'CX',
    name: 'Controlled-X (CNOT)',
    description: 'Flips the target qubit if and only if the control qubit is in state |1⟩.',
    twoQubit: true
  }
};
