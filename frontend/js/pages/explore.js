document.addEventListener('DOMContentLoaded', async () => {
  let concepts = [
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

  try {
    const res = await window.QApi.get('/content/explore');
    if (Array.isArray(res.concepts) && res.concepts.length) {
      concepts = res.concepts;
    }
  } catch {
    // Fallback to local concepts
  }

  let activeId = concepts[1]?.id || concepts[0].id;
  const listEl = document.getElementById('explore-concept-list');
  const sliderEl = document.getElementById('explore-slider');
  const angleValEl = document.getElementById('explore-angle-value');
  const stateVecEl = document.getElementById('explore-state-vector');
  const ring1 = document.getElementById('orbit-ring-1');
  const ring2 = document.getElementById('orbit-ring-2');
  const particleA = document.getElementById('particle-a');
  const particleB = document.getElementById('particle-b');

  function updateVisual(angleDeg) {
    const deg = Number(angleDeg) || 0;
    const half = Math.round(deg / 2);
    const rad = (deg * Math.PI) / 180;

    if (angleValEl) angleValEl.textContent = `${deg}°`;
    if (stateVecEl) stateVecEl.textContent = `cos(${half}°)|0⟩ + sin(${half}°)|1⟩`;

    if (ring1) ring1.setAttribute('transform', `rotate(${35 + deg * 0.3} 140 140)`);
    if (ring2) ring2.setAttribute('transform', `rotate(${-35 - deg * 0.3} 140 140)`);

    if (particleA) {
      particleA.setAttribute('cx', (140 + Math.cos(rad) * 86).toFixed(1));
      particleA.setAttribute('cy', (140 + Math.sin(rad) * 40).toFixed(1));
    }
    if (particleB) {
      particleB.setAttribute('cx', (140 - Math.cos(rad) * 86).toFixed(1));
      particleB.setAttribute('cy', (140 - Math.sin(rad) * 40).toFixed(1));
    }
  }

  function renderStage() {
    const c = concepts.find((item) => item.id === activeId) || concepts[0];
    document.getElementById('explore-core-symbol').textContent = c.symbol;
    document.getElementById('explore-concept-index').textContent = `QUANTUM CONCEPT / ${c.index}`;
    document.getElementById('explore-pill').textContent = c.pill;
    document.getElementById('explore-title').textContent = c.title;
    document.getElementById('explore-summary').textContent = c.summary;
    document.getElementById('explore-slider-label').textContent = c.sliderLabel;
    document.getElementById('explore-why').textContent = c.why;
    document.getElementById('explore-analogy').textContent = c.analogy;
    const understandId = c.id === 'interference' ? 'superposition' : c.id;
    document.getElementById('explore-lesson-link').href = `./lesson.html?slug=${encodeURIComponent(c.lessonSlug)}`;
    const uLink = document.getElementById('explore-understand-link');
    const pLink = document.getElementById('explore-pdf-link');
    if (uLink) uLink.href = `./understand.html?concept=${encodeURIComponent(understandId)}`;
    if (pLink) pLink.href = `./understand.html?concept=${encodeURIComponent(understandId)}&lens=resources`;

    listEl.innerHTML = concepts
      .map((item) => `
        <button type="button" class="concept-btn ${item.id === activeId ? 'active' : ''}" data-concept-id="${item.id}">
          <span class="concept-btn-left">
            <span class="concept-btn-num">${item.index}</span>
            <span>${item.title}</span>
          </span>
          <span aria-hidden="true">→</span>
        </button>
      `)
      .join('');

    listEl.querySelectorAll('[data-concept-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.conceptId;
        renderStage();
      });
    });
  }

  sliderEl?.addEventListener('input', (e) => updateVisual(e.target.value));
  renderStage();
  updateVisual(sliderEl?.value || 24);
});
