export const LEARNING_PLAYLISTS = [
  {
    id: 'qiskit-john-watrous',
    title: 'Understanding Quantum Information & Computation',
    provider: 'Qiskit · IBM Quantum (John Watrous)',
    level: 'moderate',
    duration: '16 Lectures · Full Course',
    description: 'Official video series matching IBM Quantum Learning. Covers single systems, multiple systems, quantum circuits, entanglement, and core algorithms.',
    topics: ['Single Systems', 'Circuits', 'Entanglement', 'Algorithms'],
    url: 'https://www.youtube.com/playlist?list=PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO',
    playlistId: 'PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO',
    sourceUrl: 'https://quantum.cloud.ibm.com/'
  },
  {
    id: 'qiskit-intro-hardware',
    title: 'Introduction to Quantum Computing & Quantum Hardware',
    provider: 'Qiskit · Global Summer School',
    level: 'beginner',
    duration: '20+ Sessions · Labs + Theory',
    description: 'Accessible summer school playlist bridging basic qubit physics, quantum circuits, hardware realization, and Qiskit lab walkthroughs.',
    topics: ['Qubits', 'Gates', 'Hardware', 'Qiskit Labs'],
    url: 'https://www.youtube.com/playlist?list=PLOFEBzvs-VvrXTMy5Y2IqmSaUjfnhvBHR',
    playlistId: 'PLOFEBzvs-VvrXTMy5Y2IqmSaUjfnhvBHR',
    sourceUrl: 'https://www.ibm.com/quantum/qiskit'
  },
  {
    id: 'michael-nielsen-qc',
    title: 'Quantum Computing for the Determined',
    provider: 'Michael Nielsen (Co-author, Nielsen & Chuang)',
    level: 'beginner',
    duration: '22 Short Lessons',
    description: 'Clear, short chalkboard-style videos explaining qubits, Bloch vectors, entanglement, teleportation, and quantum math step by step.',
    topics: ['Vectors', 'Qubits', 'Superposition', 'Teleportation'],
    url: 'https://www.youtube.com/playlist?list=PL1826E60FD05B44E4',
    playlistId: 'PL1826E60FD05B44E4',
    sourceUrl: 'https://quantum.country/'
  },
  {
    id: 'mit-804-quantum-physics',
    title: 'MIT 8.04 Quantum Physics I',
    provider: 'MIT OpenCourseWare · Prof. Allan Adams',
    level: 'advanced',
    duration: '24 Full Lectures',
    description: 'Classic university lecture series introducing superposition, wave-particle duality, operators, and the uncertainty principle from first principles.',
    topics: ['Wave Mechanics', 'Superposition', 'Operators', 'Measurement'],
    url: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP61-9PEhRognw5vryrSEVLPr',
    playlistId: 'PLUl4u3cNGP61-9PEhRognw5vryrSEVLPr',
    sourceUrl: 'https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/'
  },
  {
    id: 'qiskit-playlists-hub',
    title: 'Qiskit Official Playlists Hub (Summer Schools & 101)',
    provider: 'Qiskit YouTube Channel',
    level: 'beginner',
    duration: 'Multiple Tracks',
    description: 'Browse all curated playlists including Quantum Computing in Practice, Qiskit in the Classroom, and annual Global Summer School archives.',
    topics: ['Classroom', 'Error Mitigation', 'Coding 101', 'Hardware'],
    url: 'https://www.youtube.com/@qiskit/playlists',
    sourceUrl: 'https://github.com/Qiskit/textbook'
  },
  {
    id: 'nptel-iit-madras',
    title: 'NPTEL: Intro to Quantum Computing & Qiskit',
    provider: 'IIT Madras & IBM Research · NPTEL',
    level: 'moderate',
    duration: '12-Week Academic Course',
    description: 'Structured Indian engineering course covering superposition, entanglement, quantum algorithms, error correction, and Qiskit programming.',
    topics: ['Syllabus Track', 'Algorithms', 'Error Correction', 'Qiskit'],
    url: 'https://onlinecourses.nptel.ac.in/',
    sourceUrl: 'https://github.com/microsoft/QuantumKatas'
  }
];

export const OFFICIAL_SOURCE_LINKS = [
  {
    id: 'ibm-quantum-learning',
    title: 'IBM Quantum Learning',
    category: 'Interactive Textbook & Courses',
    level: 'beginner',
    description: 'Official IBM learning portal with structured modules, worked derivations, and Qiskit code notebooks.',
    url: 'https://quantum.cloud.ibm.com/'
  },
  {
    id: 'qiskit-textbook',
    title: 'Qiskit Open-Source Textbook (GitHub)',
    category: 'Reference Notes',
    level: 'moderate',
    description: 'Community-maintained chapters covering linear algebra, single/multi-qubit gates, Grover, Shor, and VQE.',
    url: 'https://github.com/Qiskit/textbook'
  },
  {
    id: 'microsoft-quantum-katas',
    title: 'Microsoft Quantum Katas',
    category: 'Practice Exercises',
    level: 'moderate',
    description: 'Self-paced hands-on quantum programming exercises and tutorials covering gates, superposition, and algorithms.',
    url: 'https://github.com/microsoft/QuantumKatas'
  },
  {
    id: 'quantum-country',
    title: 'Quantum Country',
    category: 'Guided Reading Notes',
    level: 'beginner',
    description: 'Memory-friendly essays by Michael Nielsen & Andy Matuschak with built-in spaced-repetition questions.',
    url: 'https://quantum.country/'
  },
  {
    id: 'pennylane-qml',
    title: 'PennyLane Quantum Codebook & QML',
    category: 'Code & Chemistry Notes',
    level: 'advanced',
    description: 'Interactive textbook, quantum chemistry modules, and quantum machine learning tutorials by Xanadu.',
    url: 'https://pennylane.ai/qml'
  },
  {
    id: 'mit-ocw-18435j',
    title: 'MIT OCW 18.435J — Quantum Computation',
    category: 'University Lecture Notes',
    level: 'advanced',
    description: 'Formal lecture notes, problem sets, and reading lists from MIT covering algorithms, error correction, and cryptography.',
    url: 'https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/'
  }
];

// VTU-inspired Engineering Study Modules with Downloadable PDF Notes
export const VTU_MODULE_NOTES = [
  {
    code: '22QI101',
    moduleNumber: 'MODULE 1',
    title: 'Foundations of Quantum Computing',
    topic: 'Foundations',
    level: 'beginner',
    hours: '08 Hours',
    credits: 'Core Unit 1',
    syllabus: 'Classical bits vs Qubits, Reversible vs Irreversible Logic, Wave Interference Intuition, Exponential State Space, Dirac Ket Notation Overview.',
    summary: 'Complete university-style overview comparing classical deterministic computing with quantum probability amplitudes and real-world problem scopes.',
    keyFormulas: [
      'Classical Bit: b in {0, 1}',
      'Qubit State: |psi> = alpha|0> + beta|1>',
      'Normalization: |alpha|^2 + |beta|^2 = 1',
      'n-Qubit Dimension: 2^n basis states',
      'Unitary Gate Condition: U_dagger * U = I'
    ],
    circuitDiagram: [
      'q[0]: |0> ---[ H ]---*---[ M ]',
      '                     |        ',
      'q[1]: |0> -----------X---[ M ]'
    ],
    sections: [
      {
        heading: '1.1 Classical Computing vs Quantum Computing',
        points: [
          'Classical computers manipulate deterministic bits (0 or 1) using transistors and Boolean logic gates (AND, OR, NOT).',
          'Many classical gates are irreversible (for example, AND maps 2 input bits to 1 output bit, erasing input history).',
          'Quantum computers use quantum bits (qubits) governed by linear algebra over complex numbers and strictly reversible unitary gates.'
        ]
      },
      {
        heading: '1.2 Why Exponential State Space Matters',
        points: [
          'A register of N classical bits stores 1 definite N-bit string at any given time.',
          'A register of N qubits spans a 2^N-dimensional vector space of complex amplitudes that can be coupled via entanglement.',
          'Note: You cannot read all 2^N amplitudes directly—algorithms must use interference to boost the right answer before measurement.'
        ]
      },
      {
        heading: '1.3 Realistic Scope of Quantum Advantage',
        points: [
          'High-impact domains: molecular chemistry simulation, battery/catalyst discovery, post-quantum cryptography, and structured search.',
          'Everyday tasks like web browsing, video streaming, and office software remain faster and cheaper on classical CPUs/GPUs.'
        ]
      }
    ],
    examQuestions: [
      'Q1. Differentiate between a classical bit and a qubit with suitable mathematical notation. (06 Marks)',
      'Q2. Explain why quantum gates must be reversible prior to measurement. (06 Marks)',
      'Q3. Define normalization condition |alpha|^2 + |beta|^2 = 1 and state its physical meaning. (04 Marks)'
    ],
    sources: [
      { label: 'IBM Quantum Learning', url: 'https://quantum.cloud.ibm.com/' },
      { label: 'Quantum Country — Intro Essay', url: 'https://quantum.country/' },
      { label: 'Qiskit Intro Hardware Playlist', url: 'https://www.youtube.com/playlist?list=PLOFEBzvs-VvrXTMy5Y2IqmSaUjfnhvBHR' }
    ]
  },
  {
    code: '22QI201',
    moduleNumber: 'MODULE 2',
    title: 'Qubits, Bloch Sphere, Superposition & Entanglement',
    topic: 'Quantum states',
    level: 'beginner',
    hours: '08 Hours',
    credits: 'Core Unit 2',
    syllabus: 'Computational Basis States, Bloch Sphere Geometry (theta, phi), Superposition & Relative Phase, Bell States, Separable vs Entangled States.',
    summary: 'Structured study notes on visualizing single-qubit geometry, interference from relative phase, and constructing inseparable Bell pairs.',
    keyFormulas: [
      'Bloch Form: |psi> = cos(theta/2)|0> + e^(i*phi) * sin(theta/2)|1>',
      'Plus State: |+> = (|0> + |1>) / sqrt(2)',
      'Minus State: |-> = (|0> - |1>) / sqrt(2)',
      'Bell State |Phi+>: (|00> + |11>) / sqrt(2)',
      'Bell State |Psi+>: (|01> + |10>) / sqrt(2)'
    ],
    circuitDiagram: [
      'Bell Pair |Phi+>:',
      'q[0]: |0> ---[ H ]---*---[ M ]  -> 50% |00>, 50% |11>',
      '                     |        ',
      'q[1]: |0> -----------X---[ M ]  -> 0%  |01>,  0% |10>'
    ],
    sections: [
      {
        heading: '2.1 The Bloch Sphere Representation',
        points: [
          'Every pure single-qubit state corresponds to a unique point on the surface of a 3D unit sphere.',
          'North Pole represents |0>, South Pole represents |1>, and the equator hosts equal-probability states such as |+>, |->, |+i>, and |-i>.',
          'Polar angle theta sets measurement odds P(0) = cos^2(theta/2), while azimuth phi sets relative phase.'
        ]
      },
      {
        heading: '2.2 Superposition & Wave Interference',
        points: [
          'Superposition is a coherent linear combination of basis states with complex phase—not simply hidden classical randomness.',
          'Applying Hadamard twice (H * H = I) causes |1> terms to cancel destructively, returning |0> with 100% certainty.'
        ]
      },
      {
        heading: '2.3 Quantum Entanglement & Bell States',
        points: [
          'A two-qubit state is entangled if it cannot be factored into (a|0> + b|1>) tensor (c|0> + d|1>).',
          'Creating |Phi+>: apply H on q[0], then CNOT (CX) with control q[0] and target q[1]. Both qubits always agree on readout.'
        ]
      }
    ],
    examQuestions: [
      'Q1. Sketch and label the Bloch sphere marking |0>, |1>, |+>, and |-> states. (06 Marks)',
      'Q2. Prove algebraically that |Phi+> = (|00> + |11>)/sqrt(2) cannot be written as a tensor product of two single-qubit states. (08 Marks)',
      'Q3. Explain constructive and destructive interference using two consecutive Hadamard gates. (06 Marks)'
    ],
    sources: [
      { label: 'Michael Nielsen — Video Series', url: 'https://www.youtube.com/playlist?list=PL1826E60FD05B44E4' },
      { label: 'Qiskit Textbook (GitHub)', url: 'https://github.com/Qiskit/textbook' },
      { label: 'IBM Quantum Learning', url: 'https://quantum.cloud.ibm.com/' }
    ]
  },
  {
    code: '22QI301',
    moduleNumber: 'MODULE 3',
    title: 'Quantum Gates, Circuits & Measurement',
    topic: 'Operations',
    level: 'moderate',
    hours: '08 Hours',
    credits: 'Core Unit 3',
    syllabus: 'Pauli Matrices (X, Y, Z), Hadamard Gate, Phase Gates (S, T), Controlled-X (CNOT), Circuit Identities (HZH = X, T^2 = S), Born Rule & Multi-Shot Readout.',
    summary: 'Engineering reference for universal gate matrices, circuit reading conventions, projective measurement collapse, and common exam identities.',
    keyFormulas: [
      'X = [[0, 1], [1, 0]]   (Bit flip)',
      'Z = [[1, 0], [0, -1]]  (Phase flip)',
      'H = (1/sqrt(2)) * [[1, 1], [1, -1]]',
      'S = diag(1, i),  T = diag(1, e^(i*pi/4)),  T^2 = S',
      'Identity: H * Z * H = X   and   H * X * H = Z',
      'Born Rule: P(k) = |<k|psi>|^2'
    ],
    circuitDiagram: [
      'Phase-to-Bit Flip Identity (H-Z-H = X):',
      'q[0]: |0> ---[ H ]---[ Z ]---[ H ]---[ M ]  -> 100% |1>'
    ],
    sections: [
      {
        heading: '3.1 Single-Qubit Unitary Gates',
        points: [
          'Pauli-X acts as quantum NOT flipping |0> <-> |1>. Pauli-Z flips the sign of |1> to -|1>. Pauli-Y combines both.',
          'Hadamard rotates between Z and X bases, creating equal superpositions from |0> or |1>.',
          'S and T apply pi/2 (90 deg) and pi/4 (45 deg) Z-rotations; {H, S, T, CX} forms a universal gate set.'
        ]
      },
      {
        heading: '3.2 Reading & Composing Quantum Circuits',
        points: [
          'Horizontal wires represent individual qubits evolving in time from left to right starting in |0>.',
          'Gate layers applied in sequence correspond to matrix multiplication right-to-left on the state vector.',
          'Keep circuit depth shallow on noisy hardware to minimize decoherence and gate errors.'
        ]
      },
      {
        heading: '3.3 Projective Measurement & Repeated Shots',
        points: [
          'Measuring collapses superposition into a classical bitstring with probability equal to squared amplitude magnitude.',
          'Running 1024 repeated shots builds a histogram estimating true underlying probabilities.'
        ]
      }
    ],
    examQuestions: [
      'Q1. Verify by matrix multiplication that H * Z * H = X. (06 Marks)',
      'Q2. State the Born Rule. If |psi> = 0.6|0> + 0.8|1>, compute P(0) and P(1). (05 Marks)',
      'Q3. Trace the state vector step by step for the circuit H -> T -> H applied to |0>. (08 Marks)'
    ],
    sources: [
      { label: 'Microsoft Quantum Katas', url: 'https://github.com/microsoft/QuantumKatas' },
      { label: 'John Watrous — Qiskit Playlist', url: 'https://www.youtube.com/playlist?list=PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO' },
      { label: 'Qiskit Official Portal', url: 'https://www.ibm.com/quantum/qiskit' }
    ]
  },
  {
    code: '22QI401',
    moduleNumber: 'MODULE 4',
    title: 'Quantum Algorithms: Deutsch, Grover & Shor',
    topic: 'Algorithms',
    level: 'moderate',
    hours: '08 Hours',
    credits: 'Core Unit 4',
    syllabus: 'Phase Kickback, Deutsch-Jozsa Algorithm, Grover Search (Oracle + Diffusion), Amplitude Amplification Complexity, Quantum Fourier Transform & Shor Overview.',
    summary: 'Exam-focused breakdown of how quantum algorithms achieve speedups using phase kickback, interference, and amplitude amplification.',
    keyFormulas: [
      'Classical Unstructured Search: O(N) queries',
      'Grover Quantum Search: O(sqrt(N)) queries',
      'Grover Optimal Iterations: R approx (pi/4) * sqrt(N)',
      'QFT Action: |x> -> (1/sqrt(N)) * sum e^(2*pi*i*x*k/N) |k>',
      'Oracle Phase Mark: O|x> = (-1)^f(x) |x>'
    ],
    circuitDiagram: [
      'Grover Workflow:',
      '|0..0> --[ H^n ]--[ Oracle O ]--[ Diffuser D ]--[ M ]',
      '                    (flip -1)    (invert mean)'
    ],
    sections: [
      {
        heading: '4.1 Why Quantum Algorithms Are Fast',
        points: [
          'Quantum speedups do not come from brute-force parallel guessing and reading all answers at once.',
          'Algorithms carefully structure phase flips so wrong paths cancel destructively while the target path grows constructively.'
        ]
      },
      {
        heading: '4.2 Grover Amplitude Amplification',
        points: [
          'Step 1: Apply H to all n qubits to create uniform superposition over N = 2^n states.',
          'Step 2 (Oracle): Flip the sign (phase) of the marked target item to negative.',
          'Step 3 (Diffuser): Invert all amplitudes around their mean, boosting target probability while shrinking wrong states.'
        ]
      },
      {
        heading: '4.3 QFT & Shor Factoring Algorithm',
        points: [
          'Quantum Fourier Transform maps periodic amplitude patterns into sharp peaks.',
          'Shor reduces integer factoring to period finding, motivating global migration toward post-quantum cryptography.'
        ]
      }
    ],
    examQuestions: [
      'Q1. Explain the two repeating steps of Grover search with a neat block diagram. (08 Marks)',
      'Q2. Compare query complexity of classical search vs Grover search for N = 1,000,000 items. (04 Marks)',
      'Q3. Outline the role of Quantum Fourier Transform in Shor period-finding algorithm. (08 Marks)'
    ],
    sources: [
      { label: 'John Watrous — Algorithms Lectures', url: 'https://www.youtube.com/playlist?list=PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO' },
      { label: 'MIT OCW 18.435J Notes', url: 'https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/' },
      { label: 'NPTEL Quantum Algorithms Course', url: 'https://onlinecourses.nptel.ac.in/' }
    ]
  },
  {
    code: '22QI501',
    moduleNumber: 'MODULE 5',
    title: 'Applications, Cryptography & Hybrid Quantum Computing',
    topic: 'Applications',
    level: 'advanced',
    hours: '08 Hours',
    credits: 'Core Unit 5',
    syllabus: 'Molecular Simulation, Post-Quantum Cryptography (PQC), Hybrid Variational Workflows (VQE & QAOA), No-Cloning Theorem, Noise & Error Mitigation.',
    summary: 'Applied engineering module connecting theory to real quantum chemistry, cryptography migration, hybrid CPU-QPU loops, and noise limits.',
    keyFormulas: [
      'VQE Objective: min_theta <psi(theta)| H |psi(theta)>',
      'No-Cloning: No unitary U satisfies U|psi>|0> = |psi>|psi>',
      '3-Qubit GHZ State: (|000> + |111>) / sqrt(2)',
      'Key Hybrid Pattern: Quantum Eval -> Classical Optimizer'
    ],
    circuitDiagram: [
      '3-Qubit GHZ Entangled Register:',
      'q[0]: |0> ---[ H ]---*-----------[ M ]',
      '                     |                ',
      'q[1]: |0> -----------X---*-------[ M ]',
      '                         |            ',
      'q[2]: |0> ---------------X-------[ M ]'
    ],
    sections: [
      {
        heading: '5.1 Chemistry & Materials Simulation',
        points: [
          'Molecules obey quantum mechanics natively, making quantum simulation ideal for drug discovery, catalysts, and battery materials.',
          'Variational Quantum Eigensolver (VQE) pairs a parameterized ansatz circuit with a classical optimizer to estimate ground-state energy.'
        ]
      },
      {
        heading: '5.2 Cryptography & Post-Quantum Security',
        points: [
          'Fault-tolerant quantum computers running Shor algorithm could break RSA and ECC public-key cryptosystems.',
          'Organizations are transitioning to lattice-based and hash-based NIST post-quantum cryptography (PQC) standards.'
        ]
      },
      {
        heading: '5.3 No-Cloning Theorem & Error Mitigation',
        points: [
          'Because quantum gates are linear and unitary, arbitrary unknown qubit states cannot be copied.',
          'Error mitigation and quantum error correction codes spread logical information across multiple physical qubits (like GHZ/surface codes).'
        ]
      }
    ],
    examQuestions: [
      'Q1. Explain the hybrid quantum-classical loop used in VQE and QAOA with a flowchart. (08 Marks)',
      'Q2. State and prove conceptually the No-Cloning Theorem for quantum states. (06 Marks)',
      'Q3. Discuss why Shor algorithm motivates adopting Post-Quantum Cryptography (PQC). (06 Marks)'
    ],
    sources: [
      { label: 'PennyLane QML & Chemistry', url: 'https://pennylane.ai/qml' },
      { label: 'MIT 8.04 Quantum Physics I', url: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP61-9PEhRognw5vryrSEVLPr' },
      { label: 'Qiskit Official Playlists Hub', url: 'https://www.youtube.com/@qiskit/playlists' }
    ]
  }
];

export function getResourcesPayload() {
  return {
    playlists: LEARNING_PLAYLISTS,
    sourceLinks: OFFICIAL_SOURCE_LINKS,
    moduleNotes: VTU_MODULE_NOTES
  };
}

export function getModuleNoteByCode(code) {
  const target = String(code || '').trim().toUpperCase();
  return VTU_MODULE_NOTES.find((m) => m.code.toUpperCase() === target) || null;
}
