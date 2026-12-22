import { query, isMysqlConnected, readLocalStore, writeLocalStore } from '../config/db.js';
import { upsertUser } from './userModel.js';

export const SEED_QUESTIONS = [
  // BEGINNER (6 questions)
  {
    id: 1,
    level: 'beginner',
    topic: 'Foundations',
    question: 'What is the basic unit of information in a quantum computer?',
    options: ['A transistor switch', 'A qubit', 'A classical byte', 'A logic bus'],
    correctIndex: 1,
    hint: 'Think of the quantum version of a classical bit.',
    explanation: 'A qubit (quantum bit) is the fundamental unit of quantum information, capable of existing in linear combinations of |0⟩ and |1⟩.'
  },
  {
    id: 2,
    level: 'beginner',
    topic: 'Quantum states',
    question: 'What must the squared magnitudes of a qubit’s amplitudes |α|² + |β|² always equal?',
    options: ['0', '0.5', '1', '2'],
    correctIndex: 2,
    hint: 'They represent the total chance of seeing either 0 or 1.',
    explanation: 'Because total probability across all measurement outcomes must equal 100%, |α|² + |β|² always equals 1.'
  },
  {
    id: 3,
    level: 'beginner',
    topic: 'Operations',
    question: 'Which gate puts |0⟩ into an equal superposition (|0⟩ + |1⟩)/√2?',
    options: ['X gate', 'Z gate', 'Hadamard (H) gate', 'T gate'],
    correctIndex: 2,
    hint: 'It is the first gate you add in almost every quantum circuit.',
    explanation: 'The Hadamard gate maps |0⟩ to (|0⟩ + |1⟩)/√2, giving a 50% chance of measuring 0 and 50% chance of 1.'
  },
  {
    id: 4,
    level: 'beginner',
    topic: 'Quantum states',
    question: 'Which two-qubit phenomenon creates correlations stronger than any independent classical parts?',
    options: ['Entanglement', 'Clocking', 'Thermal noise', 'Bit masking'],
    correctIndex: 0,
    hint: 'Measuring one qubit immediately determines the correlated outcome of the other.',
    explanation: 'Entanglement binds two or more qubits into a single joint state whose outcomes correlate even across distance.'
  },
  {
    id: 5,
    level: 'beginner',
    topic: 'Operations',
    question: 'What happens when you apply two Hadamard gates in sequence (H then H) to |0⟩?',
    options: ['The qubit stays in 50/50 superposition', 'It returns deterministically to |0⟩', 'It flips to |1⟩', 'It triggers measurement collapse'],
    correctIndex: 1,
    hint: 'Hadamard is its own inverse (H² = I).',
    explanation: 'Because H is its own inverse (H² = I), applying H twice causes interference that returns the qubit to |0⟩.'
  },
  {
    id: 6,
    level: 'beginner',
    topic: 'Foundations',
    question: 'How do quantum computers turn probabilities into usable results?',
    options: ['By reading α and β directly in one run', 'By repeating measurement over many shots', 'By freezing the screen', 'By converting qubits into USB voltage'],
    correctIndex: 1,
    hint: 'One measurement only returns a single 0 or 1.',
    explanation: 'Since each measurement collapses the state to one bitstring, running hundreds or thousands of shots estimates the outcome probabilities.'
  },

  // MODERATE (6 questions)
  {
    id: 7,
    level: 'moderate',
    topic: 'Quantum states',
    question: 'If a qubit is in state |ψ⟩ = 0.6|0⟩ + 0.8|1⟩, what is the probability of measuring |1⟩?',
    options: ['36%', '64%', '80%', '100%'],
    correctIndex: 1,
    hint: 'Square the amplitude in front of |1⟩ (Born rule).',
    explanation: 'By the Born rule, P(1) = |β|² = (0.8)² = 0.64, which is 64% (and P(0) = 0.36, summing to 1).'
  },
  {
    id: 8,
    level: 'moderate',
    topic: 'Operations',
    question: 'Which single-qubit gate sequence acts identically to a Pauli-X (NOT) gate?',
    options: ['H · H', 'H · Z · H', 'Z · Z', 'S · Z'],
    correctIndex: 1,
    hint: 'Putting Z between two Hadamards flips phase into a bit flip.',
    explanation: 'Because Hadamard swaps the X and Z axes, H·Z·H turns a phase flip (Z) into a bit flip (X): |0⟩ ↔ |1⟩.'
  },
  {
    id: 9,
    level: 'moderate',
    topic: 'Operations',
    question: 'What is the output of applying CX (control q[0], target q[1]) to the input state |10⟩?',
    options: ['|00⟩', '|10⟩', '|11⟩', '|01⟩'],
    correctIndex: 2,
    hint: 'CX flips the target qubit only when the control qubit is |1⟩.',
    explanation: 'Here q[0] is |1⟩ (active control), so CX flips q[1] from |0⟩ to |1⟩, transforming |10⟩ into |11⟩.'
  },
  {
    id: 10,
    level: 'moderate',
    topic: 'Quantum states',
    question: 'On the Bloch sphere, applying a Pauli-Z gate to |+⟩ = (|0⟩ + |1⟩)/√2 produces which state?',
    options: ['|0⟩', '|1⟩', '|-⟩ = (|0⟩ - |1⟩)/√2', '|+i⟩'],
    correctIndex: 2,
    hint: 'Z leaves |0⟩ untouched and flips the sign of |1⟩.',
    explanation: 'Pauli-Z multiplies |1⟩ by -1, turning (|0⟩ + |1⟩)/√2 into (|0⟩ - |1⟩)/√2, which is the |-⟩ state.'
  },
  {
    id: 11,
    level: 'moderate',
    topic: 'Circuits',
    question: 'How many basis states exist in the combined state vector of a 4-qubit quantum register?',
    options: ['4', '8', '16', '32'],
    correctIndex: 2,
    hint: 'The state space doubles with every added qubit (2ⁿ).',
    explanation: 'An n-qubit register spans 2ⁿ computational basis states. For n = 4, 2⁴ = 16 states (|0000⟩ through |1111⟩).'
  },
  {
    id: 12,
    level: 'moderate',
    topic: 'Measurement',
    question: 'If you measure a Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 across 1000 shots, which outcomes appear?',
    options: ['Roughly 250 each of 00, 01, 10, 11', 'Roughly 500 of |00⟩ and 500 of |11⟩', '1000 of |00⟩ only', 'Roughly 500 of |01⟩ and 500 of |10⟩'],
    correctIndex: 1,
    hint: 'Both qubits are entangled so their outcomes always agree.',
    explanation: 'Only |00⟩ and |11⟩ have non-zero amplitude (1/√2 each), giving ~50% |00⟩ and ~50% |11⟩, and 0% |01⟩ or |10⟩.'
  },

  // ADVANCED (6 questions)
  {
    id: 13,
    level: 'advanced',
    topic: 'Operations',
    question: 'Applying H on q[0] followed by CX(q[0] -> q[1]) on |00⟩ produces which state?',
    options: ['(|00⟩ + |01⟩)/√2', '(|00⟩ + |11⟩)/√2', '(|01⟩ + |10⟩)/√2', '|11⟩'],
    correctIndex: 1,
    hint: 'First create superposition on q[0], then entangle q[1] with q[0].',
    explanation: 'H creates (|0⟩+|1⟩)/√2 on q[0], and CX flips q[1] only when q[0] is |1⟩, producing the Bell state Φ+ = (|00⟩ + |11⟩)/√2.'
  },
  {
    id: 14,
    level: 'advanced',
    topic: 'Operations',
    question: 'What is the matrix action of the Pauli-Z gate on |1⟩?',
    options: ['Maps |1⟩ to |0⟩', 'Maps |1⟩ to i|1⟩', 'Maps |1⟩ to -|1⟩', 'Maps |1⟩ to (|0⟩ - |1⟩)/√2'],
    correctIndex: 2,
    hint: 'Check the bottom-right diagonal entry of diag(1, -1).',
    explanation: 'Pauli-Z leaves |0⟩ unchanged and applies a phase flip of -1 to |1⟩.'
  },
  {
    id: 15,
    level: 'advanced',
    topic: 'Operations',
    question: 'How does the T gate relate to the S (phase) gate?',
    options: ['T² = S', 'T = S²', 'T = X·Z', 'T = H·S'],
    correctIndex: 0,
    hint: 'Compare their Z-rotation angles: π/4 vs π/2.',
    explanation: 'T applies a π/4 (45°) Z-phase rotation, whereas S applies π/2 (90°), so applying T twice equals S.'
  },
  {
    id: 16,
    level: 'advanced',
    topic: 'Algorithms',
    question: 'What asymptotic speedup does Grover’s algorithm achieve for unstructured search over N items?',
    options: ['O(log N)', 'O(√N)', 'O(N log N)', 'O(1)'],
    correctIndex: 1,
    hint: 'It provides a quadratic speedup over classical O(N) linear scan.',
    explanation: 'Grover’s amplitude amplification locates a marked item in O(√N) oracle evaluations compared to O(N) classically.'
  },
  {
    id: 17,
    level: 'advanced',
    topic: 'Quantum states',
    question: 'Why are all quantum gates prior to measurement required to be unitary (U†U = I)?',
    options: ['To reduce chip temperature', 'To preserve total probability and reversibility', 'To duplicate arbitrary unknown quantum states', 'To force immediate wave collapse'],
    correctIndex: 1,
    hint: 'Unitary matrices preserve vector length (norm = 1).',
    explanation: 'Unitary operators preserve vector norm (total probability = 1) and ensure reversible evolution.'
  },
  {
    id: 18,
    level: 'advanced',
    topic: 'Algorithms',
    question: 'Why does the No-Cloning Theorem prevent copying an arbitrary unknown qubit |ψ⟩?',
    options: ['Qubits have too much mass', 'Quantum evolution is linear and unitary', 'Hadamard gates are irreversible', 'Superposition only works at room temperature'],
    correctIndex: 1,
    hint: 'Check what a linear operator U must do to α|0⟩ + β|1⟩ compared to |ψ⟩⊗|ψ⟩.',
    explanation: 'A cloning map |ψ⟩|0⟩ → |ψ⟩|ψ⟩ is non-linear in the amplitudes α and β, contradicting the linearity of unitary quantum mechanics.'
  }
];

function normalizeLevel(level) {
  if (level === 'advanced') return 'advanced';
  if (level === 'moderate') return 'moderate';
  return 'beginner';
}

export async function getQuestionsByLevel(level = 'beginner') {
  const safeLevel = normalizeLevel(level);
  if (isMysqlConnected()) {
    try {
      const rows = await query(
        'SELECT id, level, topic, question, options_json, correct_index AS correctIndex, hint, explanation FROM quiz_questions WHERE level = ? ORDER BY id ASC',
        [safeLevel]
      );
      if (rows.length > 0) {
        return rows.map((r) => ({
          ...r,
          options: typeof r.options_json === 'string' ? JSON.parse(r.options_json) : r.options_json
        }));
      }
    } catch {
      // Fallback if DB schema lacks moderate enum or hint column
    }
  }
  return SEED_QUESTIONS.filter((q) => q.level === safeLevel);
}

export async function saveQuizResult(uid, { level, score, total, correctedMistakes = 0 }) {
  const safeLevel = normalizeLevel(level);
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  if (isMysqlConnected()) {
    try {
      const user = await upsertUser({ uid });
      const res = await query(
        'INSERT INTO quiz_results (user_id, level, score, total, percentage, corrected_mistakes) VALUES (?, ?, ?, ?, ?, ?)',
        [user.id, safeLevel, score, total, percentage, correctedMistakes]
      );
      return { id: res.insertId, level: safeLevel, score, total, percentage, correctedMistakes };
    } catch {
      // Fall through to local store if MySQL enum lacks moderate
    }
  }

  const db = readLocalStore();
  const list = db.quizResults[uid] || [];
  const entry = {
    id: `quiz-${Date.now()}`,
    level: safeLevel,
    score,
    total,
    percentage,
    correctedMistakes,
    createdAt: new Date().toISOString()
  };
  list.unshift(entry);
  db.quizResults[uid] = list;
  writeLocalStore(db);
  return entry;
}
