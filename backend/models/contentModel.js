export const EXPLORE_CONCEPTS = [
  {
    id: 'qubit',
    index: '01',
    pill: 'QUBIT',
    title: 'Qubit',
    symbol: '|ψ⟩',
    lessonSlug: 'qubits',
    summary: 'A quantum bit can live anywhere on the Bloch sphere between |0⟩ and |1⟩.',
    why: 'Instead of locking into a single binary switch, qubits store continuous complex amplitudes that unlock quantum interference.',
    analogy: 'Like a compass needle pointing anywhere on a 3D globe instead of being glued to only North or South.',
    sliderLabel: 'TILT BLOCH ANGLE θ'
  },
  {
    id: 'superposition',
    index: '02',
    pill: 'SUPERPOSITION',
    title: 'Superposition',
    symbol: '|+⟩',
    lessonSlug: 'superposition',
    summary: 'Superposition is a combination of quantum basis states, not a list of answers waiting to be read.',
    why: 'Wave-like amplitudes let quantum algorithms reinforce right answers and cancel wrong ones through interference.',
    analogy: 'Like two ocean ripples overlapping—peaks combine higher while opposite crests flatten out.',
    sliderLabel: 'EXPLORE THE STATE'
  },
  {
    id: 'entanglement',
    index: '03',
    pill: 'ENTANGLEMENT',
    title: 'Entanglement',
    symbol: '|Φ⁺⟩',
    lessonSlug: 'entanglement',
    summary: 'Two or more qubits share a single inseparable quantum state across space.',
    why: 'Entanglement enables quantum teleportation, error correction, and exponential multi-qubit correlations.',
    analogy: 'Like a pair of linked magic dice that always land on matching faces even when rolled miles apart.',
    sliderLabel: 'COUPLE CORRELATION'
  },
  {
    id: 'quantum-gates',
    index: '04',
    pill: 'QUANTUM GATES',
    title: 'Quantum gates',
    symbol: 'U',
    lessonSlug: 'quantum-gates',
    summary: 'Reversible unitary operations that rotate qubit states around the Bloch sphere.',
    why: 'Composing Hadamard, Pauli, and CX gates builds every quantum circuit and algorithm.',
    analogy: 'Like precision mirrors and prisms steering a beam of light through an optical bench.',
    sliderLabel: 'ROTATION PHASE'
  },
  {
    id: 'measurement',
    index: '05',
    pill: 'MEASUREMENT',
    title: 'Measurement',
    symbol: 'M',
    lessonSlug: 'measurement',
    summary: 'Observing a qubit asks a yes-or-no question and returns one classical outcome.',
    why: 'Repeated measurement shots convert quantum amplitudes into measurable statistics.',
    analogy: 'Like catching a spinning coin in mid-air—it must settle cleanly on Heads or Tails.',
    sliderLabel: 'BIAS PROBABILITY'
  },
  {
    id: 'interference',
    index: '06',
    pill: 'INTERFERENCE',
    title: 'Interference',
    symbol: 'H²',
    lessonSlug: 'quantum-algorithms',
    summary: 'Quantum paths carry positive and negative amplitudes that can add up or cancel out.',
    why: 'Interference is the core engine behind Grover search and Shor period finding.',
    analogy: 'Noise-canceling headphones use opposite sound waves to erase background hum while keeping music clear.',
    sliderLabel: 'PHASE DIFFERENCE'
  }
];

export const UNDERSTAND_CONCEPTS = [
  {
    id: 'superposition',
    title: 'Superposition',
    subtitle: 'Coherent linear combination of |0⟩ and |1⟩ with wave-like probability amplitudes.',
    labPreset: { qubits: 1, gates: [{ gate: 'H', target: 0 }] },
    lenses: {
      simple: {
        heading: 'THE SHORT VERSION',
        body: 'A classical bit can only be strictly 0 or 1 at any moment. A qubit in superposition holds a coherent mathematical blend of |0⟩ and |1⟩ at the same time—each weighted by a probability amplitude (a complex number that can be positive, negative, or rotated in phase). You only ever read one classical answer (0 or 1) when you measure it, but while the circuit is running, those amplitudes can combine or cancel out like waves.',
        takeaway: 'Superposition is NOT "the qubit secretly picked 0 or 1 and we just haven’t looked." It is a single wave-like state that only chooses an outcome at measurement.'
      },
      detailed: {
        heading: 'DETAILED EXPLANATION · FORMULAS · FEATURES · WORKED EXAMPLE',
        explanation: 'In quantum mechanics, the basis states |0⟩ and |1⟩ are orthogonal unit vectors spanning a 2-dimensional complex Hilbert space (ℂ²). Any pure single-qubit state |ψ⟩ is written as a linear combination of |0⟩ and |1⟩. Because measurement probabilities must add up to 100%, the state vector is always normalized to unit length.\n\nWhat gives superposition real computing power is relative phase—the angle between the complex numbers α and β. For example, |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2 look completely identical if you measure them immediately (both give 50% 0 and 50% 1). Yet if you pass both through another Hadamard (H) gate, |+⟩ turns deterministically into |0⟩ while |−⟩ turns deterministically into |1⟩ because their amplitudes interfere differently.',
        formulas: [
          {
            label: 'General Superposition State',
            expr: '|ψ⟩ = α|0⟩ + β|1⟩ = [α, β]ᵀ',
            meaning: 'α, β ∈ ℂ are probability amplitudes for |0⟩ and |1⟩.'
          },
          {
            label: 'Normalization Rule',
            expr: '|α|² + |β|² = 1',
            meaning: 'Probabilities of measuring 0 and 1 must always sum to 1 (100%).'
          },
          {
            label: 'Plus & Minus Basis States',
            expr: '|+⟩ = (|0⟩ + |1⟩)/√2   |−⟩ = (|0⟩ − |1⟩)/√2',
            meaning: 'Equal superposition states produced by H|0⟩ and H|1⟩.'
          },
          {
            label: 'Multi-Qubit Scaling',
            expr: 'n qubits → 2ⁿ basis states',
            meaning: '2 qubits hold 4 amplitudes (|00⟩..|11⟩); 3 qubits hold 8; 50 qubits hold ~10¹⁵.'
          }
        ],
        features: [
          'Linearity: Quantum gates act on every basis component in the superposition simultaneously.',
          'Complex Amplitude & Phase: Amplitudes carry magnitude (probability) AND phase (sign/angle for interference).',
          'Basis-Dependent: A state in superposition in the Z-basis ({|0⟩,|1⟩}) is actually a definite state in the X-basis ({|+⟩,|−⟩}).',
          'Exponential State Space: Adding 1 extra qubit doubles the number of basis amplitudes.',
          'Fragility (Decoherence): Any unwanted interaction with the environment disturbs the relative phase and destroys superposition.',
          'Single-Shot Collapse: Measuring directly yields just ONE bit string per shot—so you need repeated shots or interference to extract useful answers.'
        ],
        workedExample: {
          title: 'Worked Example: Verify normalization, probabilities & H|+⟩ interference',
          problem: 'A qubit is prepared in |ψ⟩ = (3/5)|0⟩ − (4/5)|1⟩. (a) Is it normalized? (b) Find P(0) and P(1). (c) Starting from |0⟩, show step-by-step what H followed by H produces.',
          steps: [
            'Check normalization: |α|² + |β|² = (3/5)² + (−4/5)² = 9/25 + 16/25 = 25/25 = 1. Valid qubit state!',
            'Measurement probabilities (Born rule): P(0) = |3/5|² = 0.36 (36%), P(1) = |−4/5|² = 0.64 (64%). Note that the minus sign does not change P(1).',
            'Start with |0⟩ and apply H: H|0⟩ = (1/√2)|0⟩ + (1/√2)|1⟩ = |+⟩.',
            'Apply a second H to |+⟩: H|+⟩ = (1/√2)(H|0⟩ + H|1⟩) = (1/2)[(|0⟩ + |1⟩) + (|0⟩ − |1⟩)].',
            'Combine terms: The |1⟩ terms cancel (+1/2 − 1/2 = 0) and the |0⟩ terms add (+1/2 + 1/2 = 1). Final result: 100% |0⟩!'
          ],
          result: 'P(0) = 36%, P(1) = 64%, and H(H|0⟩) = |0⟩ with 100% certainty.'
        }
      },
      analogy: {
        heading: 'EVERYDAY ANALOGY · MUSICAL CHORD & SPINNING COIN',
        title: 'A Plucked Guitar String (One Wave, Multiple Notes)',
        story: 'Think of playing a C-major chord on a guitar string or speaker. At any single instant while the string vibrates, the wave in the air is not secretly playing "just C" or "just E"—it is genuinely a physical blend of those pure frequencies traveling together. Even better: if you send in a second sound wave shifted out of phase (like noise-canceling headphones), parts of the wave completely cancel out while other parts double in volume.\n\nSuperposition works the exact same way inside a qubit. The |0⟩ and |1⟩ parts are like two waves riding together with their own heights (magnitudes) and crests/troughs (phases). When you apply another gate like Hadamard, the crests add up and the opposite troughs wipe each other out.',
        mapping: [
          { real: 'Pure musical note (C or G)', quantum: 'Basis states |0⟩ and |1⟩' },
          { real: 'Volume of each note in the chord', quantum: 'Amplitude magnitude |α|, |β|' },
          { real: 'Wave alignment (crest vs trough)', quantum: 'Relative phase between α and β' },
          { real: 'Noise cancellation / echo reinforcement', quantum: 'Quantum interference (H → H → |0⟩)' },
          { real: 'Pressing Pause & sampling one instant pitch', quantum: 'Measurement collapse to 0 or 1' }
        ],
        limit: 'Where the analogy breaks down: You can hear multiple notes of a real chord at once without destroying the string, whereas measuring a single qubit yields only ONE outcome (0 or 1) and collapses the superposition.'
      },
      stepByStep: {
        heading: 'STEP-BY-STEP WALKTHROUGH & LAB GUIDE',
        steps: [
          { title: 'Initialize the qubit', detail: 'Start cleanly in the ground state |0⟩ (North Pole of the Bloch sphere).', state: '|ψ₀⟩ = |0⟩  →  100% |0⟩' },
          { title: 'Create equal superposition', detail: 'Apply a Hadamard (H) gate to q[0]. This rotates the state 90° onto the equator along the +X axis.', state: '|ψ₁⟩ = (|0⟩ + |1⟩)/√2  →  50% |0⟩, 50% |1⟩' },
          { title: 'Test phase sensitivity', detail: 'Optional: Add a Z gate on q[0] to flip the phase of |1⟩ from + to −. Probabilities stay 50/50 until the next H gate!', state: '|ψ₂⟩ = (|0⟩ − |1⟩)/√2  →  still 50/50' },
          { title: 'Trigger interference', detail: 'Add a second Hadamard (H) gate on q[0]. Without Z, amplitudes return to |0⟩ (100%). With Z, they land on |1⟩ (100%)!', state: 'H·H|0⟩ = |0⟩   |   H·Z·H|0⟩ = |1⟩' },
          { title: 'Measure across 1024 shots', detail: 'Click Run Circuit in Quantum Lab to sample real counts and compare with the exact state vector.', state: 'Sampled histogram ≈ theoretical |α|², |β|²' }
        ]
      },
      examples: {
        heading: 'EXAM & PRACTICE QUESTIONS',
        items: [
          {
            marks: '2 MARKS',
            q: 'Define quantum superposition and state the normalization condition for a single qubit.',
            a: 'Superposition is the principle that a qubit can exist in a coherent linear combination of basis states: |ψ⟩ = α|0⟩ + β|1⟩, where α, β ∈ ℂ are probability amplitudes satisfying the normalization rule |α|² + |β|² = 1.'
          },
          {
            marks: '5 MARKS',
            q: 'If |ψ⟩ = (1/√3)|0⟩ + √(2/3)e^(iπ/4)|1⟩, verify normalization and find the probability of measuring |0⟩ and |1⟩.',
            a: 'Since |e^(iπ/4)| = 1, we compute |α|² = (1/√3)² = 1/3 ≈ 33.3% and |β|² = (√(2/3))² · 1 = 2/3 ≈ 66.7%. Sum: 1/3 + 2/3 = 1, so it is normalized. P(0) = 33.3% and P(1) = 66.7%.'
          },
          {
            marks: '5 MARKS',
            q: 'Prove mathematically that H·Z·H|0⟩ = |1⟩ (why phase matters!).',
            a: 'Step 1: H|0⟩ = (|0⟩ + |1⟩)/√2. Step 2: Z flips the sign of |1⟩, giving (|0⟩ − |1⟩)/√2 = |−⟩. Step 3: H|−⟩ = (1/√2)[(|0⟩+|1⟩)/√2 − (|0⟩−|1⟩)/√2] = (1/2)[2|1⟩] = |1⟩. Even though Z did not change probabilities directly, it inverted the interference outcome!'
          }
        ]
      }
    }
  },
  {
    id: 'entanglement',
    title: 'Entanglement',
    subtitle: 'Inseparable multi-qubit correlation where the whole state cannot be split into individual qubits.',
    labPreset: { qubits: 2, gates: [{ gate: 'H', target: 0 }, { gate: 'CX', control: 0, target: 1 }] },
    lenses: {
      simple: {
        heading: 'THE SHORT VERSION',
        body: 'Entanglement links two or more qubits so tightly that they share one single quantum state instead of separate individual states. Even if you separate the qubits physically, measuring qubit A instantly tells you what qubit B will measure—yet each qubit looked totally random on its own beforehand.',
        takeaway: 'In the Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2, q[0] and q[1] are never guaranteed to be 0 or 1 individually—they are guaranteed to MATCH.'
      },
      detailed: {
        heading: 'DETAILED EXPLANATION · FORMULAS · FEATURES · WORKED EXAMPLE',
        explanation: 'For two unentangled (separable) qubits, the joint state can always be factored as a tensor product |ψ_A⟩ ⊗ |ψ_B⟩. For example, |00⟩ = |0⟩ ⊗ |0⟩. An entangled state CANNOT be factored this way: no choice of complex numbers (a, b, c, d) can ever produce |Φ⁺⟩ = (|00⟩ + |11⟩)/√2.\n\nIf you measure just q[0] in |Φ⁺⟩, you get 0 with 50% probability and 1 with 50% probability—it looks completely random. The correlation only appears when you compare outcomes across both qubits: you see |00⟩ (~50%) and |11⟩ (~50%), and ZERO counts of |01⟩ or |10⟩. This is why entanglement cannot transmit faster-than-light messages by itself, yet it powers quantum teleportation, superdense coding, and quantum error correction.',
        formulas: [
          {
            label: 'Separability Test',
            expr: '|Ψ⟩ ≠ |φ⟩_A ⊗ |χ⟩_B',
            meaning: 'If a 2-qubit state cannot be factored into single-qubit states, it is entangled.'
          },
          {
            label: 'Four Bell States (Maximally Entangled)',
            expr: '|Φ±⟩ = (|00⟩ ± |11⟩)/√2   |Ψ±⟩ = (|01⟩ ± |10⟩)/√2',
            meaning: 'Orthonormal basis of maximally entangled 2-qubit states.'
          },
          {
            label: 'Circuit Formula',
            expr: '|Φ⁺⟩ = CX(0→1) · (H ⊗ I) |00⟩',
            meaning: 'Apply Hadamard on control q[0], then CNOT from q[0] to target q[1].'
          },
          {
            label: 'Factoring Check (Determinant Rule)',
            expr: 'ad − bc ≠ 0',
            meaning: 'For a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩, non-zero determinant proves entanglement.'
          }
        ],
        features: [
          'Non-Separable: Individual qubits lose their own pure state vectors (reduced density matrix is maximally mixed).',
          'Perfect Multi-Basis Correlation: |Φ⁺⟩ is correlated not only in Z-basis (00/11) but also in X-basis (++/−−).',
          'No Faster-Than-Light Signaling: Local measurements look 50/50 random until classical results are compared.',
          'Monogamy of Entanglement: If A and B are maximally entangled, neither can simultaneously be entangled with C.',
          'Fragile Resource: Noise breaks entanglement into classical correlation (decoherence).',
          'Core Application Enabler: Required for teleportation, QKD (E91), superdense coding, and fault-tolerant codes.'
        ],
        workedExample: {
          title: 'Worked Example: Build |Φ⁺⟩ step-by-step and test separability',
          problem: 'Apply H on q[0] then CX(0→1) on |00⟩. Show the state after each gate and prove the output is entangled using the determinant test.',
          steps: [
            'Initial state: |ψ₀⟩ = |00⟩ (amplitudes: a=1, b=0, c=0, d=0).',
            'Apply H on q[0]: |0⟩→(|0⟩+|1⟩)/√2 while q[1] stays |0⟩ → |ψ₁⟩ = (|00⟩ + |10⟩)/√2. Notice this is STILL separable: |+⟩ ⊗ |0⟩!',
            'Apply CX(control q[0], target q[1]): Flip q[1] only when q[0] = 1. |00⟩ stays |00⟩; |10⟩ becomes |11⟩.',
            'Final state: |ψ₂⟩ = (|00⟩ + |11⟩)/√2. So a = 1/√2, b = 0, c = 0, d = 1/√2.',
            'Determinant test: ad − bc = (1/√2)(1/√2) − 0·0 = 1/2 ≠ 0 → PROVEN ENTANGLED!'
          ],
          result: 'Output is |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 — 50% |00⟩, 50% |11⟩, 0% |01⟩, 0% |10⟩.'
        }
      },
      analogy: {
        heading: 'EVERYDAY ANALOGY · MATCHED QUANTUM DICE',
        title: 'Two Sealed Boxes Holding Linked Magic Dice',
        story: 'Imagine placing two special dice inside separate sealed boxes and sending one box to Bengaluru and the other to Tokyo. Before anyone opens a box, neither die has rolled a specific face yet. The moment the person in Bengaluru opens their box and sees a 6, the person in Tokyo is guaranteed to open theirs and see a 6—every single time, across thousands of trials.\n\nWait—is it just like putting a pair of gloves in two boxes (left in one, right in the other)? Not quite! With classical gloves, left and right were ALREADY decided when they were packed. With entanglement, the values truly aren’t predetermined in advance—which experiments (Bell inequality tests) proved in real life!',
        mapping: [
          { real: 'Two boxes locked together at creation', quantum: 'H + CX gate linking q[0] and q[1]' },
          { real: 'Opening Box A gives random 1..6 (here 0 or 1)', quantum: 'Measuring q[0] gives random 50% |0⟩ / 50% |1⟩' },
          { real: 'Box B always matches Box A', quantum: '|00⟩ and |11⟩ appear; |01⟩ and |10⟩ are 0%' },
          { real: 'Comparing results over a phone call', quantum: 'Classical communication confirming correlation' },
          { real: 'Calling faster than light?', quantum: 'Impossible—no-communication theorem' }
        ],
        limit: 'Where the analogy breaks down: Everyday gloves or pre-printed envelopes already hold fixed hidden values before you open them. Real entangled qubits violate Bell’s inequality, meaning their correlation is genuinely stronger than any classical hidden-variable setup.'
      },
      stepByStep: {
        heading: 'STEP-BY-STEP WALKTHROUGH & LAB GUIDE',
        steps: [
          { title: 'Prepare 2 qubits', detail: 'In Quantum Lab, increase QUBITS to 2 so you have wires q[0] and q[1], both starting at |0⟩.', state: '|ψ₀⟩ = |00⟩' },
          { title: 'Put q[0] in superposition', detail: 'Select the H gate, set Target Qubit to q[0], and click Add to q[0] +.', state: '|ψ₁⟩ = (|00⟩ + |10⟩)/√2' },
          { title: 'Link q[0] and q[1] with CX', detail: 'Select CX (CNOT), set Control = q[0], Target = q[1], and add it to the circuit.', state: '|ψ₂⟩ = (|00⟩ + |11⟩)/√2' },
          { title: 'Run 1024 shots', detail: 'Click Run Circuit. Verify that ONLY |00⟩ (~50%) and |11⟩ (~50%) appear—never |01⟩ or |10⟩.', state: 'P(|00⟩)=0.5, P(|11⟩)=0.5, P(|01⟩)=P(|10⟩)=0' },
          { title: 'Try creating |Ψ⁺⟩', detail: 'Add an X gate on q[1] before or after CX to see anti-correlated outcomes: only |01⟩ and |10⟩!', state: '|Ψ⁺⟩ = (|01⟩ + |10⟩)/√2' }
        ]
      },
      examples: {
        heading: 'EXAM & PRACTICE QUESTIONS',
        items: [
          {
            marks: '2 MARKS',
            q: 'Write all four Bell states and explain why they are called maximally entangled.',
            a: '|Φ⁺⟩=(|00⟩+|11⟩)/√2, |Φ⁻⟩=(|00⟩−|11⟩)/√2, |Ψ⁺⟩=(|01⟩+|10⟩)/√2, |Ψ⁻⟩=(|01⟩−|10⟩)/√2. None can be factored into single-qubit states, and measuring either qubit alone gives a completely random 50/50 outcome while completely determining the other.'
          },
          {
            marks: '5 MARKS',
            q: 'Test whether |ψ⟩ = (1/2)(|00⟩ + |01⟩ + |10⟩ + |11⟩) is entangled or separable.',
            a: 'Here a = b = c = d = 1/2. Check determinant: ad − bc = (1/2)(1/2) − (1/2)(1/2) = 0. Therefore it IS separable! Explicitly, it factors as [(|0⟩+|1⟩)/√2] ⊗ [(|0⟩+|1⟩)/√2] = |+⟩ ⊗ |+⟩.'
          },
          {
            marks: '5 MARKS',
            q: 'How do you convert |Φ⁺⟩ into |Ψ⁻⟩ using only single-qubit Pauli gates on q[0]?',
            a: 'Apply Z on q[0] to flip the phase: (|00⟩−|11⟩)/√2 = |Φ⁻⟩. Then apply X on q[0] to flip q[0]: (|10⟩−|01⟩)/√2 = −|Ψ⁻⟩ (same state up to unobservable global phase −1).'
          }
        ]
      }
    }
  },
  {
    id: 'qubit',
    title: 'Qubit',
    subtitle: 'The fundamental unit of quantum information, mapped geometrically on the 3D Bloch sphere.',
    labPreset: { qubits: 1, gates: [{ gate: 'H', target: 0 }, { gate: 'S', target: 0 }] },
    lenses: {
      simple: {
        heading: 'THE SHORT VERSION',
        body: 'A classical bit is a switch that sits strictly at 0 or 1. A qubit (quantum bit) is the quantum equivalent that can point to |0⟩ (North Pole), |1⟩ (South Pole), or ANY point across the surface of a 3D globe called the Bloch sphere. Latitude controls how likely you are to measure 0 or 1; longitude controls the quantum phase.',
        takeaway: 'Every pure single-qubit state lives on the surface of the unit Bloch sphere (radius = 1).'
      },
      detailed: {
        heading: 'DETAILED EXPLANATION · FORMULAS · FEATURES · WORKED EXAMPLE',
        explanation: 'Physically, a qubit is any controlled two-level quantum system—such as a superconducting transmon circuit, a trapped ion’s energy levels, a photon’s polarization, or an electron’s spin. Mathematically, we represent its basis states as column vectors |0⟩ = [1, 0]ᵀ and |1⟩ = [0, 1]ᵀ.\n\nAlthough α and β are two complex numbers (4 real numbers), normalization removes 1 degree of freedom and unobservable global phase removes another—leaving exactly 2 real angles (θ, φ). Those two angles place every pure qubit uniquely on the surface of a 3D unit sphere called the Bloch sphere. Notice a crucial quirk: orthogonal states (like |0⟩ and |1⟩, or |+⟩ and |−⟩) sit 180° apart (opposite poles), NOT 90° apart!',
        formulas: [
          {
            label: 'Computational Basis Vectors',
            expr: '|0⟩ = [1, 0]ᵀ    |1⟩ = [0, 1]ᵀ',
            meaning: 'Orthonormal basis: ⟨0|0⟩ = 1, ⟨1|1⟩ = 1, ⟨0|1⟩ = 0.'
          },
          {
            label: 'Bloch Sphere Parameterization',
            expr: '|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩',
            meaning: 'Polar angle θ ∈ [0, π] sets probability; azimuthal angle φ ∈ [0, 2π) sets relative phase.'
          },
          {
            label: '3D Bloch Coordinates (x, y, z)',
            expr: 'x = sinθ cosφ   y = sinθ sinφ   z = cosθ',
            meaning: 'Unit vector r⃗ = (x, y, z) on the surface of the sphere (x² + y² + z² = 1).'
          },
          {
            label: 'Born Probabilities from θ',
            expr: 'P(0) = cos²(θ/2)    P(1) = sin²(θ/2)',
            meaning: 'At θ = 0 (North Pole): 100% |0⟩. At θ = π/2 (Equator): 50/50. At θ = π (South Pole): 100% |1⟩.'
          }
        ],
        features: [
          'Continuous State Space: Infinite valid positions on the Bloch sphere before measurement.',
          'Global Phase Independence: Multiplying |ψ⟩ by e^(iγ) does not change measurement statistics or Bloch position.',
          'Relative Phase Matters: Changing φ rotates around the Z-axis (equator) and controls interference.',
          'Antipodal Orthogonality: Orthogonal states sit opposite each other (180° apart) on the Bloch sphere.',
          'Physical Implementations: Superconducting qubits, trapped ions, neutral atoms, photonic qubits, and spin qubits.',
          'Single Classical Readout: Despite holding continuous angles (θ, φ), one measurement returns just 1 bit (0 or 1).'
        ],
        workedExample: {
          title: 'Worked Example: Locate |+i⟩ = (|0⟩ + i|1⟩)/√2 on the Bloch sphere',
          problem: 'Find the Bloch angles (θ, φ), 3D coordinates (x, y, z), and measurement probabilities P(0), P(1) for |+i⟩ = (|0⟩ + i|1⟩)/√2.',
          steps: [
            'Compare with |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩.',
            'Since cos(θ/2) = 1/√2, we get θ/2 = π/4 → θ = π/2 (90°, on the equator).',
            'Since e^(iφ) = i = e^(iπ/2), we get φ = π/2 (90° along the equator).',
            'Bloch coordinates: x = sin(90°)cos(90°) = 0, y = sin(90°)sin(90°) = 1, z = cos(90°) = 0 → (0, 1, 0) (+Y axis).',
            'Measurement in Z-basis: P(0) = cos²(45°) = 0.5 (50%), P(1) = sin²(45°) = 0.5 (50%).'
          ],
          result: 'Angles: θ = 90°, φ = 90° | Coordinates: (0, 1, 0) on the +Y axis | P(0)=P(1)=50%.'
        }
      },
      analogy: {
        heading: 'EVERYDAY ANALOGY · GLOBE VS LIGHT SWITCH',
        title: 'A 3D World Globe vs a Wall Light Switch',
        story: 'A classical bit is like a standard wall light switch: it can click UP (0) or DOWN (1), with nothing useful in between. A qubit is like a spinning world globe mounted on a desk. The North Pole is |0⟩, the South Pole is |1⟩, and every single city along the equator is an equal 50/50 blend of 0 and 1—just facing a different compass direction (East = |+⟩, West = |−⟩, Front = |+i⟩, Back = |−i⟩).\n\nLatitude (θ) tells you how close the arrow points to North or South, which determines the odds of measuring 0 vs 1. Longitude (φ) spins you around the equator—it doesn’t change your distance from the poles, so Z-axis probability stays identical, yet it completely changes which direction you point when another rotation happens!',
        mapping: [
          { real: 'Wall switch (UP or DOWN only)', quantum: 'Classical bit (0 or 1)' },
          { real: 'North Pole / South Pole', quantum: 'Basis states |0⟩ and |1⟩' },
          { real: 'Latitude from North Pole (θ)', quantum: 'Measurement probability bias (cos² θ/2)' },
          { real: 'Longitude around equator (φ)', quantum: 'Relative quantum phase' },
          { real: 'Spinning the globe by a set angle', quantum: 'Applying a single-qubit gate (H, X, Y, Z, S, T)' }
        ],
        limit: 'Where the analogy breaks down: You can read both latitude and longitude of a real globe accurately in one glance. On a single qubit, measuring collapses the arrow straight to either North (|0⟩) or South (|1⟩)—you need many identical copies (shots) to estimate θ and multiple bases to recover φ.'
      },
      stepByStep: {
        heading: 'STEP-BY-STEP WALKTHROUGH & LAB GUIDE',
        steps: [
          { title: 'Start at the North Pole', detail: 'Every qubit in Quantum Lab initializes cleanly at |0⟩ (x=0, y=0, z=+1).', state: '|0⟩  (θ=0°, φ=0°)' },
          { title: 'Flip to the South Pole', detail: 'Apply an X gate to rotate 180° around the X-axis → straight down to |1⟩.', state: '|1⟩  (θ=180°)' },
          { title: 'Move to the Equator (+X)', detail: 'Clear the circuit and apply H to move from |0⟩ onto the equator at |+⟩.', state: '|+⟩  (θ=90°, φ=0°)' },
          { title: 'Rotate along the Equator (+Y)', detail: 'Add an S gate after H. It keeps P(0)=P(1)=50% while turning phase φ from 0° to 90°!', state: '|+i⟩  (θ=90°, φ=90°)' },
          { title: 'Inspect the State Vector', detail: 'Expand "View state vector before measurement" in Quantum Lab to see the complex amplitude i appear!', state: '0.707|0⟩ + 0.707i|1⟩' }
        ]
      },
      examples: {
        heading: 'EXAM & PRACTICE QUESTIONS',
        items: [
          {
            marks: '2 MARKS',
            q: 'Differentiate between a classical bit and a qubit (give 3 crisp points).',
            a: '1) Values: Bit is strictly 0 or 1; qubit is any unit superposition α|0⟩+β|1⟩. 2) Representation: Bit is a scalar; qubit is a vector on the Bloch sphere. 3) Reversibility & Phase: Classical logic is often irreversible (AND/OR); qubit operations are reversible unitary gates carrying phase.'
          },
          {
            marks: '5 MARKS',
            q: 'What are the Bloch coordinates (x, y, z) for |−⟩ = (|0⟩ − |1⟩)/√2 and |1⟩?',
            a: 'For |−⟩: θ = π/2, φ = π → (sin(π/2)cos π, sin(π/2)sin π, cos(π/2)) = (−1, 0, 0). For |1⟩: θ = π → (0, 0, −1) (South Pole).'
          },
          {
            marks: '5 MARKS',
            q: 'Why can two orthogonal states |0⟩ and |1⟩ appear 180° apart on the Bloch sphere?',
            a: 'The Bloch parameterization uses half-angles (θ/2). Thus when Hilbert-space states differ by 90° (orthogonal: ⟨0|1⟩ = 0), their Bloch polar angle differs by 2 × 90° = 180°, placing them on antipodal poles.'
          }
        ]
      }
    }
  },
  {
    id: 'measurement',
    title: 'Measurement',
    subtitle: 'Converting fragile quantum amplitudes into classical outcomes via the Born rule.',
    labPreset: { qubits: 1, gates: [{ gate: 'H', target: 0 }, { gate: 'T', target: 0 }, { gate: 'H', target: 0 }] },
    lenses: {
      simple: {
        heading: 'THE SHORT VERSION',
        body: 'Measurement is how we ask a qubit for a final classical answer (0 or 1). The moment we measure a qubit in superposition, the superposition collapses into one definite outcome. Because each single shot is probabilistic, quantum programs run hundreds or thousands of shots (e.g., 1024) to build a trustworthy probability histogram.',
        takeaway: 'Probability equals amplitude SQUARED (Born rule)—not the amplitude itself!'
      },
      detailed: {
        heading: 'DETAILED EXPLANATION · FORMULAS · FEATURES · WORKED EXAMPLE',
        explanation: 'Prior to measurement, quantum evolution is continuous, reversible, and unitary. Measurement is the one step that is irreversible and probabilistic. In the computational (Z) basis {|0⟩, |1⟩}, projective measurement projects |ψ⟩ onto either |0⟩ or |1⟩ using projection operators M₀ = |0⟩⟨0| and M₁ = |1⟩⟨1|.\n\nIf a circuit has N_shots repetitions, the observed frequency f(k) = count(k) / N_shots converges to the true Born probability P(k) = |α_k|². Because sampling error shrinks as 1/√N_shots, quadrupling your shots cuts random statistical noise in half (e.g., 256 shots → ~3% error; 1024 shots → ~1.5% error; 4096 shots → ~0.75% error).',
        formulas: [
          {
            label: 'Born Rule',
            expr: 'P(k) = |⟨k|ψ⟩|² = |c_k|²',
            meaning: 'Probability of outcome k equals the squared magnitude of its complex amplitude.'
          },
          {
            label: 'State Collapse Postulate',
            expr: '|ψ⟩  —measure k→  M_k|ψ⟩ / √P(k) = |k⟩',
            meaning: 'Immediately after reading outcome k, the qubit remains strictly in state |k⟩.'
          },
          {
            label: 'Completeness Relation',
            expr: '∑ M_k† M_k = I   (|0⟩⟨0| + |1⟩⟨1| = I)',
            meaning: 'Guarantees total probability over all possible outcomes equals 100%.'
          },
          {
            label: 'Statistical Shot Error',
            expr: 'σ ≈ √(P(1−P) / N_shots)  ≤  1/(2√N_shots)',
            meaning: 'Standard error shrinks with the square root of the number of shots.'
          }
        ],
        features: [
          'Irreversible Process: Unlike gates (U), measurement destroys relative phase and cannot be undone.',
          'Probabilistic Sampling: Identical circuits give slightly different raw shot counts each run.',
          'Repeatability: Measuring the exact same qubit a second time in the same basis gives the same outcome 100% of the time.',
          'Basis Choice Matters: Measuring |+⟩ in Z-basis gives 50/50, while measuring |+⟩ in X-basis (apply H then measure) gives 100% 0.',
          'Phase Invisibility: Direct Z-measurement cannot see global OR relative phase (only |c_k|² matters).',
          'Shot Trade-off: More shots improve precision proportionally to √N_shots.'
        ],
        workedExample: {
          title: 'Worked Example: Complex amplitudes, Born rule & 1024-shot expectation',
          problem: 'A qubit has state |ψ⟩ = (1/2)|0⟩ + (√3/2)e^(−iπ/3)|1⟩. (a) Find P(0) and P(1). (b) Estimate expected counts in 1024 shots. (c) What happens if you measure |0⟩ and then immediately measure again?',
          steps: [
            'Compute P(0) = |1/2|² = 1/4 = 0.25 (25%).',
            'Compute P(1) = |(√3/2)e^(−iπ/3)|² = (√3/2)² · 1 = 3/4 = 0.75 (75%).',
            'Expected counts in 1024 shots: |0⟩ ≈ 0.25 × 1024 = 256 shots; |1⟩ ≈ 0.75 × 1024 = 768 shots.',
            'Standard error: σ = √(0.25 × 0.75 / 1024) ≈ 0.0135 (±14 shots).',
            'Immediate repeat measurement: Because the first readout collapsed |ψ⟩ → |0⟩, measuring again returns 0 with 100% probability.'
          ],
          result: 'P(0)=25% (~256 shots), P(1)=75% (~768 shots), repeat readout = 100% |0⟩.'
        }
      },
      analogy: {
        heading: 'EVERYDAY ANALOGY · FLASH PHOTOGRAPH & BIASED COIN',
        title: 'Catching a Spinning Coin in Mid-Air',
        story: 'Imagine tossing a slightly bent coin that spins rapidly in the air. While spinning, you can’t read "Heads" or "Tails"—it’s in dynamic motion. The instant you slap your hand down to catch it (measurement), the spin stops and you get one crisp answer: Heads OR Tails. Catching it once doesn’t tell you whether the coin was fair (50/50) or biased (75/25)! You have to toss and catch it 1,000 times and tally the results (shots) to discover the true bias.',
        mapping: [
          { real: 'Spinning coin blur', quantum: 'Unmeasured superposition state |ψ⟩' },
          { real: 'Slapping your hand down to catch it', quantum: 'Measurement operator (M)' },
          { real: 'Coin stops flat on Heads', quantum: 'Wavefunction collapse to |0⟩' },
          { real: 'Repeating 1,000 tosses to measure bias', quantum: 'Running 1024 shots for histogram' },
          { real: 'Checking an already-caught coin again', quantum: 'Repeat measurement gives same result 100%' }
        ],
        limit: 'Where the analogy breaks down: A coin’s face was determined by classical spin physics and air drag even while spinning. A quantum qubit truly obeys the Born rule with complex amplitudes that interfere before measurement.'
      },
      stepByStep: {
        heading: 'STEP-BY-STEP WALKTHROUGH & LAB GUIDE',
        steps: [
          { title: 'Build a biased superposition', detail: 'In Quantum Lab, add H → T → H on q[0]. The T gate shifts phase by 45°, producing unequal probabilities (~85% |0⟩, ~15% |1⟩).', state: 'P(|0⟩) ≈ 85.4%, P(|1⟩) ≈ 14.6%' },
          { title: 'Run with 256 shots', detail: 'Set Shots to 256 and click Run Circuit twice. Notice the percentages wiggle slightly each run.', state: 'Higher sampling variance (±3%)' },
          { title: 'Increase to 4096 shots', detail: 'Change Shots to 4096 and run again. Watch the measured bars hug the theoretical value closely!', state: 'Lower variance (±0.75%)' },
          { title: 'Compare with State Vector', detail: 'Open "View state vector before measurement" to verify |α|² and |β|² match your sampled bars.', state: 'Measured ≈ |amplitude|²' }
        ]
      },
      examples: {
        heading: 'EXAM & PRACTICE QUESTIONS',
        items: [
          {
            marks: '2 MARKS',
            q: 'State the Born rule and give one consequence of measurement collapse.',
            a: 'The Born rule states that measuring |ψ⟩ = ∑ c_k|k⟩ yields outcome k with probability P(k) = |c_k|². A key consequence is irreversibility: after collapse to |k⟩, the original superposition amplitudes and relative phases are lost.'
          },
          {
            marks: '5 MARKS',
            q: 'If a circuit is run with 100 shots vs 10,000 shots, how does the sampling error change?',
            a: 'Statistical shot error scales as 1/√N. Increasing shots by 100× (from 100 to 10,000) reduces the error by √100 = 10× (from roughly ±5% to ±0.5%).'
          },
          {
            marks: '5 MARKS',
            q: 'How do you measure a qubit in the X-basis ({|+⟩, |−⟩}) when hardware only supports Z-basis measurement?',
            a: 'Apply a Hadamard (H) gate right before the Z-basis measurement! Because H|+⟩ = |0⟩ and H|−⟩ = |1⟩, measuring 0 after H means the qubit was in |+⟩, and measuring 1 means it was in |−⟩.'
          }
        ]
      }
    }
  },
  {
    id: 'quantum-gates',
    title: 'Quantum gates',
    subtitle: 'Reversible unitary matrices that rotate qubits smoothly around the Bloch sphere.',
    labPreset: { qubits: 1, gates: [{ gate: 'X', target: 0 }, { gate: 'H', target: 0 }, { gate: 'Z', target: 0 }] },
    lenses: {
      simple: {
        heading: 'THE SHORT VERSION',
        body: 'Quantum gates are the building blocks of quantum programs, just like AND, OR, and NOT gates in classical computers. The big difference? Every quantum gate must be reversible—you can always undo it completely without losing any information. Single-qubit gates (H, X, Y, Z, S, T) rotate one qubit around the Bloch sphere, while CX links two qubits together.',
        takeaway: 'Every quantum gate is a unitary matrix (U†U = I): it preserves vector length (100% total probability) and can always be inverted!'
      },
      detailed: {
        heading: 'DETAILED EXPLANATION · FORMULAS · FEATURES · WORKED EXAMPLE',
        explanation: 'Classically, an AND gate takes 2 input bits and outputs 1 bit—you cannot reverse it (output 0 could have come from 00, 01, or 10). Quantum mechanics forbids erasing information inside a closed circuit, so every gate U must be unitary: multiplying by its conjugate transpose U† gives the identity matrix I. Geometrically, unitary gates behave like pure rotations and reflections on the Bloch sphere.\n\nJust as NAND alone is universal for classical circuits, the Clifford+T gate set {H, S, T, CX} is universal for quantum computing: ANY multi-qubit unitary operation can be approximated to arbitrary accuracy using only combinations of H, S, T, and CX!',
        formulas: [
          {
            label: 'Unitarity Condition',
            expr: 'U†U = U U† = I    (where U† = (U*)ᵀ)',
            meaning: 'Preserves total probability (‖U|ψ⟩‖ = ‖|ψ⟩‖ = 1) and guarantees reversibility.'
          },
          {
            label: 'Pauli Gates (180° Rotations)',
            expr: 'X = [[0,1],[1,0]]   Y = [[0,−i],[i,0]]   Z = [[1,0],[0,−1]]',
            meaning: 'X: bit flip |0⟩↔|1⟩. Z: phase flip |1⟩→−|1⟩. Y: combined bit + phase flip.'
          },
          {
            label: 'Hadamard & Phase Gates',
            expr: 'H = (1/√2)[[1,1],[1,−1]]   S = [[1,0],[0,i]]   T = [[1,0],[0,e^(iπ/4)]]',
            meaning: 'H creates superposition; S adds π/2 phase; T adds π/4 phase (note S²=Z, T²=S).'
          },
          {
            label: 'Two-Qubit CNOT (CX) Gate',
            expr: 'CX|c, t⟩ = |c, c ⊕ t⟩',
            meaning: 'Flips target t if control c is |1⟩. Creates entanglement when combined with H.'
          }
        ],
        features: [
          'Reversible by Law: Every gate U has an exact inverse U⁻¹ = U† (X, Y, Z, H, CX are self-inverse: U² = I).',
          'Linearity: U(α|0⟩ + β|1⟩) = αU|0⟩ + βU|1⟩ — acts across all terms simultaneously.',
          'Norm Preservation: Total probability |α|² + |β|² stays strictly equal to 1 after every gate.',
          'No Fan-out / No-Cloning: You cannot copy an arbitrary unknown qubit onto two wires.',
          'Gate Identities: H·X·H = Z, H·Z·H = X, S·S = Z, T·T = S — used heavily to optimize circuits.',
          'Universal Set: {H, S, T, CX} can synthesize any quantum algorithm!'
        ],
        workedExample: {
          title: 'Worked Example: Multiply matrix X on |0⟩ and verify H·X·H = Z',
          problem: 'Compute (a) X|0⟩ using matrix multiplication, and (b) prove H·X·H|1⟩ = Z|1⟩ = −|1⟩.',
          steps: [
            'Matrix-vector product: X|0⟩ = [[0,1],[1,0]] · [1, 0]ᵀ = [0·1 + 1·0, 1·1 + 0·0]ᵀ = [0, 1]ᵀ = |1⟩.',
            'Start with |1⟩ and apply first H: H|1⟩ = (|0⟩ − |1⟩)/√2 = |−⟩.',
            'Apply X to |−⟩: X flips |0⟩↔|1⟩, giving (|1⟩ − |0⟩)/√2 = −(|0⟩ − |1⟩)/√2 = −|−⟩.',
            'Apply second H to −|−⟩: −H|−⟩ = −|1⟩.',
            'Compare with Z|1⟩ = [[1,0],[0,−1]] · [0,1]ᵀ = [0, −1]ᵀ = −|1⟩. Exact match!'
          ],
          result: 'X|0⟩ = |1⟩ and H·X·H = Z (Hadamard converts bit-flip X into phase-flip Z!).'
        }
      },
      analogy: {
        heading: 'EVERYDAY ANALOGY · RUBIK’S CUBE & OPTICAL MIRRORS',
        title: 'Precision Mirrors & Reversible Rubik’s Cube Turns',
        story: 'Imagine rotating a Rubik’s cube: every single twist (90° left, 180° top) is completely reversible—if you repeat the opposite twist, the cube returns cleanly to where it started without losing a single sticker. Quantum gates are exact 3D rotations of a qubit arrow around the X, Y, or Z axis of the Bloch sphere.\n\nOr picture an optical lab table: H is a half-silvered mirror that splits a laser beam into two paths (superposition), Z flips the phase of one path, and a second half-silvered mirror H recombines both beams so they interfere cleanly!',
        mapping: [
          { real: 'Turning a Rubik’s cube 180° around X-axis', quantum: 'Pauli-X (quantum NOT) gate' },
          { real: 'Half-silvered beam splitter mirror', quantum: 'Hadamard (H) gate' },
          { real: 'Quarter-turn twist around vertical pole', quantum: 'Phase (S) gate (90° Z-rotation)' },
          { real: 'One-eighth twist around vertical pole', quantum: 'T gate (45° Z-rotation)' },
          { real: 'A switch triggered only if rail A is ON', quantum: 'Controlled-X (CNOT / CX) gate' }
        ],
        limit: 'Where the analogy breaks down: You can photograph a laser beam path or inspect a Rubik’s cube face at every step without altering it. In a quantum circuit, reading a qubit mid-way collapses it—you must let unitary gates run uninterrupted until measurement!'
      },
      stepByStep: {
        heading: 'STEP-BY-STEP WALKTHROUGH & LAB GUIDE',
        steps: [
          { title: 'Test bit-flip X', detail: 'Clear the circuit, select X, add to q[0], and run. Output jumps from 100% |0⟩ to 100% |1⟩.', state: 'X|0⟩ = |1⟩' },
          { title: 'Undo X with another X', detail: 'Add a second X on q[0]. Because X is self-inverse (X² = I), output returns to 100% |0⟩!', state: 'X·X|0⟩ = |0⟩' },
          { title: 'Verify phase-flip sandwich H·Z·H = X', detail: 'Clear and add H → Z → H on q[0]. It behaves identically to a single X gate (100% |1⟩)!', state: 'H·Z·H|0⟩ = |1⟩' },
          { title: 'Check S² = Z identity', detail: 'Build H → S → S → H on q[0]. Two S gates equal one Z gate, so output flips to 100% |1⟩!', state: 'H·S²·H|0⟩ = H·Z·H|0⟩ = |1⟩' }
        ]
      },
      examples: {
        heading: 'EXAM & PRACTICE QUESTIONS',
        items: [
          {
            marks: '2 MARKS',
            q: 'Which gates are self-inverse (U² = I) and why is S NOT self-inverse?',
            a: 'H, X, Y, Z, and CX are self-inverse (applying them twice returns the identity I). S is a 90° Z-rotation, so S² = Z (180° flip), not I; it takes S⁴ = I to return to the start.'
          },
          {
            marks: '5 MARKS',
            q: 'Prove that the Hadamard gate H = (1/√2)[[1,1],[1,−1]] is unitary.',
            a: 'Since H is real and symmetric, H† = H. Multiply H†H = (1/2)[[1,1],[1,−1]][[1,1],[1,−1]] = (1/2)[[1+1, 1−1],[1−1, 1+1]] = (1/2)[[2,0],[0,2]] = [[1,0],[0,1]] = I. Hence H is unitary.'
          },
          {
            marks: '5 MARKS',
            q: 'Explain the difference between X, Y, and Z Pauli gates on |0⟩ and |1⟩.',
            a: 'X|0⟩=|1⟩, X|1⟩=|0⟩ (bit flip). Z|0⟩=|0⟩, Z|1⟩=−|1⟩ (phase flip). Y|0⟩=i|1⟩, Y|1⟩=−i|0⟩ (bit + phase flip, since Y = iXZ).'
          }
        ]
      }
    }
  },
  {
    id: 'quantum-circuits',
    title: 'Quantum circuits',
    subtitle: 'Reading, composing, and executing multi-qubit timelines left to right.',
    labPreset: { qubits: 3, gates: [{ gate: 'H', target: 0 }, { gate: 'CX', control: 0, target: 1 }, { gate: 'CX', control: 1, target: 2 }] },
    lenses: {
      simple: {
        heading: 'THE SHORT VERSION',
        body: 'A quantum circuit is the visual score for a quantum program. Each horizontal line (wire) represents one qubit moving forward in time from left to right. You place gate boxes along the wires to transform the qubits, link wires vertically with CX gates to create entanglement, and finish with measurement meters (M) to read out classical bits.',
        takeaway: 'Read circuit diagrams left → right in time, but multiply matrices right → left (last gate on the left of the equation)!'
      },
      detailed: {
        heading: 'DETAILED EXPLANATION · FORMULAS · FEATURES · WORKED EXAMPLE',
        explanation: 'A quantum circuit decomposes a complex n-qubit algorithm U (a 2ⁿ × 2ⁿ unitary matrix) into layers (slices) of simple 1-qubit and 2-qubit hardware gates. Two key metrics determine how well a circuit runs on real noisy quantum hardware: Circuit Width (number of qubits) and Circuit Depth (number of sequential time steps/layers before measurement).\n\nWhen two gates sit in the same vertical column on different wires (e.g., H on q[0] and X on q[1]), they execute in parallel and combine via the Tensor Product (H ⊗ X). When gates sit sequentially on the same wire (e.g., H followed by Z), they combine via Matrix Multiplication (Z·H, written right-to-left).',
        formulas: [
          {
            label: 'Parallel Gates (Vertical Slice)',
            expr: 'U_layer = U₀ ⊗ U₁ ⊗ … ⊗ U_{n−1}',
            meaning: 'Tensor product joins gates running simultaneously on separate qubit wires.'
          },
          {
            label: 'Sequential Gates (Left → Right)',
            expr: '|ψ_out⟩ = U_k · … · U₂ · U₁ |ψ_in⟩',
            meaning: 'First gate U₁ touches |ψ_in⟩ first, so it sits rightmost in matrix notation.'
          },
          {
            label: 'State Vector Size',
            expr: 'dim(ℂ²⊗ⁿ) = 2ⁿ complex amplitudes',
            meaning: '4 qubits = 16 amplitudes; 10 qubits = 1,024; 30 qubits ≈ 1 billion (memory wall!).'
          },
          {
            label: '3-Qubit GHZ State Circuit',
            expr: '|GHZ⟩ = CX(1→2) · CX(0→1) · (H ⊗ I ⊗ I)|000⟩ = (|000⟩ + |111⟩)/√2',
            meaning: 'Scales the 2-qubit Bell pair to a 3-qubit globally entangled state.'
          }
        ],
        features: [
          'Circuit Width: Total number of qubit wires (n). Controls classical memory cost (2ⁿ).',
          'Circuit Depth: Longest sequential chain of gates. Smaller depth = less decoherence error on real hardware.',
          'Gate Count (T-count / CNOT-count): Key cost metrics because 2-qubit CX gates have higher noise than 1-qubit gates.',
          'No Loops / No Fan-Out: Pure quantum circuits flow strictly forward (acyclic) from initialization to measurement.',
          'Deferred Measurement: Mid-circuit measurements can often be moved to the end using controlled gates.',
          'Transpilation: Compilers rewrite ideal circuits into native hardware gates and swap adjacent qubits to fit chip connectivity.'
        ],
        workedExample: {
          title: 'Worked Example: Trace the 3-Qubit GHZ Circuit Gate by Gate',
          problem: 'Find the state vector after each layer of H(q[0]) → CX(0→1) → CX(1→2) starting from |000⟩, plus circuit width and depth.',
          steps: [
            'Initial state: |ψ₀⟩ = |000⟩ (100% probability on |000⟩).',
            'Layer 1 — H on q[0]: |ψ₁⟩ = (|000⟩ + |100⟩)/√2.',
            'Layer 2 — CX(control q[0], target q[1]): Only |100⟩ has q[0]=1, so q[1] flips → |ψ₂⟩ = (|000⟩ + |110⟩)/√2.',
            'Layer 3 — CX(control q[1], target q[2]): Only |110⟩ has q[1]=1, so q[2] flips → |ψ₃⟩ = (|000⟩ + |111⟩)/√2.',
            'Circuit metrics: Width = 3 qubits, Gate Count = 3 gates (1 H + 2 CX), Depth = 3 layers.'
          ],
          result: 'Output is |GHZ⟩ = (|000⟩ + |111⟩)/√2 → ~50% |000⟩, ~50% |111⟩, 0% on the other 6 states!'
        }
      },
      analogy: {
        heading: 'EVERYDAY ANALOGY · ORCHESTRA SHEET MUSIC',
        title: 'Sheet Music for a Quantum Orchestra',
        story: 'Picture a musical score for a 3-piece band. Each horizontal staff is one instrument (qubit wire q[0], q[1], q[2]). Time flows from left to right. Notes stacked vertically on the same beat play together in parallel (tensor product). Notes written one after another play in sequence (matrix multiplication). Ties or cues from the conductor connecting two instruments are controlled gates (CX)—telling violin B to flip its note ONLY if trumpet A plays a high note!\n\nAt the very right end sits the microphone (measurement M), recording the final performance into classical digital bits.',
        mapping: [
          { real: 'One instrument’s horizontal staff', quantum: 'One qubit wire q[i]' },
          { real: 'Reading notes left to right', quantum: 'Time order of gate execution' },
          { real: 'Notes played on the exact same beat', quantum: 'Parallel layer / Tensor product (⊗)' },
          { real: 'Conductor cue linking two players', quantum: 'Two-qubit CX (CNOT) gate' },
          { real: 'Song length in beats (shorter = fewer mistakes)', quantum: 'Circuit depth (less noise/decoherence)' }
        ],
        limit: 'Where the analogy breaks down: Musicians can listen to each other play live without stopping the music. In a quantum circuit, reading intermediate states mid-song collapses qubits—everything plays out cohesively until the final measurement bar!'
      },
      stepByStep: {
        heading: 'STEP-BY-STEP WALKTHROUGH & LAB GUIDE',
        steps: [
          { title: 'Set Width = 3 qubits', detail: 'Select 3 qubits in Quantum Lab to open wires q[0], q[1], and q[2].', state: '|000⟩  (8 possible basis states)' },
          { title: 'Add H on q[0]', detail: 'Select H, target q[0], and click Add to q[0] +.', state: '(|000⟩ + |100⟩)/√2' },
          { title: 'Chain CX(0→1)', detail: 'Select CX, Control = q[0], Target = q[1], and click Add.', state: '(|000⟩ + |110⟩)/√2' },
          { title: 'Chain CX(1→2)', detail: 'Keep CX selected, set Control = q[1], Target = q[2], and click Add.', state: '(|000⟩ + |111⟩)/√2' },
          { title: 'Run & verify', detail: 'Click Run Circuit! Out of 8 possible outcomes, only |000⟩ (~50%) and |111⟩ (~50%) appear!', state: 'Width=3, Depth=3, 3-way entanglement!' }
        ]
      },
      examples: {
        heading: 'EXAM & PRACTICE QUESTIONS',
        items: [
          {
            marks: '2 MARKS',
            q: 'Define circuit width and circuit depth in quantum computing.',
            a: 'Circuit width is the total number of qubits (wires) in the circuit. Circuit depth is the number of sequential gate layers (time steps) along the longest path from input to measurement.'
          },
          {
            marks: '5 MARKS',
            q: 'If a circuit has H on q[0], followed by Z on q[0], and X on q[1] simultaneously with H, write the total unitary expression.',
            a: 'Layer 1 (parallel): H ⊗ X. Layer 2: Z ⊗ I. Multiply right-to-left: U = (Z ⊗ I)(H ⊗ X) = (Z·H) ⊗ X.'
          },
          {
            marks: '5 MARKS',
            q: 'Why can’t a classical laptop simulate a 60-qubit deep quantum circuit easily?',
            a: 'An n-qubit state vector requires 2ⁿ complex amplitudes (16 bytes each). For n = 60, 2⁶⁰ ≈ 1.15 × 10¹⁸ amplitudes ≈ 18 exabytes of RAM—vastly exceeding the memory of modern supercomputers.'
          }
        ]
      }
    }
  }
];
