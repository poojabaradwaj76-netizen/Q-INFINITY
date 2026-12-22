import { c, add, mul, abs2, formatComplex } from './complex.js';
import { GATE_CATALOG } from './gates.js';

function applySingleQubitGate(state, numQubits, target, matrix) {
  const size = 1 << numQubits;
  const bitPos = numQubits - 1 - target;
  const step = 1 << bitPos;
  const next = new Array(size);

  for (let i = 0; i < size; i++) {
    if ((i & step) === 0) {
      const i0 = i;
      const i1 = i | step;
      const a0 = state[i0];
      const a1 = state[i1];

      next[i0] = add(mul(matrix[0][0], a0), mul(matrix[0][1], a1));
      next[i1] = add(mul(matrix[1][0], a0), mul(matrix[1][1], a1));
    }
  }
  return next;
}

function applyCNOT(state, numQubits, control, target) {
  const size = 1 << numQubits;
  const ctrlBit = 1 << (numQubits - 1 - control);
  const tgtBit = 1 << (numQubits - 1 - target);
  const next = state.slice();

  for (let i = 0; i < size; i++) {
    if ((i & ctrlBit) !== 0 && (i & tgtBit) === 0) {
      const flipped = i | tgtBit;
      const temp = next[i];
      next[i] = next[flipped];
      next[flipped] = temp;
    }
  }
  return next;
}

function sampleMeasurement(probabilities, shots) {
  const counts = {};
  for (const item of probabilities) {
    counts[item.bitstring] = 0;
  }

  for (let s = 0; s < shots; s++) {
    const r = Math.random();
    let acc = 0;
    let chosen = probabilities[probabilities.length - 1].bitstring;
    for (const item of probabilities) {
      acc += item.probability;
      if (r <= acc) {
        chosen = item.bitstring;
        break;
      }
    }
    counts[chosen] = (counts[chosen] || 0) + 1;
  }
  return counts;
}

export function simulateCircuit({ qubits = 1, shots = 1024, gates = [] }) {
  const numQubits = Math.max(1, Math.min(5, Number(qubits) || 1));
  const numShots = Math.max(1, Math.min(8192, Number(shots) || 1024));
  const dim = 1 << numQubits;

  let state = Array.from({ length: dim }, (_, idx) => (idx === 0 ? c(1, 0) : c(0, 0)));

  for (const gate of gates) {
    const code = String(gate.gate || '').toUpperCase();
    const target = Number(gate.target);
    if (Number.isNaN(target) || target < 0 || target >= numQubits) continue;

    if (code === 'CX') {
      const control = Number(gate.control);
      if (!Number.isNaN(control) && control >= 0 && control < numQubits && control !== target) {
        state = applyCNOT(state, numQubits, control, target);
      }
      continue;
    }

    const def = GATE_CATALOG[code];
    if (def && def.matrix) {
      state = applySingleQubitGate(state, numQubits, target, def.matrix);
    }
  }

  const probabilities = state.map((amp, idx) => {
    const bitstring = idx.toString(2).padStart(numQubits, '0');
    const prob = abs2(amp);
    return {
      bitstring,
      ket: `|${bitstring}⟩`,
      probability: Number(prob.toFixed(6)),
      amplitude: formatComplex(amp),
      re: Number(amp.re.toFixed(4)),
      im: Number(amp.im.toFixed(4))
    };
  });

  const counts = sampleMeasurement(probabilities, numShots);

  const results = probabilities.map((item) => ({
    ...item,
    count: counts[item.bitstring] || 0,
    measuredPercent: Number((((counts[item.bitstring] || 0) / numShots) * 100).toFixed(1))
  }));

  const diracTerms = probabilities
    .filter((p) => p.probability > 1e-6)
    .map((p) => `${p.amplitude}${p.ket}`);

  return {
    qubits: numQubits,
    shots: numShots,
    gateCount: gates.length,
    stateVectorString: diracTerms.join(' + ') || '|0⟩',
    results
  };
}
