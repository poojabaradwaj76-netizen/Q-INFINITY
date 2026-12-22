const VALID_MODES = new Set(['beginner', 'advanced', 'notes', 'exam', 'lab']);

export function normalizeMentorMode(mode) {
  const m = String(mode || 'beginner').toLowerCase().trim();
  return VALID_MODES.has(m) ? m : 'beginner';
}

const TOPICS = [
  {
    id: 'superposition',
    keywords: ['superposition', 'hadamard', 'plus state', 'minus state', '|+⟩', '|−⟩', 'double slit', 'coin'],
    title: 'Quantum Superposition',
    beginner: `### Simple Explanation
A classical bit must be strictly **0** or **1**. A qubit in **superposition** holds a coherent blend of both **|0⟩** and **|1⟩** at the same time using wave-like probability amplitudes until you measure it.

### Everyday Analogy
Think of a **spinning coin** in mid-air. While it spins, it isn't strictly Heads or Tails yet—it's in a dynamic blend of both. The moment you catch it (measure), it settles on one face. *(Note: unlike a real coin, quantum amplitudes carry phase signs \`+\` and \`−\`, so they can cancel out via interference!)*

### Quick Formula
\`|ψ⟩ = α|0⟩ + β|1⟩\`  where  \`|α|² + |β|² = 1\`
- **α** and **β**: complex amplitudes for **|0⟩** and **|1⟩**
- **|α|²**: chance of measuring **0**; **|β|²**: chance of measuring **1**
- Equal superposition after Hadamard (**H**): \`|+⟩ = (|0⟩ + |1⟩) / √2\` → 50% \`0\`, 50% \`1\`.

### Try This Next
Open **Quantum Lab**, place **H** on \`q[0]\`, and run 1024 shots—you'll see roughly **50% |0⟩** and **50% |1⟩**. Then add a **second H gate**: interference brings it right back to **100% |0⟩**!`,
    advanced: `### Detailed Explanation
Superposition follows directly from the **linearity** of Hilbert space ℋ = ℂ². Any pure single-qubit state is a normalized linear combination of the computational basis vectors \`|0⟩ = [1, 0]ᵀ\` and \`|1⟩ = [0, 1]ᵀ\`. Crucially, superposition is **not** a classical probabilistic mixture—relative phase \`e^(iφ)\` produces observable **interference**.

### Formulas & Matrix Forms
- General state: \`|ψ⟩ = α|0⟩ + β|1⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩\`
- Normalization: \`⟨ψ|ψ⟩ = |α|² + |β|² = 1\`
- Hadamard matrix: \`H = (1/√2) [[1, 1], [1, −1]]\`
- Basis transformations: \`H|0⟩ = |+⟩\`, \`H|1⟩ = |−⟩\`, \`H² = I\`

### Key Features & Properties
- Coherent amplitudes carry **magnitude** (probability) and **phase** (interference).
- Relative phase is invisible to Z-basis measurement alone, but becomes visible after applying **H**.
- An n-qubit register spans a **2ⁿ-dimensional** complex vector space.
- Projective measurement collapses superposition irreversibly to a single basis state.

### Worked Example
**Problem:** Apply **H** twice to \`|0⟩\` and compute the output state.
1. \`H|0⟩ = (1/√2)(|0⟩ + |1⟩) = |+⟩\`
2. \`H|+⟩ = (1/√2)(H|0⟩ + H|1⟩) = (1/2)[(|0⟩ + |1⟩) + (|0⟩ − |1⟩)]\`
3. The \`+|1⟩\` and \`−|1⟩\` amplitudes cancel destructively.
**Final Answer:** \`H(H|0⟩) = |0⟩\` with **P(0) = 100%** and **P(1) = 0%**.`,
    notes: `### Definition
**Superposition** is the quantum principle allowing a qubit to exist as a coherent linear combination of basis states \`|0⟩\` and \`|1⟩\` prior to measurement.

### Key Formulas
- \`|ψ⟩ = α|0⟩ + β|1⟩\` (general qubit state)
- \`|α|² + |β|² = 1\` (normalization rule / total probability = 1)
- \`|+⟩ = (|0⟩ + |1⟩) / √2\` and \`|−⟩ = (|0⟩ − |1⟩) / √2\`
- \`H² = I\` (applying Hadamard twice restores the original state)

### Core Features
- Governed by complex **probability amplitudes**, not plain percentages.
- Preserves **relative phase**, enabling constructive and destructive interference.
- Created from \`|0⟩\` using a single **Hadamard (H)** gate.
- Collapses to \`|0⟩\` or \`|1⟩\` with Born-rule probabilities upon readout.

### Circuit Diagram
\`\`\`
Superposition & Interference:
q[0]: |0⟩ ──[ H ]──[ M ]        → 50% |0⟩, 50% |1⟩
q[0]: |0⟩ ──[ H ]──[ H ]──[ M ] → 100% |0⟩ (interference!)
\`\`\`

### Quick Revision Points
- Superposition ≠ "hidden 0 or 1"; relative phase proves it is coherent.
- \`P(0) = |α|²\`, \`P(1) = |β|²\`.
- Always apply H on the simulator to verify \`H·H = I\`.`,
    exam: `### 2-Mark Short Answer
**Quantum superposition** is the ability of a qubit to exist in a coherent linear combination of its basis states \`|0⟩\` and \`|1⟩\`: \`|ψ⟩ = α|0⟩ + β|1⟩\`, where \`α, β ∈ ℂ\` satisfy \`|α|² + |β|² = 1\`.

### Structured 5–10 Mark Answer
1. **Concept**: Unlike a classical bit restricted to \`{0, 1}\`, a qubit lives in a 2D complex vector space ℂ².
2. **State Equation**: \`|ψ⟩ = α|0⟩ + β|1⟩\`, where **P(0) = |α|²** and **P(1) = |β|²**.
3. **Creating Superposition**: Apply Hadamard gate \`H = (1/√2)[[1, 1], [1, −1]]\` to \`|0⟩\` to produce \`|+⟩ = (|0⟩ + |1⟩)/√2\`.
4. **Proof of Coherence (Interference)**:
   \`\`\`
   q[0]: |0⟩ ──[ H ]──[ H ]──[ M ]  →  100% |0⟩
   \`\`\`
   Because \`|+⟩\` is coherent, the \`|1⟩\` amplitudes cancel out destructively when **H** is applied again.
5. **Key Difference from Randomness**: A classical coin flip repeated twice stays 50/50; **H·H** deterministically returns **|0⟩**.

### Likely Exam Questions
- Define superposition and normalization with suitable notation. *(04 Marks)*
- Explain how \`H → H\` proves superposition is different from classical probability. *(06 Marks)*

### Common Mistakes to Avoid
- Forgetting to **square** the amplitude magnitude when finding probability (use \`|α|²\`, not \`α\`).
- Saying superposition means a qubit "is both 0 and 1 classically" without mentioning **phase/interference**.

### Memory Trick
**"H-H Goes Home"** — one **H** spreads you 50/50; a second **H** interferes you straight back home!`,
    lab: `### Goal
Build an equal superposition with **H** and verify quantum interference with a second **H** gate.

### Step-by-Step Instructions
1. Set **QUBITS** to \`1\` and **SHOTS** to \`1024\`.
2. Click gate **H** with Target \`q[0]\` and click **Run Circuit**.
3. Record the measurement histogram (expect ~50% \`|0⟩\`, ~50% \`|1⟩\`).
4. Add a **second H** gate on Target \`q[0]\` and click **Run Circuit** again.

### State Vector After Each Gate
- Start: \`|0⟩\` → 100% \`0\`
- After 1st **H**: \`|+⟩ = (|0⟩ + |1⟩)/√2 ≈ 0.707|0⟩ + 0.707|1⟩\`
- After 2nd **H**: \`|0⟩ = 1.000|0⟩ + 0.000|1⟩\`

### Expected Output
- Single **H**: nearly even bars for \`0\` and \`1\`.
- Double **H·H**: **100%** bar on \`0\`, **0%** on \`1\`.

### Experiment Extension
Insert a **Z** gate between the two **H** gates (\`H → Z → H\`) and watch the output flip cleanly to **100% |1⟩**!`
  },

  {
    id: 'entanglement',
    keywords: ['entangle', 'bell', 'ghz', 'cnot', 'cx', 'phi+', 'psi+', 'inseparable', 'epr', 'teleport'],
    title: 'Quantum Entanglement & Bell States',
    beginner: `### Simple Explanation
**Entanglement** links two or more qubits so tightly that they share **one single quantum state**. Neither qubit has an independent outcome anymore—measuring one immediately tells you the exact outcome of the other!

### Everyday Analogy
Imagine a pair of **linked magic gloves** sealed in two boxes. Even if one box stays on Earth and the other goes to Mars, the moment you check your box and see \`0\`, your partner's box is guaranteed to show \`0\` too. *(Important: this cannot send faster-than-light messages—each person still sees random 50/50 results until they compare notes!)*

### Quick Formula
The most famous entangled state is the **Bell state |Φ⁺⟩**:
\`|Φ⁺⟩ = (|00⟩ + |11⟩) / √2\`
- 50% chance of measuring **|00⟩**, 50% chance of **|11⟩**
- **0%** chance of **|01⟩** or **|10⟩**!

### Try This Next
In **Quantum Lab**, set **QUBITS** to \`2\`, place **H** on \`q[0]\`, then place **CX** (Control \`q[0]\`, Target \`q[1]\`). Click **Run Circuit** and watch **|01⟩** and **|10⟩** vanish to zero!`,
    advanced: `### Detailed Explanation
A composite two-qubit state \`|ψ⟩ ∈ ℂ² ⊗ ℂ²\` is **separable** iff it factors into \`|a⟩ ⊗ |b⟩\`. If **no** such factorization exists, the state is **entangled**. Entanglement is the non-classical correlation resource powering quantum teleportation, superdense coding, and error correction.

### Formulas & Bell Basis
The four maximally entangled orthonormal **Bell states** are:
- \`|Φ⁺⟩ = (|00⟩ + |11⟩) / √2\`  (built by \`CX(H|0⟩ ⊗ |0⟩)\`)
- \`|Φ⁻⟩ = (|00⟩ − |11⟩) / √2\`  (apply \`X\` on \`q[0]\` first)
- \`|Ψ⁺⟩ = (|01⟩ + |10⟩) / √2\`  (apply \`X\` on \`q[1]\` first)
- \`|Ψ⁻⟩ = (|01⟩ − |10⟩) / √2\`  (apply \`X\` on both \`q[0], q[1]\`)

### Proof of Non-Separability
Suppose \`|Φ⁺⟩ = (a|0⟩ + b|1⟩)(c|0⟩ + d|1⟩) = ac|00⟩ + ad|01⟩ + bc|10⟩ + bd|11⟩\`.
Matching coefficients gives \`ac = 1/√2\`, \`bd = 1/√2\`, \`ad = 0\`, \`bc = 0\`.
Then \`(ac)(bd) = (ad)(bc) ⇒ 1/2 = 0\`, a **contradiction**!

### Key Features & Properties
- Violates local classical limits (Bell / CHSH inequality).
- Local reduced density matrix of either qubit alone is maximally mixed (\`ρ = I/2\`).
- Cannot transmit faster-than-light information (no-signaling theorem).`,
    notes: `### Definition
**Quantum entanglement** is a multi-qubit correlation in which the joint state cannot be written as a tensor product of individual qubit states.

### Key Formulas
- \`|Φ⁺⟩ = (|00⟩ + |11⟩) / √2\` (Bell pair)
- \`|GHZ⟩ = (|000⟩ + |111⟩) / √2\` (3-qubit entangled state)
- Separable condition: \`|ψ⟩ = |a⟩ ⊗ |b⟩\` (entangled iff impossible)

### Core Features
- Perfect outcome correlation: measuring \`q[0]\` locks \`q[1]\`.
- Generated by combining **Hadamard (H)** + **CNOT (CX)**.
- Essential for **teleportation**, **superdense coding**, and **QEC**.
- Respects the no-signaling theorem (no FTL communication).

### Circuit Diagram
\`\`\`
Bell State |Φ⁺⟩:
q[0]: |0⟩ ──[ H ]──●──[ M ]  → 50% |00⟩, 50% |11⟩
                   │
q[1]: |0⟩ ─────────X──[ M ]  →  0% |01⟩,  0% |10⟩
\`\`\`

### Quick Revision Points
- **H** creates superposition; **CX** entangles it across wires.
- Always know the \`ac·bd = ad·bc\` contradiction proof for exams!`,
    exam: `### 2-Mark Short Answer
**Entanglement** is a non-classical correlation where a multi-qubit state cannot be factored into single-qubit states (\`|ψ⟩ ≠ |a⟩ ⊗ |b⟩\`), such as the Bell state \`|Φ⁺⟩ = (|00⟩ + |11⟩)/√2\`.

### Structured 5–10 Mark Answer
1. **Definition**: Joint state lives in tensor-product space ℂ² ⊗ ℂ² without independent single-qubit descriptions.
2. **Circuit to Create |Φ⁺⟩**:
   \`\`\`
   q[0]: |0⟩ ──[ H ]──●──[ M ]
                      │
   q[1]: |0⟩ ─────────X──[ M ]
   \`\`\`
3. **State Evolution**: \`|00⟩ →H₀ (|00⟩ + |10⟩)/√2 →CX (|00⟩ + |11⟩)/√2\`.
4. **Algebraic Proof of Entanglement**: Matching \`ac = bd = 1/√2\` and \`ad = bc = 0\` yields \`1/2 = 0\` (contradiction).
5. **Applications**: Quantum teleportation, superdense coding, QKD (E91 protocol), and error correction codes.

### Likely Exam Questions
- Prove algebraically that \`|Φ⁺⟩\` is entangled. *(08 Marks)*
- Draw the Bell-state circuit and list all four Bell states. *(06 Marks)*

### Common Mistakes to Avoid
- Writing \`CX\` *before* \`H\` — starting from \`|00⟩\`, \`CX\` alone leaves it unentangled at \`|00⟩\`!
- Claiming entanglement sends messages faster than light.

### Memory Trick
**"H Opens, CX Links"** — always put **H** on the control first, then **CX** to link them.`,
    lab: `### Goal
Build and verify the 2-qubit maximally entangled Bell state **|Φ⁺⟩**.

### Step-by-Step Instructions
1. Set **QUBITS** to \`2\` and **SHOTS** to \`1024\`.
2. Add gate **H** on Target \`q[0]\`.
3. Add gate **CX** with Control \`q[0]\` and Target \`q[1]\`.
4. Click **Run Circuit** and inspect the measurement bars.

### State Vector After Each Gate
- Start: \`|00⟩\`
- After **H** on \`q[0]\`: \`(|00⟩ + |10⟩)/√2\`
- After **CX** (\`q[0] → q[1]\`): \`|Φ⁺⟩ = (|00⟩ + |11⟩)/√2\`

### Expected Output
- Roughly **50% |00⟩** and **50% |11⟩**
- Exactly **0% |01⟩** and **0% |10⟩**!

### Experiment Extension
Add a **3rd qubit** (\`QUBITS = 3\`) and place **CX** from \`q[1]\` to \`q[2]\` to create the **GHZ state** \`(|000⟩ + |111⟩)/√2\`.`
  },

  {
    id: 'bloch',
    keywords: ['bloch', 'sphere', 'theta', 'phi', 'qubit', 'polar', 'equator', 'global phase', 'relative phase'],
    title: 'Qubits & The Bloch Sphere',
    beginner: `### Simple Explanation
A **qubit** is the basic unit of quantum information. The **Bloch sphere** is a 3D map of every pure single-qubit state:
- **North Pole** = \`|0⟩\`
- **South Pole** = \`|1⟩\`
- **Equator** = equal 50/50 superpositions like \`|+⟩\`, \`|−⟩\`, \`|+i⟩\`, \`|−i⟩\`!

### Everyday Analogy
Think of **Earth's globe**:
- Latitude (**θ**) tells you how close you are to \`|0⟩\` (North) or \`|1⟩\` (South).
- Longitude (**φ**) tells you your **relative phase** around the equator!

### Quick Formula
\`|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩\`
- \`0 ≤ θ ≤ π\` (polar angle — sets measurement odds)
- \`0 ≤ φ < 2π\` (azimuthal angle — sets phase)
- \`P(0) = cos²(θ/2)\`, \`P(1) = sin²(θ/2)\`

### Try This Next
Open **Explore**, choose **Qubit**, and drag the **Bloch angle θ** slider from \`0°\` (pure \`|0⟩\`) through \`90°\` (equator 50/50) to \`180°\` (pure \`|1⟩\`)!`,
    advanced: `### Detailed Explanation
Every normalized pure single-qubit state \`|ψ⟩ = α|0⟩ + β|1⟩\` has 4 real parameters, reduced to **2 physical angles (θ, φ)** by normalization (\`|α|² + |β|² = 1\`) and discarding unobservable **global phase** \`e^(iγ)\`.

### Formulas & Cartesian Coordinates
\`|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩\`
Mapped onto unit sphere coordinates \`(x, y, z) ∈ ℝ³\`:
- \`x = sin(θ) cos(φ)\`
- \`y = sin(θ) sin(φ)\`
- \`z = cos(θ)\`  with  \`x² + y² + z² = 1\`

### Key Landmarks
- \`|0⟩ → (0, 0, +1)\`  (\`θ = 0\`)
- \`|1⟩ → (0, 0, −1)\`  (\`θ = π\`)
- \`|+⟩ → (+1, 0, 0)\`, \`|−⟩ → (−1, 0, 0)\`  (\`θ = π/2, φ = 0, π\`)
- \`|+i⟩ → (0, +1, 0)\`, \`|−i⟩ → (0, −1, 0)\`  (\`θ = π/2, φ = π/2, 3π/2\`)

### Worked Example
**Problem:** Find \`P(0)\` and \`P(1)\` when \`θ = π/3 (60°)\`.
1. \`θ/2 = 30°\`.
2. \`P(0) = cos²(30°) = (√3/2)² = 3/4 = 75%\`.
3. \`P(1) = sin²(30°) = (1/2)² = 1/4 = 25%\`.
**Final Answer:** **75%** chance of \`|0⟩\`, **25%** chance of \`|1⟩\`.`,
    notes: `### Definition
The **Bloch sphere** is a 3D unit sphere providing a 1-to-1 geometric map of all pure single-qubit states up to global phase.

### Key Formulas
- \`|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩\`
- \`P(0) = cos²(θ/2)\`, \`P(1) = sin²(θ/2)\`
- \`x = sin(θ)cos(φ)\`, \`y = sin(θ)sin(φ)\`, \`z = cos(θ)\`

### Core Features
- Orthogonal basis states (\`|0⟩\` and \`|1⟩\`) sit **180° apart** (opposite poles).
- **Single-qubit unitary gates** act as rigid rotations of the Bloch vector.
- **Global phase** does not change the Bloch point or measurement odds.
- **Mixed states** lie strictly *inside* the sphere (\`r < 1\`).

### Key Points Diagram
\`\`\`
         |0⟩ (North, θ=0)
          │
  |−⟩ ────┼──── |+⟩   (Equator, θ=π/2)
          │
         |1⟩ (South, θ=π)
\`\`\`

### Quick Revision Points
- Always divide **θ by 2** in the ket formula!
- **X, Y, Z** rotate by **π (180°)** around the x, y, z axes.`,
    exam: `### 2-Mark Short Answer
The **Bloch sphere** is a unit 3D sphere representing pure single-qubit states as \`|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩\`, with \`|0⟩\` at the North Pole, \`|1⟩\` at the South Pole, and equal superpositions on the equator.

### Structured 5–10 Mark Answer
1. **Derivation**: Start with \`|ψ⟩ = α|0⟩ + β|1⟩\`, apply \`|α|² + |β|² = 1\`, remove unobservable global phase, leaving angles \`θ ∈ [0, π]\` and \`φ ∈ [0, 2π)\`.
2. **State Formula**: \`|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩\`.
3. **Standard Coordinates**:
   - \`|0⟩\`: \`θ = 0\`, \`(0, 0, 1)\`
   - \`|1⟩\`: \`θ = π\`, \`(0, 0, −1)\`
   - \`|+⟩, |−⟩\`: \`θ = π/2, φ = 0, π\`
   - \`|+i⟩, |−i⟩\`: \`θ = π/2, φ = π/2, 3π/2\`
4. **Gate Rotations**: **X** = 180° around X; **Z** = 180° around Z; **S** = 90° around Z; **T** = 45° around Z.
5. **Measurement Odds**: \`P(0) = cos²(θ/2)\`, \`P(1) = sin²(θ/2)\`.

### Likely Exam Questions
- Sketch and label the Bloch sphere with \`|0⟩, |1⟩, |+⟩, |−⟩\`. *(06 Marks)*
- Explain the physical meaning of **θ** and **φ**. *(04 Marks)*

### Common Mistakes to Avoid
- Writing \`cos(θ)\` instead of \`cos(θ/2)\` inside the ket formula.
- Confusing orthogonal states (**180° apart** on the Bloch sphere) with 90°.

### Memory Trick
**"Latitude = Odds (θ/2), Longitude = Phase (φ)."**`,
    lab: `### Goal
Visualize rotations around the Bloch sphere using **H**, **Z**, **S**, and **H**.

### Step-by-Step Instructions
1. Set **QUBITS** to \`1\` and **SHOTS** to \`1024\`.
2. Place **H** on \`q[0]\` → moves Bloch vector to **|+⟩** (equator, \`+X\`).
3. Add **Z** on \`q[0]\` → rotates **180°** around Z axis to **|−⟩** (\`−X\`).
4. Add **H** on \`q[0]\` → maps **|−⟩** straight to South Pole **|1⟩**!
5. Click **Run Circuit**.

### Expected Output
- **100% |1⟩** (proves \`H·Z·H = X\`).

### Experiment Extension
Swap **Z** for **S** (90° rotation) and run again—now the vector lands at \`|+i⟩\` on the equator, giving **50% |0⟩, 50% |1⟩**!`
  },

  {
    id: 'gates',
    keywords: ['gate', 'pauli', 'matrix', 'unitary', 'hzh', 's gate', 't gate', 'x gate', 'y gate', 'z gate', 'reversible'],
    title: 'Quantum Gates & Circuit Identities',
    beginner: `### Simple Explanation
Quantum gates are the **building blocks** of quantum circuits. Every gate is **reversible** (you can always run it backward to recover the exact input) and rotates a qubit smoothly on the Bloch sphere.

### Core Single-Qubit Gates
- **X (Quantum NOT)**: flips \`|0⟩ ↔ |1⟩\`
- **Z (Phase flip)**: keeps \`|0⟩\`, flips sign of \`|1⟩ → −|1⟩\`
- **H (Hadamard)**: creates 50/50 superposition (\`|0⟩ → |+⟩\`, \`|1⟩ → |−⟩\`)
- **S / T**: quarter-turn (\`90°\`) and eighth-turn (\`45°\`) phase rotations
- **CX (CNOT)**: flips target qubit only when control qubit is \`|1⟩\`

### Everyday Analogy
Think of precision **mirrors and lenses** steering a laser beam along a table—every lens rotates the beam cleanly without destroying light.

### Try This Next
In **Quantum Lab**, place **H → Z → H** on \`q[0]\` and run it. You'll get **100% |1⟩**, proving \`H·Z·H = X\`!`,
    advanced: `### Detailed Explanation
Every ideal quantum gate is represented by a **unitary matrix U** satisfying \`U†U = UU† = I\`, preserving vector length (normalization) and guaranteeing reversibility prior to measurement.

### Core Gate Matrices
- \`X = [[0, 1], [1, 0]]\`   (Bit flip, \`X² = I\`)
- \`Y = [[0, −i], [i, 0]]\`  (Bit + phase flip)
- \`Z = [[1, 0], [0, −1]]\`  (Phase flip, \`Z² = I\`)
- \`H = (1/√2) [[1, 1], [1, −1]]\`
- \`S = diag(1, i)\`,  \`T = diag(1, e^(iπ/4))\`,  \`T² = S\`,  \`S² = Z\`

### Key Identities
- \`H·Z·H = X\`  and  \`H·X·H = Z\`
- \`H² = X² = Y² = Z² = I\`
- Universal gate set: \`{H, S, T, CX}\`

### Worked Example
**Problem:** Verify \`H·Z·H = X\`.
1. \`Z·H = (1/√2) [[1, 0], [0, −1]] [[1, 1], [1, −1]] = (1/√2) [[1, 1], [−1, 1]]\`
2. \`H·(Z·H) = (1/2) [[1, 1], [1, −1]] [[1, 1], [−1, 1]] = (1/2) [[0, 2], [2, 0]]\`
**Final Answer:** \`[[0, 1], [1, 0]] = X\`.`,
    notes: `### Definition
A **quantum gate** is a reversible unitary linear operator (\`U†U = I\`) transforming qubit state vectors while preserving total probability.

### Key Matrices
- \`X = [[0,1],[1,0]]\`, \`Z = [[1,0],[0,−1]]\`
- \`H = (1/√2)[[1,1],[1,−1]]\`
- \`S = diag(1, i)\`, \`T = diag(1, e^(iπ/4))\`

### Essential Identities
- \`H·Z·H = X\` and \`H·X·H = Z\`
- \`T² = S\`, \`S² = Z\`, \`Z² = I\`
- \`{H, S, T, CX}\` forms a universal quantum gate set.

### Circuit Identity Diagram
\`\`\`
Phase-to-Bit Flip (H·Z·H = X):
q[0]: |0⟩ ──[ H ]──[ Z ]──[ H ]──[ M ]  ≡  q[0]: |0⟩ ──[ X ]──[ M ]  → 100% |1⟩
\`\`\`

### Quick Revision Points
- Gates multiply **right-to-left** when applied to \`|ψ⟩\`.
- All quantum gates are strictly reversible before measurement.`,
    exam: `### 2-Mark Short Answer
A **quantum gate** is a reversible unitary transformation (**U†U = I**) acting on qubits. Examples: Pauli-X (bit flip), Pauli-Z (phase flip), Hadamard **H** (superposition), and **CX** (entanglement).

### Structured 5–10 Mark Answer
1. **Unitarity Condition**: \`U†U = I\` preserves norm (\`⟨ψ|U†U|ψ⟩ = 1\`) and guarantees invertibility.
2. **Standard Matrices**: Write **X, Y, Z, H, S, T** explicitly.
3. **Proof of H·Z·H = X**: Multiply \`Z·H = (1/√2)[[1,1],[−1,1]]\`, then left-multiply by **H** to get \`[[0,1],[1,0]] = X\`.
4. **Phase Hierarchy**: \`T² = S\`, \`S² = Z\`, \`Z² = I\`.
5. **Universal Gate Set**: \`{H, S, T, CX}\` approximates any n-qubit unitary operation.

### Likely Exam Questions
- Prove by matrix multiplication that \`H·Z·H = X\`. *(06 Marks)*
- Explain why quantum gates must be reversible. *(05 Marks)*

### Memory Trick
**"T twice makes S, S twice makes Z, Z twice is Identity!"**`,
    lab: `### Goal
Verify the **H·Z·H = X** circuit identity directly in Quantum Lab.

### Step-by-Step Instructions
1. Set **QUBITS** to \`1\`, **SHOTS** to \`1024\`.
2. Add **H**, then **Z**, then **H** on Target \`q[0]\`.
3. Click **Run Circuit** → expect **100% |1⟩**.
4. Clear the circuit and place just **X** on \`q[0]\` → same **100% |1⟩** output!

### State Vector Evolution
- Start: \`|0⟩\`
- After **H**: \`|+⟩ = (|0⟩ + |1⟩)/√2\`
- After **Z**: \`|−⟩ = (|0⟩ − |1⟩)/√2\`
- After **H**: \`|1⟩\` (100% certainty)`
  },

  {
    id: 'measurement',
    keywords: ['measure', 'born rule', 'collapse', 'shot', 'probability', 'readout', 'observer'],
    title: 'Measurement & The Born Rule',
    beginner: `### Simple Explanation
When you **measure** a qubit in the standard basis (\`{|0⟩, |1⟩}\`), you always get a **definite classical answer**: either \`0\` or \`1\`. The quantum superposition **collapses** to whichever result you observed.

### Everyday Analogy
Imagine a **hidden spinner** behind a curtain. One peek (1 shot) only gives you **one outcome**. To figure out the true odds of the spinner, you must run it **hundreds or thousands of shots** and tally the results!

### Quick Formula (Born Rule)
For \`|ψ⟩ = α|0⟩ + β|1⟩\`:
- \`P(0) = |α|²\`
- \`P(1) = |β|²\`
- \`P(0) + P(1) = 1\`

### Try This Next
In **Quantum Lab**, place **H** on \`q[0]\`. Run with **256 shots**, then **4096 shots**—notice how more shots get closer to the exact 50/50 split!`,
    advanced: `### Detailed Explanation
Projective measurement in an orthonormal basis \`{|k⟩}\` is described by projectors \`P_k = |k⟩⟨k|\` with \`∑ P_k = I\`. It is the **only irreversible** step in a quantum circuit.

### Born Rule & Post-Measurement State
- Probability of outcome \`k\`: \`P(k) = ⟨ψ|P_k|ψ⟩ = |⟨k|ψ⟩|²\`
- State immediately after observing \`k\`: \`|ψ'⟩ = |k⟩\`

### Worked Example
**Problem:** Given \`|ψ⟩ = 0.6|0⟩ + 0.8i|1⟩\`, find \`P(0)\` and \`P(1)\`.
1. \`P(0) = |0.6|² = 0.36 = 36%\`
2. \`P(1) = |0.8i|² = 0.64 = 64%\`
3. Check: \`0.36 + 0.64 = 1.00 ✓\`
**Final Answer:** **36% chance of 0**, **64% chance of 1**.`,
    notes: `### Definition
**Quantum measurement** extracts a classical bitstring from a quantum state with probability given by the **Born Rule**, collapsing superposition.

### Key Formulas
- \`P(k) = |⟨k|ψ⟩|²\` (Born Rule)
- \`P(0) = |α|²\`, \`P(1) = |β|²\`, \`|α|² + |β|² = 1\`

### Core Features
- Irreversible (non-unitary) step at the end of a circuit.
- Destroys unmeasured relative phase information.
- Repeated **shots** (e.g., 1024 or 4096) build an empirical histogram.`,
    exam: `### 2-Mark Short Answer
The **Born Rule** states that measuring \`|ψ⟩ = α|0⟩ + β|1⟩\` yields \`0\` with probability **|α|²** and \`1\` with probability **|β|²**, collapsing the qubit to that basis state.

### Structured 5-Mark Answer
1. State **Born Rule**: \`P(k) = |⟨k|ψ⟩|²\`.
2. Verify normalization: \`∑|α_k|² = 1\`.
3. Explain **collapse** and why you cannot measure all amplitudes in one shot.
4. Solve numerical example: for \`0.6|0⟩ + 0.8|1⟩\`, \`P(0) = 36%\`, \`P(1) = 64%\`.

### Memory Trick
**"Square the Amplitude, Get the Odds."**`,
    lab: `### Goal
See how shot count improves measurement accuracy on a 50/50 qubit.

### Step-by-Step Instructions
1. Set **QUBITS** to \`1\`, add **H** on \`q[0]\`.
2. Run with **SHOTS = 256** and note how far from 50.0% the bars sit.
3. Increase to **SHOTS = 4096** and click **Run Circuit** again—bars converge tightly near 50% / 50%!`
  },

  {
    id: 'algorithms',
    keywords: ['grover', 'shor', 'qft', 'fourier', 'deutsch', 'jozsa', 'oracle', 'diffuser', 'algorithm', 'speedup', 'pqc', 'cryptography', 'rsa'],
    title: 'Quantum Algorithms (Deutsch, Grover & Shor)',
    beginner: `### Simple Explanation
Quantum computers aren't faster because they try everything and magically read all answers. They use **interference** to **boost the right answer's wave** while canceling wrong answers!

### Top Three Algorithms
- **Deutsch–Jozsa**: decides if a mystery function is constant or balanced in **1 query**.
- **Grover's Search**: finds a marked item in an unsorted list of **N** items in about **√N** steps (1,000 steps instead of 1,000,000!).
- **Shor's Algorithm**: uses the **Quantum Fourier Transform (QFT)** to find hidden periods and factor large numbers exponentially faster—motivating **Post-Quantum Cryptography (PQC)**.`,
    advanced: `### Detailed Explanation
Quantum algorithms convert function structure into **phase flips** via phase kickback, then apply constructive/destructive interference before readout.

### Key Complexity Formulas
- Classical unstructured search: **O(N)** queries
- **Grover's search**: **O(√N)** queries, optimal iterations \`R ≈ (π/4)√N\`
- Oracle phase mark: \`O|x⟩ = (−1)^f(x) |x⟩\`
- **QFT**: \`|x⟩ → (1/√N) ∑ e^(2πixk/N) |k⟩\`

### Grover Workflow Diagram
\`\`\`
|0…0⟩ ──[ H⊗ⁿ ]──[ Oracle O ]──[ Diffuser D ]──[ M ]
                  (flip sign)   (invert mean)
\`\`\`

### Worked Example
For **N = 1,000,000** items:
- Classical worst-case checks: **1,000,000**
- Grover iterations: \`(π/4) × √1,000,000 ≈ 785\` queries!`,
    notes: `### Key Quantum Algorithms
- **Deutsch–Jozsa**: 1 quantum query vs \`2^(n−1) + 1\` classical queries.
- **Grover's Search**: **O(√N)** quadratic speedup using **Oracle + Diffuser**.
- **Shor's Algorithm**: **QFT** period finding → breaks RSA/ECC on fault-tolerant QC.

### Core Formulas
- \`R ≈ (π/4)√N\` (Grover iterations)
- \`O|x⟩ = (−1)^f(x)|x⟩\` (phase oracle)

### Block Diagram
\`\`\`
|0…0⟩ ──[ Hⁿ ]──[ Oracle ]──[ Diffuser ]──[ M ]
\`\`\`

### Exam Tip
Compare **O(N)** vs **O(√N)** clearly and explain **why** Shor motivates NIST Post-Quantum Cryptography (PQC).`,
    exam: `### 2-Mark Short Answer
**Grover's algorithm** searches an unsorted database of **N** items in **O(√N)** queries by repeating two steps: **Oracle** (marks the target with a \`−1\` phase) and **Diffuser** (amplifies the marked amplitude).

### Structured 5–10 Mark Answer
1. **Initialization**: Apply \`H⊗ⁿ\` to form uniform superposition over \`N = 2ⁿ\` states.
2. **Oracle Step**: Flip target sign \`O|x⟩ = (−1)^f(x)|x⟩\`.
3. **Diffusion Step**: Invert all amplitudes about their mean, boosting target probability.
4. **Optimal Iterations**: \`R ≈ (π/4)√N\`.
5. **Shor & QFT Overview**: Shor reduces factoring to period finding using **QFT**, motivating **Post-Quantum Cryptography (PQC)** standards.

### Memory Trick
**"Mark with minus, Bounce off average!"** (Oracle → Diffuser).`,
    lab: `### Goal
Mimic the **phase-mark → interference** principle behind Grover & Deutsch algorithms.

### Step-by-Step Instructions
1. Set **QUBITS** to \`1\`, **SHOTS** to \`1024\`.
2. Add **H** to create uniform superposition (\`50/50\`).
3. Add **Z** as a simple phase oracle (flips the sign of \`|1⟩\`).
4. Add **H** as the diffuser/interference step and click **Run Circuit**.

### Expected Output
- **100% |1⟩** — the hidden \`−1\` phase was turned into a deterministic measurement result!`
  },

  {
    id: 'applications',
    keywords: ['vqe', 'qaoa', 'no-cloning', 'cloning', 'chemistry', 'molecule', 'hybrid', 'error', 'noise', 'decoherence', 'mitigation'],
    title: 'Hybrid Quantum Computing, VQE & No-Cloning',
    beginner: `### Simple Explanation
Today's quantum computers are **hybrid partners** to classical computers: the **quantum chip (QPU)** runs a short circuit to evaluate energy/cost, and a **classical CPU** adjusts angles to improve the next try!

### Two Big Rules
- **Chemistry & Optimization (VQE / QAOA)**: ideal for simulating molecules, catalysts, and battery materials.
- **No-Cloning Theorem**: you can **never** make an exact copy of an unknown quantum state (\`U|ψ⟩|0⟩ ≠ |ψ⟩|ψ⟩\`). That keeps quantum cryptography fundamentally secure!`,
    advanced: `### Detailed Explanation
- **VQE (Variational Quantum Eigensolver)**: minimizes expectation energy \`E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩\` via a quantum-classical feedback loop.
- **No-Cloning Theorem**: linearity of unitary operators forbids copying two non-orthogonal states \`|ψ⟩, |φ⟩\` simultaneously.

### Proof Sketch (No-Cloning)
Assume \`U|ψ⟩|0⟩ = |ψ⟩|ψ⟩\` and \`U|φ⟩|0⟩ = |φ⟩|φ⟩\`. Taking inner products gives \`⟨ψ|φ⟩ = ⟨ψ|φ⟩²\`, forcing \`⟨ψ|φ⟩ ∈ {0, 1}\`—so arbitrary unknown states cannot be cloned.

### Hybrid Loop Diagram
\`\`\`
Classical Optimizer (updates θ) ──▶ Quantum Circuit |ψ(θ)⟩ ──▶ Measure ⟨H⟩
         ▲                                                          │
         └──────────────────────────────────────────────────────────┘
\`\`\``,
    notes: `### Key Concepts
- **VQE Objective**: \`min_θ ⟨ψ(θ)|H|ψ(θ)⟩\` (hybrid CPU + QPU loop).
- **No-Cloning Theorem**: no unitary \`U\` satisfies \`U|ψ⟩|0⟩ = |ψ⟩|ψ⟩\` for arbitrary \`|ψ⟩\`.
- **Error Mitigation / QEC**: protects fragile qubits from decoherence noise.`,
    exam: `### 2-Mark Short Answer
The **No-Cloning Theorem** states that no unitary quantum operation can produce an exact independent copy of an arbitrary unknown qubit state: \`U|ψ⟩|0⟩ = |ψ⟩|ψ⟩\` is impossible.

### Structured 5–8 Mark Answer
1. **Hybrid VQE Loop**: Initialize ansatz \`|ψ(θ)⟩\`, measure Hamiltonian expectation \`⟨H⟩\`, update parameters \`θ\` classically until convergence.
2. **No-Cloning Proof**: Inner product gives \`⟨ψ|φ⟩ = (⟨ψ|φ⟩)²\`, valid only for identical or orthogonal states.
3. **Applications**: Drug/catalyst simulation, logistics optimization (QAOA), and quantum-safe cryptography.`,
    lab: `### Goal
Build a **3-qubit GHZ entangled state** used in error-correction and parity checks.

### Step-by-Step Instructions
1. Set **QUBITS** to \`3\`, **SHOTS** to \`1024\`.
2. Place **H** on \`q[0]\`.
3. Place **CX** (\`q[0] → q[1]\`).
4. Place **CX** (\`q[1] → q[2]\`).
5. Click **Run Circuit** → expect **50% |000⟩** and **50% |111⟩**!`
  }
];

function findTopic(question) {
  const q = String(question || '').toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw)) score += kw.length >= 6 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }

  return best;
}

function buildGeneralReply(question, mode) {
  const cleanQ = String(question || '').trim();
  const modeNote =
    mode === 'exam'
      ? 'Ask for **exam prep** on a specific topic like *Bloch sphere*, *Superposition*, *Entanglement*, *Quantum Gates*, or *Grover\'s algorithm* to get full 2/5/10-mark answers and memory tricks.'
      : mode === 'lab'
        ? 'Try asking for a **Lab guide** on *Bell state*, *Superposition*, *H·Z·H identity*, or *GHZ state* for exact clickable Quantum Lab steps.'
        : mode === 'notes'
          ? 'Name any module topic (*Superposition*, *Bloch sphere*, *Quantum Gates*, *Measurement*, *Grover*, or *VQE / No-Cloning*) to generate clean revision notes ready for **My Notes**.'
          : 'Try asking about any core topic below and I will break it down immediately:';

  return `### Q-INFINITY Local Quantum Mentor
Here is a quick guide related to **"${cleanQ.slice(0, 80)}${cleanQ.length > 80 ? '…' : ''}"**.

${modeNote}

- **Superposition & Interference** — \`|ψ⟩ = α|0⟩ + β|1⟩\`, \`H·H = I\`
- **Entanglement & Bell States** — \`|Φ⁺⟩ = (|00⟩ + |11⟩)/√2\`, non-separability proof
- **Qubits & Bloch Sphere** — \`cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩\`, \`P(0) = cos²(θ/2)\`
- **Quantum Gates & Identities** — X, Y, Z, H, S, T, CX matrices and \`H·Z·H = X\`
- **Measurement & Born Rule** — \`P(k) = |⟨k|ψ⟩|²\`, shots & collapse
- **Algorithms & Applications** — Deutsch–Jozsa, Grover \`O(√N)\`, Shor / QFT, VQE & No-Cloning

*Tip:* Click **Save to My Notes** on any reply, open **Module PDFs** for downloadable notes, or try **Quantum Lab** hands-on!`;
}

export async function generateMentorReply({ question, mode = 'beginner' }) {
  const cleanQuestion = String(question || '').trim();
  if (!cleanQuestion) {
    const err = new Error('Please enter a question for the AI Mentor.');
    err.status = 400;
    throw err;
  }

  const safeMode = normalizeMentorMode(mode);
  const topic = findTopic(cleanQuestion);
  const answer = topic
    ? (topic[safeMode] || topic.beginner)
    : buildGeneralReply(cleanQuestion, safeMode);

  return {
    answer,
    mode: safeMode,
    model: 'q-infinity-local-tutor',
    source: 'local-quantum-mentor'
  };
}
