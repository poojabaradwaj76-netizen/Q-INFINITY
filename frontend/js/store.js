window.QStore = (() => {
  const DEFAULT_LESSONS = [
    {
      id: 1,
      slug: 'introduction',
      order: 1,
      category: 'Foundations',
      durationMin: 6,
      title: 'Introduction to Quantum Computing',
      shortTitle: 'Quantum Computing',
      summary: 'A new way to process information, built on the rules of quantum physics.',
      youtubeId: 'JhHMJCUmq28',
      youtubeTitle: 'Quantum Computers Explained – Limits of Human Technology',
      youtubeChannel: 'Kurzgesagt – In a Nutshell',
      audioSegments: [
        {
          title: '1. The Big Idea',
          text: 'Let us understand what a quantum computer really is in simple words. Every normal computer, like your phone or laptop, works using billions of tiny on-off switches. Off means zero, and on means one. A quantum computer uses a totally different kind of building block called a qubit, which follows the rules of tiny atoms.'
        },
        {
          title: '2. Everyday Picture',
          text: 'Think of a normal light switch on your wall. It can only be up or down, never both. Now imagine a ripple on a pond. Ripples can blend together, grow bigger, or cancel each other out. Qubits behave more like waves on water than simple wall switches.'
        },
        {
          title: '3. How It Works',
          text: 'Look at the flowchart below. First we set up the problem on our qubits. Next we spread them into overlapping waves, guide those waves so wrong answers cancel out and right answers grow stronger, and finally measure to get our answer as zeros and ones.'
        },
        {
          title: '4. Where It Helps',
          text: 'A quantum computer will not make your web browser or video games faster. Instead, it shines at huge nature and math puzzles, like designing new medicines, discovering better battery materials, and protecting online security.'
        }
      ],
      audioScript:
        'Let us understand what a quantum computer really is in simple words. Every normal computer works using tiny on-off switches, zero or one. A quantum computer uses qubits, which behave more like waves on water than wall switches, letting wrong answers cancel out while right answers grow stronger.',
      takeaway:
        'Quantum computers harness superposition, interference, and entanglement to solve structured problems differently from classical processors.',
      sections: [
        {
          heading: 'Why a new model of computing?',
          text: 'Classical computers store and process information using deterministic bits (0 or 1). Quantum computers use quantum bits—qubits—whose physical states evolve according to quantum mechanics.'
        },
        {
          heading: 'Where quantum excels (and where it does not)',
          text: 'Quantum computing is not a universal replacement for laptops or phones. It targets specialized tasks like molecular chemistry simulation, materials discovery, cryptography, and structured search.'
        },
        {
          heading: 'From physics to information',
          text: 'Instead of evaluating every branch separately like brute force, quantum circuits choreograph probability amplitudes so wrong paths cancel out while correct answers reinforce.'
        }
      ],
      diagram: {
        type: 'paradigm',
        caption: 'Classical deterministic execution vs quantum wave-interference computation'
      },
      flowchart: [
        { label: 'Encode Problem', sub: 'Initialize |0…0⟩' },
        { label: 'Superposition', sub: 'Apply H gates' },
        { label: 'Interference', sub: 'Phase & coupling' },
        { label: 'Measure', sub: 'Read 0 / 1 shots' }
      ],
      circuit: {
        qubits: 2,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'CX', control: 0, target: 1 }
        ],
        caption: 'Starter 2-qubit quantum state preparation circuit'
      }
    },
    {
      id: 2,
      slug: 'classical-vs-quantum',
      order: 2,
      category: 'Foundations',
      durationMin: 6,
      title: 'Classical vs Quantum Computing',
      shortTitle: 'Classical vs Quantum Computing',
      summary: 'Compare bits and qubits without the hype.',
      youtubeId: 'OWJCfOvochA',
      youtubeTitle: 'Quantum Computing Expert Explains One Concept in 5 Levels of Difficulty',
      youtubeChannel: 'WIRED',
      audioSegments: [
        {
          title: '1. Normal Bits vs Qubits',
          text: 'Here is the easiest way to tell normal computing and quantum computing apart. A normal computer bit is strict: at any moment, it is either zero or one, like a coin resting flat on a table showing heads or tails.'
        },
        {
          title: '2. Why Qubits Are Different',
          text: 'A qubit is like that same coin while it is still spinning in the air. Before you slap your hand down to stop it, it holds a blend of possibilities for both heads and tails, plus a hidden timing or direction called phase.'
        },
        {
          title: '3. Two-Way Streets',
          text: 'In normal computers, many operations are one-way streets. For example, if two numbers add up to five, you cannot look at five alone and know which two numbers went in. Quantum operations are always two-way streets—you can run every gate backward to get your starting state back.'
        },
        {
          title: '4. Growing Power Together',
          text: 'Also, when you add more qubits together, the room they have to store linked possibilities doubles with every single qubit. Just a few dozen linked qubits can hold patterns far bigger than normal memory.'
        }
      ],
      audioScript:
        'A normal bit is strict: zero or one, like a coin flat on a table. A qubit is like a spinning coin with both possibilities and a direction called phase. Unlike one-way classical gates, quantum operations are reversible two-way streets.',
      takeaway:
        'Classical bits have one definite value at a time; quantum states carry complex probability amplitudes that can interfere.',
      sections: [
        {
          heading: 'Bits vs Qubits',
          text: 'A classical bit is strictly 0 or 1. A qubit can exist in a linear combination α|0⟩ + β|1⟩ until measured, giving it both magnitude and phase.'
        },
        {
          heading: 'Reversible unitary logic',
          text: 'Classical logic gates like AND lose input information (two inputs map to one output). Quantum gates are unitary matrices (U†U = I) and strictly reversible prior to measurement.'
        },
        {
          heading: 'Exponential state space',
          text: 'N classical bits hold one configuration of N bits at a time, whereas N qubits span a 2^N-dimensional vector space of correlated amplitudes.'
        }
      ],
      diagram: {
        type: 'compare',
        caption: 'Discrete classical switch {0, 1} vs continuous complex qubit amplitudes α|0⟩ + β|1⟩'
      },
      flowchart: [
        { label: 'Classical Input', sub: 'Fixed 0 or 1' },
        { label: 'Quantum Prep', sub: 'α|0⟩ + β|1⟩' },
        { label: 'Unitary Gate', sub: 'Reversible U' },
        { label: 'Comparison', sub: 'Born probability |α|²' }
      ],
      circuit: {
        qubits: 1,
        gates: [
          { gate: 'X', target: 0 },
          { gate: 'H', target: 0 }
        ],
        caption: 'Bit-flip X followed by Hadamard superposition'
      }
    },
    {
      id: 3,
      slug: 'qubits',
      order: 3,
      category: 'Quantum states',
      durationMin: 6,
      title: 'Qubits',
      shortTitle: 'Qubits',
      summary: 'The quantum bit is the basic unit of quantum information.',
      youtubeId: 'g_IaVepNDT4',
      youtubeTitle: 'How Does a Quantum Computer Work?',
      youtubeChannel: 'Veritasium',
      audioSegments: [
        {
          title: '1. What Is a Qubit?',
          text: 'A qubit is simply the basic unit of quantum information, made from something tiny like an electron spin or a cold electrical loop. Instead of being stuck at only zero or one, its state can point anywhere on a sphere.'
        },
        {
          title: '2. Think of a Globe',
          text: 'Imagine Earth as a globe, which scientists call the Bloch sphere. The North Pole stands for state zero, and the South Pole stands for state one. Anywhere else on the globe—like the equator—is a smooth mix between zero and one.'
        },
        {
          title: '3. North-South vs East-West',
          text: 'How far North or South the arrow points decides your chance of getting zero or one when you check it. Meanwhile, spinning East or West around the equator changes the wave timing, called phase, without changing those chances right away.'
        },
        {
          title: '4. Always 100 Percent Total',
          text: 'One simple rule always holds: whatever chance you have of getting zero, plus your chance of getting one, must always add up to one hundred percent. Try the circuit below to move a qubit onto the equator.'
        }
      ],
      audioScript:
        'Think of a qubit like a globe called the Bloch sphere. The North Pole is state zero, the South Pole is state one, and anywhere else is a smooth blend. Moving North or South changes your zero-versus-one odds, while spinning around the equator changes the phase.',
      takeaway:
        'A qubit state |ψ⟩ = α|0⟩ + β|1⟩ satisfies |α|² + |β|² = 1, representing measurement probabilities.',
      sections: [
        {
          heading: 'Basis states |0⟩ and |1⟩',
          text: 'Using Dirac notation, |0⟩ and |1⟩ represent the two orthogonal computational basis states of a two-level quantum system (such as electron spin or superconducting transmon levels).'
        },
        {
          heading: 'The Bloch sphere',
          text: 'Every pure single-qubit state |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩ maps to a unique point on the 3D unit Bloch sphere.'
        },
        {
          heading: 'Normalization rule',
          text: 'Because probabilities of measuring 0 or 1 must sum to 100%, the amplitudes always obey |α|² + |β|² = 1.'
        }
      ],
      diagram: {
        type: 'bloch',
        caption: 'Bloch sphere geometry: |0⟩ at North Pole, |1⟩ at South Pole, |+⟩ on equator'
      },
      flowchart: [
        { label: 'Ground State', sub: 'Start at |0⟩' },
        { label: 'Polar Tilt θ', sub: 'Bias |α|² vs |β|²' },
        { label: 'Phase φ', sub: 'Rotate equator' },
        { label: 'Readout', sub: 'Sample |0⟩ or |1⟩' }
      ],
      circuit: {
        qubits: 1,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'S', target: 0 }
        ],
        caption: 'Prepare |+i⟩ state on the Bloch sphere equator'
      }
    },
    {
      id: 4,
      slug: 'superposition',
      order: 4,
      category: 'Quantum states',
      durationMin: 6,
      title: 'Superposition',
      shortTitle: 'Superposition',
      summary: 'Explore states that combine the outcomes of a measurement.',
      youtubeId: 'QuR969uMICM',
      youtubeTitle: "A beginner's guide to quantum computing",
      youtubeChannel: 'Shohini Ghose · TED',
      audioSegments: [
        {
          title: '1. Clearing Up the Myth',
          text: 'People often say superposition means a qubit is secretly both zero and one at the same time. Actually, it is much cooler than guessing! Superposition means zero and one are blended together like two overlapping sound waves.'
        },
        {
          title: '2. Noise-Canceling Headphones',
          text: 'Think about how noise-canceling headphones work. They create an upside-down sound wave so the unwanted noise cancels out to silence. In a quantum computer, states have positive or negative waves that can boost each other or cancel out.'
        },
        {
          title: '3. The Hadamard Door',
          text: 'To put a qubit into an equal fifty-fifty superposition, we send it through a Hadamard gate, written as H. Look at the diagram below: starting from zero, one H gate spreads it out evenly between zero and one.'
        },
        {
          title: '4. Why Two H Gates Bring Back Zero',
          text: 'Here is the proof it is not just random coin flipping: if you apply a second H gate right after the first, the one-parts cancel each other out, and you always get zero back one hundred percent of the time!'
        }
      ],
      audioScript:
        'Superposition is like overlapping sound waves in noise-canceling headphones, not random coin flipping. One Hadamard gate puts zero into an even fifty-fifty blend, and a second Hadamard gate cancels the waves right back to zero every single time.',
      takeaway:
        'Superposition combines basis states with relative phases, enabling constructive and destructive interference.',
      sections: [
        {
          heading: 'Beyond guessing',
          text: 'Superposition is not simply "both 0 and 1 secretly." It is a coherent linear combination of complex amplitudes that behave like overlapping waves.'
        },
        {
          heading: 'Creating superposition with H',
          text: 'Applying a Hadamard (H) gate to |0⟩ produces |+⟩ = (|0⟩ + |1⟩)/√2, yielding a 50/50 split upon measurement.'
        },
        {
          heading: 'Constructive & destructive interference',
          text: 'Applying H a second time recombines |0⟩ and |1⟩ amplitudes so the |1⟩ terms cancel out completely, returning to |0⟩ with 100% certainty.'
        }
      ],
      diagram: {
        type: 'superposition',
        caption: 'Wave amplitude interference: constructive reinforcement vs destructive cancellation'
      },
      flowchart: [
        { label: 'Init |0⟩', sub: '100% |0⟩' },
        { label: 'Apply H', sub: '(|0⟩ + |1⟩)/√2' },
        { label: 'Phase Shift', sub: 'Optional Z / T' },
        { label: 'Interfere / Read', sub: 'Sample probabilities' }
      ],
      circuit: {
        qubits: 1,
        gates: [{ gate: 'H', target: 0 }],
        caption: 'Single-qubit Hadamard equal superposition circuit'
      }
    },
    {
      id: 5,
      slug: 'entanglement',
      order: 5,
      category: 'Quantum states',
      durationMin: 6,
      title: 'Entanglement',
      shortTitle: 'Entanglement',
      summary: 'A joint state can contain correlations that cannot be explained as independent parts.',
      youtubeId: 'ZuvK-od647c',
      youtubeTitle: 'Quantum Entanglement & Spooky Action at a Distance',
      youtubeChannel: 'Veritasium',
      audioSegments: [
        {
          title: '1. Qubits Acting as One Team',
          text: 'Entanglement happens when two qubits stop acting like two separate items and start sharing one combined story. Once entangled, whatever happens when you check the first qubit instantly tells you what the second qubit will say.'
        },
        {
          title: '2. Magic Matching Shoes',
          text: 'Imagine two mystery boxes holding a pair of shoes—either two left shoes or two right shoes—randomly mixed. Until you open one box, neither has a fixed side. The moment you open your box and see a left shoe, you immediately know the other box holds a left shoe too.'
        },
        {
          title: '3. Building It in Two Steps',
          text: 'Look at the circuit diagram below. It takes only two gates to link two qubits! First, put an H gate on the top qubit. Second, use a Controlled-X gate connecting top to bottom. Together they form what is called a Bell state.'
        },
        {
          title: '4. Always Matching Results',
          text: 'When we run this circuit in the Quantum Lab, we only ever see zero-zero or one-one. We never see mismatched pairs like zero-one. That shared teamwork is the secret behind quantum networking and error protection.'
        }
      ],
      audioScript:
        'Entanglement turns two separate qubits into one shared team. By applying an H gate on the first qubit and a Controlled-X gate to the second, they always match when measured—giving only zero-zero or one-one, never mismatched pairs.',
      takeaway:
        'Entangled qubits share a single inseparable joint quantum state—measuring one immediately determines the correlated outcome of the other.',
      sections: [
        {
          heading: 'Bell states',
          text: 'Applying H to q[0] followed by CNOT (CX) creates the Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2, where both qubits always match on measurement.'
        },
        {
          heading: 'Non-separable correlations',
          text: 'No matter how you factor single-qubit states (a|0⟩ + b|1⟩) ⊗ (c|0⟩ + d|1⟩), you can never reproduce (|00⟩ + |11⟩)/√2.'
        },
        {
          heading: 'Why entanglement matters',
          text: 'Entanglement powers quantum teleportation, superdense coding, quantum error correction, and multi-qubit speedups.'
        }
      ],
      diagram: {
        type: 'entanglement',
        caption: 'Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2: correlated measurement outcomes across qubits'
      },
      flowchart: [
        { label: 'Init |00⟩', sub: 'Independent pair' },
        { label: 'H on q[0]', sub: '(|00⟩ + |10⟩)/√2' },
        { label: 'CX (0 → 1)', sub: '(|00⟩ + |11⟩)/√2' },
        { label: 'Correlated Read', sub: '50% |00⟩, 50% |11⟩' }
      ],
      circuit: {
        qubits: 2,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'CX', control: 0, target: 1 }
        ],
        caption: 'Bell state entanglement generator (H + CX)'
      }
    },
    {
      id: 6,
      slug: 'measurement',
      order: 6,
      category: 'Quantum states',
      durationMin: 6,
      title: 'Quantum Measurement',
      shortTitle: 'Quantum Measurement',
      summary: 'A measurement asks a question and returns a classical outcome.',
      youtubeId: 'a8FTr2qMutA',
      youtubeTitle: "Heisenberg's Uncertainty Principle Explained",
      youtubeChannel: 'Veritasium',
      audioSegments: [
        {
          title: '1. Asking for a Clear Answer',
          text: 'Inside a quantum computer, qubits glide smoothly through waves and blends. But our screens and spreadsheets only understand normal zeros and ones. Measurement is how we ask a qubit: alright, pick either zero or one right now.'
        },
        {
          title: '2. Catching a Spinning Coin',
          text: 'Think of slapping your hand down onto a spinning coin. Before your hand hits, it was a blur of heads and tails. The moment you look, it collapses flat onto one side. Once it lands on zero, looking again gives zero every time.'
        },
        {
          title: '3. Why We Repeat Shots',
          text: 'Because a single look only gives one result—zero or one—you cannot tell whether the odds were fifty-fifty or ninety-ten from just one try. So we reset and run the circuit one thousand times, called shots, to build a bar chart.'
        },
        {
          title: '4. Reading the Bar Chart',
          text: 'Look at the diagram below: the smooth wave goes into the measurement meter, and out comes a clear bar chart showing how often zero and one showed up. That bar chart is how we read quantum answers.'
        }
      ],
      audioScript:
        'Measurement is how we turn a qubit wave into a plain zero or one, like slapping your hand down on a spinning coin. Since one try only gives a single answer, quantum programs run hundreds of repeated shots to map out the full bar chart of odds.',
      takeaway:
        'Measurement collapses a superposition into a single classical basis state with probability |amplitude|².',
      sections: [
        {
          heading: 'The Born rule',
          text: 'For |ψ⟩ = α|0⟩ + β|1⟩, measuring in the Z basis outputs 0 with probability P(0) = |α|² and 1 with probability P(1) = |β|².'
        },
        {
          heading: 'State collapse',
          text: 'Once a qubit in (|0⟩ + |1⟩)/√2 collapses to |0⟩, repeating the same measurement gives |0⟩ every time.'
        },
        {
          heading: 'Why we run multiple shots',
          text: 'You cannot read α and β directly in a single execution. Running 1024 repeated shots estimates the underlying probability histogram.'
        }
      ],
      diagram: {
        type: 'measurement',
        caption: 'Projective measurement: continuous amplitudes collapse to classical 0/1 shot histogram'
      },
      flowchart: [
        { label: 'Superposition', sub: 'α|0⟩ + β|1⟩' },
        { label: 'Measure Gate', sub: 'Project onto Z' },
        { label: 'Wave Collapse', sub: 'P(0)=|α|², P(1)=|β|²' },
        { label: 'Repeat Shots', sub: 'Build histogram' }
      ],
      circuit: {
        qubits: 1,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'T', target: 0 },
          { gate: 'H', target: 0 }
        ],
        caption: 'Phase-biased measurement probability circuit (H-T-H)'
      }
    },
    {
      id: 7,
      slug: 'quantum-gates',
      order: 7,
      category: 'Operations',
      durationMin: 6,
      title: 'Quantum Gates',
      shortTitle: 'Quantum Gates',
      summary: 'Reversible operations that transform quantum states.',
      youtubeId: 'F_Riqjdh2oM',
      youtubeTitle: 'Quantum Computing for Computer Scientists',
      youtubeChannel: 'Microsoft Research',
      audioSegments: [
        {
          title: '1. The Moves Qubits Make',
          text: 'If a qubit is a point on a globe, then quantum gates are simply the instructions that turn that globe. Every gate rotates the qubit smoothly from one spot to another without losing information.'
        },
        {
          title: '2. Flip Gates: X, Y, and Z',
          text: 'The X gate is just like a NOT switch: it flips zero into one and one into zero. The Z gate leaves zero alone and flips the sign of one to negative. Meanwhile, the H gate tilts the qubit halfway onto the equator.'
        },
        {
          title: '3. Fine-Tuning Turns: S and T',
          text: 'Sometimes you need smaller nudges instead of a full flip. That is what S and T gates do—S gives a quarter turn around the equator, and T gives an eighth turn. Those fine turns let you reach any angle you need.'
        },
        {
          title: '4. Connecting Two Qubits',
          text: 'Finally, the Controlled-X gate works like an if-then rule: if the first qubit is one, flip the second qubit; otherwise leave it alone. Put these gates together and you can build any quantum program!'
        }
      ],
      audioScript:
        'Quantum gates are instructions that rotate a qubit around the globe. X flips zero and one, H creates a fifty-fifty blend, S and T make quarter and eighth turns, and Controlled-X flips a second qubit only if the first qubit is one.',
      takeaway:
        'Single-qubit gates (X, Y, Z, H, S, T) rotate the Bloch vector, while controlled gates (CX) couple qubits.',
      sections: [
        {
          heading: 'Pauli gates (X, Y, Z)',
          text: 'X acts like a quantum NOT flipping |0⟩ ↔ |1⟩. Z leaves |0⟩ unchanged and flips the sign of |1⟩ to -|1⟩. Y combines bit and phase flips.'
        },
        {
          heading: 'Phase gates (S, T)',
          text: 'S and T apply π/2 and π/4 phase rotations around the Z-axis, essential for universal quantum computation.'
        },
        {
          heading: 'Two-qubit Controlled-X (CX)',
          text: 'CX flips the target qubit only when the control qubit is |1⟩, creating multi-qubit entanglement.'
        }
      ],
      diagram: {
        type: 'gates',
        caption: 'Unitary gate family: Pauli {X, Y, Z}, Hadamard {H}, Phase {S, T}, and Controlled {CX}'
      },
      flowchart: [
        { label: 'Input Ket', sub: '|0⟩ or |ψ⟩' },
        { label: 'Basis Rotate', sub: 'H / X / Y' },
        { label: 'Phase Twist', sub: 'Z / S / T' },
        { label: 'Couple Qubits', sub: 'Controlled-X' }
      ],
      circuit: {
        qubits: 2,
        gates: [
          { gate: 'X', target: 0 },
          { gate: 'H', target: 1 },
          { gate: 'Z', target: 1 },
          { gate: 'CX', control: 0, target: 1 }
        ],
        caption: 'Multi-gate unitary transformation sequence'
      }
    },
    {
      id: 8,
      slug: 'quantum-circuits',
      order: 8,
      category: 'Operations',
      durationMin: 6,
      title: 'Quantum Circuits',
      shortTitle: 'Quantum Circuits',
      summary: 'Compose gates and measurements into a quantum program.',
      youtubeId: 'a1NZC5rqQD8',
      youtubeTitle: 'Quantum Pong — Programming on Quantum Computers',
      youtubeChannel: 'Qiskit',
      audioSegments: [
        {
          title: '1. Reading Like Sheet Music',
          text: 'A quantum circuit is just a diagram showing what happens to your qubits over time. Read it like a page of sheet music, strictly from left to right. Each horizontal line tracks one qubit from start to finish.'
        },
        {
          title: '2. Beginning, Middle, End',
          text: 'Every qubit starts on the far left at zero. As you move right across the wire, boxes like H, X, or Z transform that qubit. Vertical lines link two wires together when qubits interact. At the far right, green M boxes measure the results.'
        },
        {
          title: '3. A Clever Circuit Trick',
          text: 'Look at our example circuit below: H, then Z, then H on the top wire. Because the Z gate flips the wave sign in the middle, the two H gates turn zero into one, which then triggers the Controlled-X gate on the bottom wire!'
        },
        {
          title: '4. Keeping Circuits Clean',
          text: 'On real quantum chips, fewer gate layers means less noise and cleaner answers. You can click Open in Quantum Lab right below the circuit diagram to test and tweak it yourself.'
        }
      ],
      audioScript:
        'Read a quantum circuit from left to right like sheet music. Each line is one qubit starting at zero, passing through gate boxes, linking vertically when two qubits interact, and ending at a measurement meter.',
      takeaway:
        'A quantum circuit reads left-to-right: initialization to |0⟩, unitary gate layers, and classical measurement.',
      sections: [
        {
          heading: 'Reading circuit wires',
          text: 'Each horizontal line represents a qubit progressing through time from left to right. Vertical connections represent multi-qubit gates like CX.'
        },
        {
          heading: 'Interference in circuits (H · H = I)',
          text: 'Applying H twice in a row cancels the superposition back to |0⟩ deterministically because Hadamard is its own inverse.'
        },
        {
          heading: 'Circuit depth & shots',
          text: 'Shorter circuit depth reduces hardware noise, while running more shots sharpens measurement statistics.'
        }
      ],
      diagram: {
        type: 'circuit-flow',
        caption: 'Left-to-right quantum circuit anatomy: Initialization → Unitary Layers → Measurement'
      },
      flowchart: [
        { label: 'Qubit Wires', sub: 'Initialize |0…0⟩' },
        { label: 'Layer 1', sub: 'Create superposition' },
        { label: 'Layer 2', sub: 'Entangle & interfere' },
        { label: 'Readout M', sub: 'Classical bitstring' }
      ],
      circuit: {
        qubits: 2,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'Z', target: 0 },
          { gate: 'H', target: 0 },
          { gate: 'CX', control: 0, target: 1 }
        ],
        caption: 'Interference (H-Z-H = X) driving a controlled-X target flip'
      }
    },
    {
      id: 9,
      slug: 'quantum-algorithms',
      order: 9,
      category: 'Algorithms',
      durationMin: 6,
      title: 'Quantum Algorithms',
      shortTitle: 'Quantum Algorithms',
      summary: 'Algorithms exploit quantum effects for specific computational tasks.',
      youtubeId: 'RQWpF2Gb-gU',
      youtubeTitle: "But what is quantum computing? (Grover's Algorithm)",
      youtubeChannel: '3Blue1Brown',
      audioSegments: [
        {
          title: '1. Not Just Trying Everything at Once',
          text: 'Many people think a quantum algorithm wins by trying every guess at once and peeking at all of them. That would not work, because measurement only gives back one answer! The real secret is boosting the right answer while shrinking the wrong ones.'
        },
        {
          title: '2. Finding a Name in a Phone Book',
          text: 'Imagine searching an unsorted list of one million items. A normal computer checks items one by one, taking around half a million tries. Grover quantum search finds the target in only about one thousand steps.'
        },
        {
          title: '3. Flip and Boost',
          text: 'Look at the Concept Diagram below to see how Grover search works. Step one puts all choices on equal height. Step two flips the hidden target upside down with a minus sign. Step three folds the average height so the target shoots way up!'
        },
        {
          title: '4. Finding Hidden Rhythms',
          text: 'Another famous recipe, called the Quantum Fourier Transform, acts like a musical ear that picks out hidden repeating rhythms inside numbers—which is the key step behind breaking classic RSA encryption.'
        }
      ],
      audioScript:
        'Quantum algorithms do not peek at every answer at once; they boost right answers and shrink wrong ones using wave interference. Grover search flips the target answer negative and amplifies it so you find a needle in a haystack far faster.',
      takeaway:
        'Quantum algorithms amplify correct answer amplitudes using interference while canceling wrong paths.',
      sections: [
        {
          heading: 'Grover amplitude amplification',
          text: 'Searches an unstructured space of N items in O(√N) queries instead of O(N) by repeating an oracle phase-flip and diffusion reflection.'
        },
        {
          heading: 'Quantum Fourier Transform (QFT)',
          text: 'Maps periodic wave patterns into sharp frequency spikes, forming the mathematical engine behind Shor’s factoring algorithm.'
        },
        {
          heading: 'Why interference is key',
          text: 'Without constructive interference on the target state, measurement would only return random guesses.'
        }
      ],
      diagram: {
        type: 'grover',
        caption: 'Grover amplitude amplification: Oracle flips target sign → Diffuser boosts target probability'
      },
      flowchart: [
        { label: 'Uniform State', sub: 'H⊗ⁿ |0…0⟩' },
        { label: 'Oracle O', sub: 'Flip target sign' },
        { label: 'Diffuser D', sub: 'Invert about mean' },
        { label: 'Measure', sub: 'High P(target)' }
      ],
      circuit: {
        qubits: 2,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'H', target: 1 },
          { gate: 'Z', target: 0 },
          { gate: 'CX', control: 0, target: 1 },
          { gate: 'H', target: 0 },
          { gate: 'H', target: 1 }
        ],
        caption: '2-qubit interference & amplification demo circuit'
      }
    },
    {
      id: 10,
      slug: 'applications',
      order: 10,
      category: 'Applications',
      durationMin: 6,
      title: 'Applications of Quantum Computing',
      shortTitle: 'Applications of Quantum Computing',
      summary: 'Where quantum methods may matter—and where they do not.',
      youtubeId: 'lvTqbM5Dq4Q',
      youtubeTitle: "How Quantum Computers Break Encryption | Shor's Algorithm Explained",
      youtubeChannel: 'minutephysics',
      audioSegments: [
        {
          title: '1. Modeling Nature with Nature',
          text: 'Where will quantum computers truly shine in the real world? Number one is chemistry and materials. Since molecules themselves obey quantum physics, simulating a new medicine or electric-car battery is a natural fit for quantum hardware.'
        },
        {
          title: '2. Safer Internet Security',
          text: 'Number two is cybersecurity. Large future quantum computers could crack today’s common RSA locks. Because of that, security teams around the world are upgrading banks and websites to new quantum-safe locks right now.'
        },
        {
          title: '3. Smarter Planning & Teamwork',
          text: 'Number three is tough planning puzzles—like routing delivery trucks or balancing power grids—using teamwork between a normal computer and a quantum chip, as shown in the flowchart below.'
        },
        {
          title: '4. Healthy Realism',
          text: 'Remember: quantum computers will partner with normal computers, not replace them. By mastering these ten lessons and practicing in the Quantum Lab, you now know both the real science and the hype.'
        }
      ],
      audioScript:
        'Quantum computers shine at simulating molecules for medicines and batteries, motivating new quantum-safe internet locks, and partnering with normal computers on tough planning puzzles—working alongside classical computers rather than replacing them.',
      takeaway:
        'High-impact domains include molecular simulation, materials science, cryptography, and structured optimization.',
      sections: [
        {
          heading: 'Molecular & materials simulation',
          text: 'Simulating electron interactions in catalysts, pharmaceuticals, and next-generation batteries naturally aligns with quantum hardware.'
        },
        {
          heading: 'Cryptography & post-quantum security',
          text: 'Because large fault-tolerant quantum computers could run Shor’s algorithm against RSA and ECC, organizations are adopting NIST post-quantum encryption standards.'
        },
        {
          heading: 'Hybrid quantum-classical workflows',
          text: 'Variational algorithms (VQE, QAOA) pair parameterized quantum circuits with classical optimizers for chemistry and combinatorial optimization.'
        }
      ],
      diagram: {
        type: 'applications',
        caption: 'Real-world impact domains: Chemistry Simulation, Post-Quantum Security, Optimization'
      },
      flowchart: [
        { label: 'Domain Problem', sub: 'Molecule / Graph' },
        { label: 'Ansatz Circuit', sub: 'Parameterized gates' },
        { label: 'Quantum Eval', sub: 'Sample expectation' },
        { label: 'Classical Loop', sub: 'Update parameters' }
      ],
      circuit: {
        qubits: 3,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'CX', control: 0, target: 1 },
          { gate: 'CX', control: 1, target: 2 }
        ],
        caption: '3-qubit GHZ entangled register used in sensing & error-aware protocols'
      }
    }
  ];

  const DEFAULT_STATE = {
    displayName: 'Curious learner',
    learningLevel: 'Beginner explorer',
    completedLessons: ['introduction'],
    notes: [],
    quizResults: [],
    simulationsCount: 0,
    mentorMessages: [],
    activityLog: [
      { id: 'act-init', type: 'lesson', label: 'Completed Introduction to Quantum Computing', timestamp: new Date().toISOString() }
    ],
    preferences: {
      theme: 'dark',
      reduceMotion: false,
      learningReminders: false
    },
    studyMinutes: 6
  };

  function load() {
    try {
      const raw = localStorage.getItem(window.Q_CONFIG.STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        preferences: { ...DEFAULT_STATE.preferences, ...(parsed.preferences || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function save(state) {
    localStorage.setItem(window.Q_CONFIG.STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('qstate:changed', { detail: state }));
  }

  function update(mutator) {
    const state = load();
    mutator(state);
    save(state);
    return state;
  }

  function logActivity(state, type, label) {
    state.activityLog = state.activityLog || [];
    state.activityLog.unshift({
      id: `act-${Date.now()}`,
      type,
      label,
      timestamp: new Date().toISOString()
    });
    state.activityLog = state.activityLog.slice(0, 20);
  }

  function getTheme() {
    const state = load();
    return state.preferences?.theme === 'light' ? 'light' : 'dark';
  }

  function applyPreferences() {
    const state = load();
    const theme = state.preferences?.theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('reduce-motion', Boolean(state.preferences.reduceMotion));
  }

  function setTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    update((s) => {
      s.preferences = s.preferences || {};
      s.preferences.theme = next;
    });
    document.documentElement.setAttribute('data-theme', next);
    window.dispatchEvent(new CustomEvent('qtheme:changed', { detail: { theme: next } }));
    return next;
  }

  function toggleTheme() {
    return setTheme(getTheme() === 'light' ? 'dark' : 'light');
  }

  function reset() {
    const fresh = structuredClone(DEFAULT_STATE);
    save(fresh);
    applyPreferences();
    return fresh;
  }

  applyPreferences();

  return {
    DEFAULT_LESSONS,
    load,
    save,
    update,
    logActivity,
    applyPreferences,
    getTheme,
    setTheme,
    toggleTheme,
    reset
  };
})();
