document.addEventListener('DOMContentLoaded', () => {
  const FALLBACK_QUESTIONS = {
    beginner: [
      { id: 1, topic: 'Foundations', question: 'What is the basic unit of information in a quantum computer?', options: ['A transistor switch', 'A qubit', 'A classical byte', 'A logic bus'], correctIndex: 1, hint: 'Think of the quantum version of a classical bit.', explanation: 'A qubit is the basic unit of quantum information, capable of superposition between |0⟩ and |1⟩.' },
      { id: 2, topic: 'Quantum states', question: 'What must |α|² + |β|² always equal for a valid qubit state?', options: ['0', '0.5', '1', '2'], correctIndex: 2, hint: 'They represent total probability of 0 or 1.', explanation: 'Total probability across all measurement outcomes always equals 1.' },
      { id: 3, topic: 'Operations', question: 'Which gate maps |0⟩ to (|0⟩ + |1⟩)/√2?', options: ['X gate', 'Z gate', 'Hadamard (H) gate', 'T gate'], correctIndex: 2, hint: 'First gate placed in most circuits.', explanation: 'Hadamard creates an equal superposition.' }
    ],
    moderate: [
      { id: 7, topic: 'Quantum states', question: 'If a qubit is in state |ψ⟩ = 0.6|0⟩ + 0.8|1⟩, what is the probability of measuring |1⟩?', options: ['36%', '64%', '80%', '100%'], correctIndex: 1, hint: 'Square the amplitude in front of |1⟩.', explanation: 'By the Born rule, P(1) = (0.8)² = 0.64 = 64%.' },
      { id: 8, topic: 'Operations', question: 'Which single-qubit gate sequence acts identically to a Pauli-X (NOT) gate?', options: ['H · H', 'H · Z · H', 'Z · Z', 'S · Z'], correctIndex: 1, hint: 'Put Z between two Hadamards.', explanation: 'H·Z·H turns a phase flip (Z) into a bit flip (X): |0⟩ ↔ |1⟩.' },
      { id: 9, topic: 'Operations', question: 'What is the output of applying CX (control q[0], target q[1]) to |10⟩?', options: ['|00⟩', '|10⟩', '|11⟩', '|01⟩'], correctIndex: 2, hint: 'CX flips target when control is |1⟩.', explanation: 'Since q[0] is |1⟩, CX flips q[1] from |0⟩ to |1⟩, giving |11⟩.' }
    ],
    advanced: [
      { id: 13, topic: 'Operations', question: 'Applying H on q[0] followed by CX(0→1) on |00⟩ produces which state?', options: ['(|00⟩+|01⟩)/√2', '(|00⟩+|11⟩)/√2', '(|01⟩+|10⟩)/√2', '|11⟩'], correctIndex: 1, hint: 'Create superposition on q[0], then entangle q[1].', explanation: 'It produces the maximally entangled Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2.' }
    ]
  };

  const PRACTICE_DRILLS = [
    {
      level: 'beginner',
      code: 'DRILL B1',
      title: 'Equal Superposition',
      task: 'Place a Hadamard (H) gate on q[0] and run 1024 shots to observe the 50/50 split.',
      expected: 'Expected: ~50% |0⟩ · ~50% |1⟩',
      circuit: { qubits: 1, gates: [{ gate: 'H', target: 0 }] }
    },
    {
      level: 'beginner',
      code: 'DRILL B2',
      title: 'Bit-Flip NOT Gate',
      task: 'Start at |0⟩ and apply Pauli-X so the qubit flips deterministically to |1⟩.',
      expected: 'Expected: 100% |1⟩',
      circuit: { qubits: 1, gates: [{ gate: 'X', target: 0 }] }
    },
    {
      level: 'beginner',
      code: 'DRILL B3',
      title: 'Self-Inverse Interference',
      task: 'Apply two Hadamard gates in a row (H → H) and verify interference restores |0⟩.',
      expected: 'Expected: 100% |0⟩',
      circuit: { qubits: 1, gates: [{ gate: 'H', target: 0 }, { gate: 'H', target: 0 }] }
    },
    {
      level: 'moderate',
      code: 'DRILL M1',
      title: 'Build a Bell Pair |Φ⁺⟩',
      task: 'Put q[0] in superposition with H, then entangle q[1] with CX(0→1). Notice 01 and 10 vanish.',
      expected: 'Expected: ~50% |00⟩ · ~50% |11⟩',
      circuit: { qubits: 2, gates: [{ gate: 'H', target: 0 }, { gate: 'CX', control: 0, target: 1 }] }
    },
    {
      level: 'moderate',
      code: 'DRILL M2',
      title: 'Phase-to-Bit Flip (H·Z·H)',
      task: 'Verify that sandwiching a Z phase flip between two H gates produces an exact NOT gate.',
      expected: 'Expected: 100% |1⟩',
      circuit: { qubits: 1, gates: [{ gate: 'H', target: 0 }, { gate: 'Z', target: 0 }, { gate: 'H', target: 0 }] }
    },
    {
      level: 'moderate',
      code: 'DRILL M3',
      title: 'Phase-Biased Readout (H·T·H)',
      task: 'Insert a π/4 T-gate between two Hadamards to tilt probabilities away from 50/50.',
      expected: 'Expected: ~85% |0⟩ · ~15% |1⟩',
      circuit: { qubits: 1, gates: [{ gate: 'H', target: 0 }, { gate: 'T', target: 0 }, { gate: 'H', target: 0 }] }
    },
    {
      level: 'advanced',
      code: 'DRILL A1',
      title: '3-Qubit GHZ State',
      task: 'Extend Bell entanglement across three wires using H on q[0], CX(0→1), and CX(1→2).',
      expected: 'Expected: ~50% |000⟩ · ~50% |111⟩',
      circuit: {
        qubits: 3,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'CX', control: 0, target: 1 },
          { gate: 'CX', control: 1, target: 2 }
        ]
      }
    },
    {
      level: 'advanced',
      code: 'DRILL A2',
      title: 'Verify T² = S Identity',
      task: 'Compare H → T → T → H against H → S → H to confirm two 45° phase rotations equal 90°.',
      expected: 'Expected: ~50% |0⟩ · ~50% |1⟩ (|+i⟩ basis)',
      circuit: {
        qubits: 1,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'T', target: 0 },
          { gate: 'T', target: 0 },
          { gate: 'H', target: 0 }
        ]
      }
    },
    {
      level: 'advanced',
      code: 'DRILL A3',
      title: 'Bell State |Ψ⁺⟩ Flip',
      task: 'Flip q[1] with X after creating a Bell pair to produce anticorrelated outcomes.',
      expected: 'Expected: ~50% |01⟩ · ~50% |10⟩',
      circuit: {
        qubits: 2,
        gates: [
          { gate: 'H', target: 0 },
          { gate: 'CX', control: 0, target: 1 },
          { gate: 'X', target: 1 }
        ]
      }
    }
  ];

  const LEVEL_ORDER = ['beginner', 'moderate', 'advanced'];

  let level = 'beginner';
  let questions = [];
  let currentIndex = 0;
  let score = 0;
  let wrongAttempts = 0;
  let answeredCurrent = false;

  const progressLabel = document.getElementById('quiz-progress-label');
  const scoreLabel = document.getElementById('quiz-score-label');
  const progressFill = document.getElementById('quiz-progress-fill');
  const summaryTag = document.getElementById('level-summary-tag');
  const questionStage = document.getElementById('quiz-question-stage');
  const resultStage = document.getElementById('quiz-result-stage');
  const topicPill = document.getElementById('quiz-topic-pill');
  const hintBtn = document.getElementById('quiz-hint-btn');
  const hintBox = document.getElementById('quiz-hint-box');
  const questionText = document.getElementById('quiz-question-text');
  const optionsEl = document.getElementById('quiz-options');
  const feedbackEl = document.getElementById('quiz-feedback');
  const feedbackTitle = document.getElementById('quiz-feedback-title');
  const feedbackBody = document.getElementById('quiz-feedback-body');
  const nextBtn = document.getElementById('quiz-next-btn');
  const nextLevelBtn = document.getElementById('quiz-next-level-btn');
  const drillsGrid = document.getElementById('practice-drills-grid');

  function renderDrills() {
    if (!drillsGrid) return;
    const drills = PRACTICE_DRILLS.filter((d) => d.level === level);
    drillsGrid.innerHTML = drills
      .map((d) => {
        const encoded = encodeURIComponent(JSON.stringify(d.circuit));
        return `
          <article class="card drill-card">
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div class="drill-card-top">
                <span class="pill-badge">${d.code}</span>
                <span class="micro-label">${d.circuit.qubits}Q · ${d.circuit.gates.length}G</span>
              </div>
              <h3 class="drill-title">${d.title}</h3>
              <p class="drill-task">${d.task}</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="drill-expect">${d.expected}</div>
              <div class="drill-actions">
                <span class="micro-label">${d.level.toUpperCase()}</span>
                <a href="./lab.html?circuit=${encoded}" class="inline-link">Launch in Lab →</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  async function loadLevel(nextLevel) {
    level = LEVEL_ORDER.includes(nextLevel) ? nextLevel : 'beginner';
    currentIndex = 0;
    score = 0;
    wrongAttempts = 0;
    answeredCurrent = false;

    document.querySelectorAll('.level-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.level === level);
    });

    try {
      const res = await window.QApi.get(`/quiz/questions?level=${level}`);
      questions = res.questions && res.questions.length ? res.questions : FALLBACK_QUESTIONS[level];
    } catch {
      questions = FALLBACK_QUESTIONS[level];
    }

    if (summaryTag) summaryTag.textContent = `${questions.length} QUESTIONS · 3 LAB DRILLS`;
    questionStage.classList.remove('hidden');
    resultStage.classList.add('hidden');
    renderQuestion();
    renderDrills();
  }

  function renderQuestion() {
    answeredCurrent = false;
    feedbackEl.classList.add('hidden');
    hintBox.classList.add('hidden');

    const q = questions[currentIndex];
    const total = questions.length;
    progressLabel.textContent = `${level.toUpperCase()} · QUESTION ${currentIndex + 1} OF ${total}`;
    scoreLabel.textContent = `SCORE ${score}`;
    progressFill.style.width = `${Math.round(((currentIndex + 1) / total) * 100)}%`;

    topicPill.textContent = (q.topic || 'CONCEPTS').toUpperCase();
    questionText.textContent = q.question;
    hintBox.textContent = q.hint ? `Hint: ${q.hint}` : 'Review the related lesson or diagram if unsure.';
    hintBtn.textContent = 'Show hint';
    hintBtn.classList.toggle('hidden', !q.hint);

    const letters = ['A', 'B', 'C', 'D'];
    optionsEl.innerHTML = q.options
      .map((opt, i) => `
        <button type="button" class="quiz-option-btn" data-opt-index="${i}">
          <span class="option-letter">${letters[i]}</span>
          <span>${opt}</span>
        </button>
      `)
      .join('');

    optionsEl.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.optIndex)));
    });
  }

  hintBtn?.addEventListener('click', () => {
    const isHidden = hintBox.classList.toggle('hidden');
    hintBtn.textContent = isHidden ? 'Show hint' : 'Hide hint';
  });

  function handleAnswer(selectedIdx) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const q = questions[currentIndex];
    const isCorrect = selectedIdx === q.correctIndex;
    if (isCorrect) {
      score += 1;
    } else {
      wrongAttempts += 1;
    }

    scoreLabel.textContent = `SCORE ${score}`;

    optionsEl.querySelectorAll('.quiz-option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add('correct');
      else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    });

    feedbackTitle.textContent = isCorrect ? '✓ Spot on' : '✕ Not quite — here is why';
    feedbackBody.textContent = q.explanation;
    nextBtn.textContent = currentIndex === questions.length - 1 ? 'Finish quiz →' : 'Next question →';
    feedbackEl.classList.remove('hidden');
  }

  async function finishQuiz() {
    questionStage.classList.add('hidden');
    resultStage.classList.remove('hidden');

    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    document.getElementById('quiz-final-heading').textContent = `You scored ${score} of ${total} (${pct}%)`;
    document.getElementById('quiz-final-summary').textContent =
      pct >= 80
        ? 'Great intuition! Your quiz attempt has been saved. Ready for the next level or lab drills?'
        : 'Every attempt builds intuition. Check the hints, try the Lab Drills below, or retry!';

    const nextIdx = LEVEL_ORDER.indexOf(level) + 1;
    if (nextLevelBtn) {
      if (nextIdx < LEVEL_ORDER.length) {
        const nextName = LEVEL_ORDER[nextIdx];
        nextLevelBtn.classList.remove('hidden');
        nextLevelBtn.textContent = `Try ${nextName[0].toUpperCase()}${nextName.slice(1)} level →`;
        nextLevelBtn.dataset.targetLevel = nextName;
      } else {
        nextLevelBtn.classList.add('hidden');
      }
    }

    window.QStore.update((s) => {
      s.quizResults = s.quizResults || [];
      s.quizResults.unshift({
        level,
        score,
        total,
        percentage: pct,
        correctedMistakes: wrongAttempts,
        createdAt: new Date().toISOString()
      });
      window.QStore.logActivity(s, 'quiz', `Completed ${level} quiz (${score}/${total})`);
    });

    try {
      await window.QApi.post('/quiz/submit', {
        level,
        score,
        total,
        correctedMistakes: wrongAttempts
      });
    } catch {
      // Saved locally
    }
  }

  nextBtn?.addEventListener('click', () => {
    if (currentIndex < questions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  nextLevelBtn?.addEventListener('click', () => {
    const target = nextLevelBtn.dataset.targetLevel;
    if (target) loadLevel(target);
  });

  document.getElementById('quiz-retry-btn')?.addEventListener('click', () => loadLevel(level));

  document.querySelectorAll('.level-pill').forEach((pill) => {
    pill.addEventListener('click', () => loadLevel(pill.dataset.level));
  });

  const initialLevel = new URLSearchParams(window.location.search).get('level');
  loadLevel(LEVEL_ORDER.includes(initialLevel) ? initialLevel : 'beginner');
});
