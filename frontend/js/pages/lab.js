document.addEventListener('DOMContentLoaded', () => {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const GATES_INFO = {
    H: { name: 'Hadamard', desc: 'Creates equal superposition (|+⟩ or |−⟩) from a basis state.' },
    X: { name: 'Pauli-X', desc: 'Quantum NOT gate flipping |0⟩ to |1⟩ and |1⟩ to |0⟩.' },
    Y: { name: 'Pauli-Y', desc: 'Rotates qubit state by π radians around the Y-axis (bit + phase flip).' },
    Z: { name: 'Pauli-Z', desc: 'Applies a −1 phase flip to |1⟩ while leaving |0⟩ unchanged.' },
    S: { name: 'Phase (S)', desc: 'Applies a 90° (π/2) Z-axis phase rotation (S² = Z).' },
    T: { name: 'T Gate (π/8)', desc: 'Applies a 45° (π/4) Z-axis phase rotation (T² = S).' },
    CX: { name: 'Controlled-X (CNOT)', desc: 'Flips target qubit when control qubit is |1⟩, creating entanglement.' }
  };

  const GUIDED_LABS = [
    {
      id: 'superposition',
      label: '1. Superposition',
      title: 'Lab 1: Create Equal Superposition (|+⟩)',
      goal: 'Turn a definite |0⟩ qubit into a 50/50 quantum superposition and verify with 1024 shots.',
      qubits: 1,
      gates: [{ gate: 'H', target: 0 }],
      steps: [
        {
          action: 'Set QUBITS to 1 in the left Configuration panel.',
          why: 'We only need one wire q[0], initialized cleanly at the North Pole |0⟩.',
          state: '|ψ₀⟩ = |0⟩  (100% |0⟩)',
          check: (qs) => qs >= 1
        },
        {
          action: 'In Gate Toolbox, click H, keep Target Qubit = q[0], and click "Add to q[0] +".',
          why: 'The Hadamard gate rotates |0⟩ by 90° onto the equator: equal amplitude for |0⟩ and |1⟩.',
          state: '|ψ₁⟩ = (|0⟩ + |1⟩)/√2  (~50% |0⟩, ~50% |1⟩)',
          check: (_qs, gs) => gs.some((g) => g.gate === 'H' && g.target === 0)
        },
        {
          action: 'Click "⚡ RUN CIRCUIT" and open the state vector below.',
          why: 'Observe how theoretical probabilities (0.50, 0.50) match the sampled shot bars (~512 each).',
          state: 'P(0)=50%, P(1)=50% (small statistical wiggle)',
          check: (_qs, gs, ran) => ran && gs.some((g) => g.gate === 'H' && g.target === 0)
        }
      ]
    },
    {
      id: 'qubit',
      label: '2. Phase (S & Z)',
      title: 'Lab 2: Hidden Phase with H → S → H',
      goal: 'See how a phase rotation (S) is invisible alone, yet changes probabilities after a second H gate.',
      qubits: 1,
      gates: [
        { gate: 'H', target: 0 },
        { gate: 'S', target: 0 },
        { gate: 'H', target: 0 }
      ],
      steps: [
        {
          action: 'Place H on q[0].',
          why: 'Creates the |+⟩ superposition so we have both |0⟩ and |1⟩ components.',
          state: '|ψ₁⟩ = (|0⟩ + |1⟩)/√2',
          check: (_qs, gs) => gs.length >= 1 && gs[0].gate === 'H' && gs[0].target === 0
        },
        {
          action: 'Place S on q[0] after H.',
          why: 'Rotates the relative phase φ by 90° (turns |+⟩ into |+i⟩). Probabilities stay 50/50!',
          state: '|ψ₂⟩ = (|0⟩ + i|1⟩)/√2  (look in state vector!)',
          check: (_qs, gs) => gs.length >= 2 && gs[1].gate === 'S' && gs[1].target === 0
        },
        {
          action: 'Place a second H on q[0] and click "⚡ RUN CIRCUIT".',
          why: 'H converts the invisible phase angle into measurable amplitudes: back to 50/50 with complex phase!',
          state: 'Try replacing S with Z to see 100% |1⟩!',
          check: (_qs, gs) =>
            gs.length >= 3 &&
            gs[0].gate === 'H' &&
            gs[1].gate === 'S' &&
            gs[2].gate === 'H'
        }
      ]
    },
    {
      id: 'quantum-gates',
      label: '3. Interference',
      title: 'Lab 3: Prove H·Z·H = X (Interference Flip)',
      goal: 'Combine superposition (H) and phase flip (Z) so |0⟩ cancels out completely and |1⟩ reaches 100%.',
      qubits: 1,
      gates: [
        { gate: 'H', target: 0 },
        { gate: 'Z', target: 0 },
        { gate: 'H', target: 0 }
      ],
      steps: [
        {
          action: 'Place H on q[0].',
          why: 'Splits |0⟩ into two equal positive waves: |0⟩ and |1⟩.',
          state: '|ψ₁⟩ = (|0⟩ + |1⟩)/√2',
          check: (_qs, gs) => gs.length >= 1 && gs[0].gate === 'H'
        },
        {
          action: 'Place Z on q[0].',
          why: 'Flips the sign of the |1⟩ wave from + to −, creating the |−⟩ state.',
          state: '|ψ₂⟩ = (|0⟩ − |1⟩)/√2  (still 50/50!)',
          check: (_qs, gs) => gs.length >= 2 && gs[1].gate === 'Z'
        },
        {
          action: 'Place another H on q[0] and click "⚡ RUN CIRCUIT".',
          why: 'Destructive interference erases |0⟩ (0%) and constructive interference reinforces |1⟩ (100%)!',
          state: 'Final: 100% |1⟩  (exact same as a single X gate!)',
          check: (_qs, gs) =>
            gs.length >= 3 &&
            gs[0].gate === 'H' &&
            gs[1].gate === 'Z' &&
            gs[2].gate === 'H'
        }
      ]
    },
    {
      id: 'measurement',
      label: '4. Biased Shots',
      title: 'Lab 4: Biased Probability with H → T → H',
      goal: 'Create an unequal ~85% / 15% probability split and compare 256 shots vs 4096 shots.',
      qubits: 1,
      gates: [
        { gate: 'H', target: 0 },
        { gate: 'T', target: 0 },
        { gate: 'H', target: 0 }
      ],
      steps: [
        {
          action: 'Add H on q[0].',
          why: 'Prepares |+⟩ on the Bloch equator.',
          state: '(|0⟩ + |1⟩)/√2',
          check: (_qs, gs) => gs.length >= 1 && gs[0].gate === 'H'
        },
        {
          action: 'Add T on q[0].',
          why: 'Applies a 45° (π/4) phase shift—halfway between nothing (I) and S.',
          state: '(|0⟩ + e^(iπ/4)|1⟩)/√2',
          check: (_qs, gs) => gs.length >= 2 && gs[1].gate === 'T'
        },
        {
          action: 'Add H on q[0], then switch Shots between 256 and 4096.',
          why: 'Theory predicts cos²(π/8) ≈ 85.4% |0⟩ and 14.6% |1⟩. Higher shots reduce random wobble!',
          state: 'P(0) ≈ 85.4%, P(1) ≈ 14.6%',
          check: (_qs, gs) =>
            gs.length >= 3 &&
            gs[0].gate === 'H' &&
            gs[1].gate === 'T' &&
            gs[2].gate === 'H'
        }
      ]
    },
    {
      id: 'entanglement',
      label: '5. Bell Pair',
      title: 'Lab 5: Entangle Two Qubits (|Φ⁺⟩ Bell State)',
      goal: 'Link q[0] and q[1] so they always match (only |00⟩ and |11⟩ appear—never |01⟩ or |10⟩).',
      qubits: 2,
      gates: [
        { gate: 'H', target: 0 },
        { gate: 'CX', control: 0, target: 1 }
      ],
      steps: [
        {
          action: 'Change QUBITS to 2 (or click "+ ADD QUBIT").',
          why: 'Entanglement requires at least two qubits: q[0] and q[1] starting at |00⟩.',
          state: '|ψ₀⟩ = |00⟩',
          check: (qs) => qs >= 2
        },
        {
          action: 'Select H, set Target = q[0], and click "Add to q[0] +".',
          why: 'Puts control qubit q[0] in 50/50 superposition. Still separable (not entangled yet!).',
          state: '|ψ₁⟩ = (|00⟩ + |10⟩)/√2',
          check: (qs, gs) => qs >= 2 && gs.some((g) => g.gate === 'H' && g.target === 0)
        },
        {
          action: 'Select CX, set Control = q[0], Target = q[1], and click Add.',
          why: 'Flips q[1] only when q[0] = 1, locking |00⟩ and |11⟩ into one inseparable state!',
          state: '|Φ⁺⟩ = (|00⟩ + |11⟩)/√2  (0% |01⟩, 0% |10⟩)',
          check: (_qs, gs) =>
            gs.some((g) => g.gate === 'H' && g.target === 0) &&
            gs.some((g) => g.gate === 'CX' && g.control === 0 && g.target === 1)
        }
      ]
    },
    {
      id: 'quantum-circuits',
      label: '6. 3-Qubit GHZ',
      title: 'Lab 6: Build a 3-Qubit GHZ State',
      goal: 'Extend the Bell pair to 3 wires so all three qubits collapse to 000 together or 111 together.',
      qubits: 3,
      gates: [
        { gate: 'H', target: 0 },
        { gate: 'CX', control: 0, target: 1 },
        { gate: 'CX', control: 1, target: 2 }
      ],
      steps: [
        {
          action: 'Set QUBITS to 3 so q[0], q[1], and q[2] are visible.',
          why: 'A 3-qubit circuit spans 2³ = 8 basis states (|000⟩ through |111⟩).',
          state: '|ψ₀⟩ = |000⟩',
          check: (qs) => qs >= 3
        },
        {
          action: 'Add H on q[0], then CX (Control q[0] → Target q[1]).',
          why: 'First creates a 2-qubit Bell pair between q[0] and q[1].',
          state: '|ψ₂⟩ = (|000⟩ + |110⟩)/√2',
          check: (_qs, gs) =>
            gs.some((g) => g.gate === 'H' && g.target === 0) &&
            gs.some((g) => g.gate === 'CX' && g.control === 0 && g.target === 1)
        },
        {
          action: 'Add CX (Control q[1] → Target q[2]) and click "⚡ RUN CIRCUIT".',
          why: 'Spreads entanglement to q[2]. Out of 8 states, ONLY |000⟩ (~50%) and |111⟩ (~50%) appear!',
          state: '|GHZ⟩ = (|000⟩ + |111⟩)/√2',
          check: (_qs, gs) =>
            gs.some((g) => g.gate === 'CX' && g.control === 1 && g.target === 2)
        }
      ]
    }
  ];

  let numQubits = 1;
  let shots = 1024;
  let selectedGate = 'H';
  let circuitGates = [{ id: 'g-1', gate: 'H', target: 0 }];
  let activeGuideId = GUIDED_LABS[0].id;
  let userClickedRun = false;
  let lastSimulation = null;

  try {
    const params = new URLSearchParams(window.location.search);
    const guideParam = params.get('guide');
    if (guideParam && GUIDED_LABS.some((g) => g.id === guideParam)) {
      activeGuideId = guideParam;
    }

    const circuitParam = params.get('circuit');
    if (circuitParam) {
      const parsed = JSON.parse(circuitParam);
      if (parsed && Array.isArray(parsed.gates)) {
        const qCount = Math.min(4, Math.max(1, Number(parsed.qubits) || 1));
        numQubits = qCount;
        circuitGates = parsed.gates.map((g, idx) => ({
          id: `g-preset-${idx}-${Date.now()}`,
          gate: String(g.gate || 'H'),
          target: Math.min(qCount - 1, Math.max(0, Number(g.target) || 0)),
          ...(typeof g.control === 'number'
            ? { control: Math.min(qCount - 1, Math.max(0, Number(g.control))) }
            : {})
        }));
      }
    }
  } catch {
    // Ignore malformed query param
  }

  const qubitListEl = document.getElementById('qubit-list');
  const configQubitsEl = document.getElementById('config-qubits');
  const configShotsEl = document.getElementById('config-shots');
  const wiresEl = document.getElementById('circuit-wires');
  const gateCountEl = document.getElementById('gate-count-label');
  const summaryEl = document.getElementById('circuit-summary-label');
  const targetSelect = document.getElementById('target-qubit-select');
  const controlWrap = document.getElementById('control-qubit-wrap');
  const controlSelect = document.getElementById('control-qubit-select');
  const addGateBtn = document.getElementById('add-gate-btn');
  const barsEl = document.getElementById('measurement-bars');
  const svEl = document.getElementById('statevector-output');
  const outputShotsPill = document.getElementById('output-shots-pill');
  const statusPill = document.getElementById('lab-status-pill');
  const insightTextEl = document.getElementById('lab-insight-text');
  const askMentorBtn = document.getElementById('lab-ask-mentor-btn');

  const guidePillsEl = document.getElementById('lab-guide-pills');
  const guideTitleEl = document.getElementById('guide-title');
  const guideGoalEl = document.getElementById('guide-goal');
  const guideStepsEl = document.getElementById('guide-steps-list');
  const guideProgressEl = document.getElementById('guide-progress-pill');

  function formatCircuitText() {
    if (!circuitGates.length) return `empty ${numQubits}-qubit circuit`;
    return `${numQubits}-qubit circuit: ` + circuitGates
      .map((g) => (g.gate === 'CX' ? `CX(q[${g.control}]->q[${g.target}])` : `${g.gate}(q[${g.target}])`))
      .join(' -> ');
  }

  function updateMentorLink() {
    if (!askMentorBtn) return;
    const topic = `Explain step-by-step what my ${formatCircuitText()} does, including the state vector after each gate and the expected measurement probabilities.`;
    askMentorBtn.href = `./mentor.html?mode=lab&topic=${encodeURIComponent(topic)}`;
  }

  function renderGuide() {
    const lab = GUIDED_LABS.find((l) => l.id === activeGuideId) || GUIDED_LABS[0];

    guidePillsEl.innerHTML = GUIDED_LABS.map(
      (l) => `
      <button type="button" class="filter-pill ${l.id === activeGuideId ? 'active' : ''}" data-guide-id="${esc(l.id)}">
        ${esc(l.label)}
      </button>`
    ).join('');

    guidePillsEl.querySelectorAll('[data-guide-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGuideId = btn.dataset.guideId;
        renderGuide();
      });
    });

    guideTitleEl.textContent = lab.title;
    guideGoalEl.textContent = lab.goal;

    let doneCount = 0;
    guideStepsEl.innerHTML = lab.steps
      .map((st, idx) => {
        const done = Boolean(st.check(numQubits, circuitGates, userClickedRun));
        if (done) doneCount += 1;
        return `
          <li class="guide-step-row ${done ? 'done' : ''}">
            <span class="guide-step-badge">${done ? '✓' : idx + 1}</span>
            <div class="guide-step-body">
              <div class="guide-step-action">${esc(st.action)}</div>
              <div class="guide-step-why">${esc(st.why)}</div>
              <div class="guide-step-state">${esc(st.state)}</div>
            </div>
          </li>`;
      })
      .join('');

    guideProgressEl.textContent =
      doneCount === lab.steps.length
        ? `ALL ${lab.steps.length} STEPS DONE ✓`
        : `STEP ${doneCount} OF ${lab.steps.length}`;
  }

  function describeResult(sim) {
    if (!sim || !Array.isArray(sim.results)) return 'Run the circuit to inspect what happened.';
    if (!circuitGates.length) {
      return `No gates placed yet, so all ${numQubits} qubit(s) remain in the ground state |${'0'.repeat(numQubits)}⟩ with 100% probability.`;
    }
    const active = sim.results.filter((r) => r.probability > 0.01).sort((a, b) => b.probability - a.probability);
    const sig = circuitGates.map((g) => (g.gate === 'CX' ? `CX${g.control}${g.target}` : `${g.gate}${g.target}`)).join(',');

    if (numQubits === 2 && sig === 'H0,CX01') {
      return 'Bell State |Φ⁺⟩ achieved! q[0] and q[1] are maximally entangled: measuring one immediately determines the other (~50% |00⟩, ~50% |11⟩, 0% |01⟩ and |10⟩).';
    }
    if (numQubits === 3 && sig === 'H0,CX01,CX12') {
      return '3-Qubit GHZ State achieved! All 3 qubits are locked together: out of 8 possible outcomes, only |000⟩ (~50%) and |111⟩ (~50%) can occur.';
    }
    if (sig === 'H0,H0') {
      return 'Quantum Interference! Two Hadamard gates in a row cancel the superposition constructively back to 100% |0⟩.';
    }
    if (sig === 'H0,Z0,H0') {
      return 'Phase-Flip Interference (H·Z·H = X)! Even though Z only flipped the sign of |1⟩, the second H turned that phase flip into a 100% bit flip to |1⟩.';
    }
    if (sig === 'H0,T0,H0') {
      return 'Biased Interference! The 45° T-gate phase shift caused partial interference, yielding ~85.4% |0⟩ and ~14.6% |1⟩.';
    }
    if (active.length === 1) {
      return `Deterministic outcome: every shot collapses to ${active[0].ket} (100% probability).`;
    }
    if (active.length === 2 && Math.abs(active[0].probability - 0.5) < 0.02) {
      return `Equal 50/50 superposition between ${active[0].ket} (${active[0].measuredPercent.toFixed(1)}%) and ${active[1].ket} (${active[1].measuredPercent.toFixed(1)}%). Remember: each shot picks just one outcome randomly.`;
    }
    return `${active.length} basis states have non-zero probability. Top outcomes: ${active
      .slice(0, 3)
      .map((r) => `${r.ket} (${(r.probability * 100).toFixed(1)}%)`)
      .join(', ')}.`;
  }

  function syncQubitSelectors() {
    const prevTarget = Number(targetSelect.value) || 0;
    const prevControl = Number(controlSelect.value) || 0;

    const options = Array.from({ length: numQubits }, (_, i) => `<option value="${i}">q[${i}]</option>`).join('');
    targetSelect.innerHTML = options;
    controlSelect.innerHTML = options;

    targetSelect.value = String(Math.min(prevTarget, numQubits - 1));
    if (numQubits > 1) {
      const nextCtrl =
        prevControl === Number(targetSelect.value)
          ? Number(targetSelect.value) === 0
            ? 1
            : 0
          : Math.min(prevControl, numQubits - 1);
      controlSelect.value = String(nextCtrl);
    }

    configQubitsEl.value = String(numQubits);
    addGateBtn.textContent = `Add to q[${targetSelect.value}] +`;
  }

  function renderQubitList() {
    qubitListEl.innerHTML = Array.from(
      { length: numQubits },
      (_, i) => `
      <div class="qubit-row-item">
        <span>q[${i}] |0⟩</span>
        ${numQubits > 1 ? `<button type="button" class="qubit-remove-btn" data-remove-qubit="${i}" title="Remove qubit">✕</button>` : ''}
      </div>`
    ).join('');

    qubitListEl.querySelectorAll('[data-remove-qubit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (numQubits <= 1) return;
        numQubits -= 1;
        circuitGates = circuitGates.filter(
          (g) => g.target < numQubits && (g.control === undefined || g.control < numQubits)
        );
        renderAll();
        runSimulation(false);
      });
    });
  }

  function renderWires() {
    wiresEl.innerHTML = Array.from({ length: numQubits }, (_, q) => {
      const wireGates = circuitGates
        .map((g, idx) => ({ ...g, idx }))
        .filter((g) => g.target === q || g.control === q);

      return `
        <div class="circuit-wire-row">
          <span class="wire-ket">q[${q}]</span>
          <div class="wire-track">
            ${wireGates
              .map((g) => {
                if (g.gate === 'CX' && g.control === q) {
                  return `<button type="button" class="wire-gate-chip control-dot" data-remove-gate="${g.idx}" title="Control q[${g.control}] → q[${g.target}] (click to remove)">●</button>`;
                }
                const label = g.gate === 'CX' ? `X (c:${g.control})` : g.gate;
                return `<button type="button" class="wire-gate-chip" data-remove-gate="${g.idx}" title="Click to remove ${esc(g.gate)}">${esc(label)}</button>`;
              })
              .join('')}
          </div>
          <span class="wire-measure">M</span>
        </div>`;
    }).join('');

    wiresEl.querySelectorAll('[data-remove-gate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeGate);
        circuitGates.splice(idx, 1);
        renderAll();
        runSimulation(false);
      });
    });

    gateCountEl.textContent = `${circuitGates.length} GATES`;
    summaryEl.textContent = `${numQubits} QUBITS · ${circuitGates.length} GATES`;
  }

  function renderToolbox() {
    const info = GATES_INFO[selectedGate] || GATES_INFO.H;
    document.getElementById('selected-gate-badge').textContent = selectedGate;
    document.getElementById('selected-gate-name').textContent = info.name;
    document.getElementById('selected-gate-desc').textContent = info.desc;

    document.querySelectorAll('#gate-palette .gate-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.gate === selectedGate);
    });

    const isCX = selectedGate === 'CX';
    controlWrap.classList.toggle('hidden', !isCX || numQubits < 2);
  }

  function renderOutput(sim) {
    lastSimulation = sim;
    outputShotsPill.textContent = `${sim.shots} SHOTS`;
    barsEl.innerHTML = sim.results
      .map(
        (row) => `
        <div class="bar-row">
          <span>${esc(row.ket)}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${row.measuredPercent}%"></div>
          </div>
          <span>${row.measuredPercent.toFixed(0)}%</span>
          <span style="color: var(--text-muted); text-align:right;">${row.count}</span>
        </div>`
      )
      .join('');

    if (insightTextEl) {
      insightTextEl.textContent = describeResult(sim);
    }

    svEl.innerHTML = `
      <div><strong>State Vector:</strong> ${esc(sim.stateVectorString)}</div>
      <div>${sim.results.map((r) => `${esc(r.ket)}: amp=${esc(r.amplitude)}, P=${(r.probability * 100).toFixed(1)}%`).join(' &nbsp;|&nbsp; ')}</div>
    `;
  }

  async function runSimulation(recordActivity = true) {
    if (recordActivity) userClickedRun = true;
    if (statusPill) statusPill.textContent = 'SIMULATING...';
    try {
      const res = await window.QApi.post('/simulator/run', {
        qubits: numQubits,
        shots,
        gates: circuitGates
      });
      if (res.simulation) {
        renderOutput(res.simulation);
        if (recordActivity) {
          window.QStore.update((s) => {
            s.simulationsCount = (s.simulationsCount || 0) + 1;
            window.QStore.logActivity(
              s,
              'simulation',
              `Ran ${numQubits}-qubit circuit (${circuitGates.length} gates, ${shots} shots)`
            );
          });
          window.QToast('Circuit simulated');
        }
      }
    } catch (err) {
      window.QToast(`Simulation error: ${err.message}`);
    } finally {
      if (statusPill) statusPill.textContent = 'SIMULATOR READY';
      renderGuide();
    }
  }

  function renderAll() {
    syncQubitSelectors();
    renderQubitList();
    renderWires();
    renderToolbox();
    renderGuide();
    updateMentorLink();
  }

  document.getElementById('guide-start-fresh-btn')?.addEventListener('click', () => {
    const lab = GUIDED_LABS.find((l) => l.id === activeGuideId) || GUIDED_LABS[0];
    numQubits = lab.qubits;
    circuitGates = [];
    userClickedRun = false;
    renderAll();
    runSimulation(false);
    window.QToast(`Ready to build "${lab.label}" step by step`);
  });

  document.getElementById('guide-next-step-btn')?.addEventListener('click', () => {
    const lab = GUIDED_LABS.find((l) => l.id === activeGuideId) || GUIDED_LABS[0];
    if (numQubits < lab.qubits) {
      numQubits = lab.qubits;
      renderAll();
      runSimulation(false);
      window.QToast(`Set qubits to ${lab.qubits}`);
      return;
    }
    const nextIdx = circuitGates.length;
    if (nextIdx < lab.gates.length) {
      const g = lab.gates[nextIdx];
      circuitGates.push({
        id: `g-guide-${Date.now()}`,
        gate: g.gate,
        target: g.target,
        ...(typeof g.control === 'number' ? { control: g.control } : {})
      });
      renderAll();
      runSimulation(false);
      window.QToast(`Added ${g.gate} on q[${g.target}]`);
    } else {
      runSimulation(true);
    }
  });

  document.getElementById('guide-load-all-btn')?.addEventListener('click', () => {
    const lab = GUIDED_LABS.find((l) => l.id === activeGuideId) || GUIDED_LABS[0];
    numQubits = lab.qubits;
    circuitGates = lab.gates.map((g, idx) => ({
      id: `g-lab-${idx}-${Date.now()}`,
      gate: g.gate,
      target: g.target,
      ...(typeof g.control === 'number' ? { control: g.control } : {})
    }));
    renderAll();
    runSimulation(true);
  });

  function addQubit() {
    if (numQubits >= 4) {
      window.QToast('Maximum 4 qubits in Lab workspace');
      return;
    }
    numQubits += 1;
    renderAll();
    runSimulation(false);
  }

  document.getElementById('add-qubit-btn')?.addEventListener('click', addQubit);
  document.getElementById('add-qubit-icon-btn')?.addEventListener('click', addQubit);

  configQubitsEl?.addEventListener('change', (e) => {
    numQubits = Number(e.target.value);
    circuitGates = circuitGates.filter(
      (g) => g.target < numQubits && (g.control === undefined || g.control < numQubits)
    );
    renderAll();
    runSimulation(false);
  });

  configShotsEl?.addEventListener('change', (e) => {
    shots = Number(e.target.value);
    runSimulation(false);
  });

  document.querySelectorAll('#gate-palette .gate-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGate = btn.dataset.gate;
      if (selectedGate === 'CX' && numQubits < 2) {
        numQubits = 2;
      }
      renderAll();
    });
  });

  targetSelect?.addEventListener('change', () => {
    addGateBtn.textContent = `Add to q[${targetSelect.value}] +`;
  });

  addGateBtn?.addEventListener('click', () => {
    const target = Number(targetSelect.value) || 0;
    if (selectedGate === 'CX') {
      if (numQubits < 2) numQubits = 2;
      const control = Number(controlSelect.value) || 0;
      if (control === target) {
        window.QToast('Control and target qubits must be different');
        return;
      }
      circuitGates.push({ id: `g-${Date.now()}`, gate: 'CX', control, target });
    } else {
      circuitGates.push({ id: `g-${Date.now()}`, gate: selectedGate, target });
    }
    renderAll();
    runSimulation(false);
  });

  document.getElementById('clear-circuit-btn')?.addEventListener('click', () => {
    circuitGates = [];
    userClickedRun = false;
    renderAll();
    runSimulation(false);
    window.QToast('Circuit cleared');
  });

  document.getElementById('run-circuit-btn')?.addEventListener('click', () => runSimulation(true));

  renderAll();
  runSimulation(false);
  void lastSimulation;
});
