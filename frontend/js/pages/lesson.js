document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || 'introduction';

  let lessons = window.QStore.DEFAULT_LESSONS;
  try {
    const res = await window.QApi.get('/lessons');
    if (Array.isArray(res.lessons) && res.lessons.length) {
      lessons = res.lessons;
    }
  } catch {
    // Fallback to local lessons
  }

  const idx = lessons.findIndex((l) => l.slug === slug);
  const lesson = idx >= 0 ? lessons[idx] : lessons[0];
  const prevLesson = idx > 0 ? lessons[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null;

  const metaEl = document.getElementById('lesson-meta');
  const titleEl = document.getElementById('lesson-title');
  const summaryEl = document.getElementById('lesson-summary');
  const bodyEl = document.getElementById('lesson-body');
  const takeawayEl = document.getElementById('lesson-takeaway');
  const statusPill = document.getElementById('lesson-status-pill');
  const completeBtn = document.getElementById('mark-complete-btn');
  const prevBtn = document.getElementById('prev-lesson-btn');
  const nextBtn = document.getElementById('next-lesson-btn');

  // Video & Audio Elements
  const ytIframe = document.getElementById('lesson-youtube-iframe');
  const ytLink = document.getElementById('lesson-youtube-link');
  const ytMeta = document.getElementById('lesson-youtube-meta');

  const audioPlayBtn = document.getElementById('audio-play-btn');
  const audioPrevBtn = document.getElementById('audio-prev-btn');
  const audioNextBtn = document.getElementById('audio-next-btn');
  const audioRestartBtn = document.getElementById('audio-restart-btn');
  const audioRateSelect = document.getElementById('audio-rate-select');
  const audioStatus = document.getElementById('audio-status');
  const audioProgressFill = document.getElementById('audio-progress-fill');
  const audioWave = document.getElementById('audio-wave');
  const audioStepsList = document.getElementById('audio-steps-list');
  const audioActiveStepTitle = document.getElementById('audio-active-step-title');
  const audioLiveText = document.getElementById('audio-live-text');
  const audioTranscript = document.getElementById('audio-transcript');

  // Diagram, Flowchart & Circuit Elements
  const diagramStage = document.getElementById('lesson-diagram-stage');
  const diagramCaption = document.getElementById('lesson-diagram-caption');
  const diagramTypeLabel = document.getElementById('diagram-type-label');
  const flowchartStage = document.getElementById('lesson-flowchart-stage');
  const circuitStage = document.getElementById('lesson-circuit-stage');
  const circuitCaption = document.getElementById('lesson-circuit-caption');
  const openInLabBtn = document.getElementById('open-in-lab-btn');

  if (metaEl) metaEl.textContent = `${lesson.category.toUpperCase()} · ${lesson.durationMin} MIN · VIDEO · AUDIO · DIAGRAM · CIRCUIT`;
  if (titleEl) titleEl.textContent = lesson.title;
  if (summaryEl) summaryEl.textContent = lesson.summary;
  if (takeawayEl) takeawayEl.textContent = lesson.takeaway;

  if (bodyEl) {
    bodyEl.innerHTML = (lesson.sections || [])
      .map((sec) => `<div><h3>${sec.heading}</h3><p>${sec.text}</p></div>`)
      .join('');
  }

  // Render YouTube Video Lesson
  const videoId = lesson.youtubeId || 'JhHMJCUmq28';
  if (ytIframe) {
    ytIframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`;
    ytIframe.title = lesson.youtubeTitle || lesson.title;
  }
  if (ytLink) {
    ytLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  }
  if (ytMeta) {
    const channel = lesson.youtubeChannel ? ` · ${lesson.youtubeChannel}` : '';
    ytMeta.textContent = `${lesson.youtubeTitle || lesson.title}${channel}`;
  }

  // Interactive Step-by-Step Simple English Audio Tutor
  const segments = Array.isArray(lesson.audioSegments) && lesson.audioSegments.length
    ? lesson.audioSegments
    : [{ title: '1. Simple Explanation', text: lesson.audioScript || `${lesson.title}. ${lesson.summary}` }];

  if (audioTranscript) {
    audioTranscript.innerHTML = segments
      .map((seg) => `<p style="margin-bottom:8px;"><strong>${seg.title}:</strong> ${seg.text}</p>`)
      .join('');
  }

  const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let speechState = 'idle'; // 'idle' | 'playing' | 'paused'
  let currentStepIdx = 0;
  let stepPauseTimer = null;
  let speechSessionId = 0;

  function pickNaturalEnglishVoice() {
    if (!hasSpeech) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const english = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
    if (!english.length) return null;
    const preferred = [
      /Natural/i,
      /Google US English/i,
      /Google UK English/i,
      /Samantha/i,
      /Daniel/i,
      /Karen/i,
      /Aria/i,
      /Jenny/i
    ];
    for (const pattern of preferred) {
      const match = english.find((v) => pattern.test(v.name));
      if (match) return match;
    }
    return english.find((v) => v.localService) || english[0];
  }

  if (hasSpeech && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      // Pre-warm voice list
      pickNaturalEnglishVoice();
    });
  }

  function renderStepUI() {
    const seg = segments[currentStepIdx] || segments[0];
    if (audioActiveStepTitle) audioActiveStepTitle.textContent = seg.title.toUpperCase();
    if (audioLiveText) audioLiveText.textContent = seg.text;
    if (audioStepsList) {
      audioStepsList.innerHTML = segments
        .map(
          (s, i) => `
            <button
              type="button"
              class="audio-step-btn ${i === currentStepIdx ? 'active' : ''}"
              data-audio-step="${i}"
              role="tab"
              aria-selected="${i === currentStepIdx ? 'true' : 'false'}"
            >${s.title}</button>
          `
        )
        .join('');

      audioStepsList.querySelectorAll('[data-audio-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetIdx = Number(btn.dataset.audioStep);
          currentStepIdx = targetIdx;
          if (hasSpeech) {
            speakStep(currentStepIdx);
          } else {
            renderStepUI();
            setAudioUI('idle', Math.round(((currentStepIdx + 1) / segments.length) * 100));
          }
        });
      });
    }
    if (audioPrevBtn) audioPrevBtn.disabled = currentStepIdx <= 0;
    if (audioNextBtn) audioNextBtn.disabled = currentStepIdx >= segments.length - 1;
  }

  function setAudioUI(mode, pctOverride) {
    speechState = mode;
    if (audioWave) audioWave.classList.toggle('playing', mode === 'playing');
    if (audioPlayBtn) {
      if (mode === 'playing') audioPlayBtn.textContent = '⏸ Pause';
      else if (mode === 'paused') audioPlayBtn.textContent = '▶ Resume';
      else audioPlayBtn.textContent = '▶ Listen';
    }
    if (audioStatus) {
      if (mode === 'playing') audioStatus.textContent = `STEP ${currentStepIdx + 1}/${segments.length}`;
      else if (mode === 'paused') audioStatus.textContent = `PAUSED · ${currentStepIdx + 1}/${segments.length}`;
      else if (!hasSpeech) audioStatus.textContent = 'TEXT GUIDE';
      else audioStatus.textContent = pctOverride >= 100 ? 'FINISHED' : 'READY';
    }
    if (audioProgressFill && typeof pctOverride === 'number') {
      audioProgressFill.style.width = `${Math.max(0, Math.min(100, pctOverride))}%`;
    }
  }

  function clearAudioTimers() {
    if (stepPauseTimer) {
      clearTimeout(stepPauseTimer);
      stepPauseTimer = null;
    }
  }

  function stopSpeech(resetToStart = true) {
    speechSessionId += 1;
    clearAudioTimers();
    if (hasSpeech) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel quirk
      }
    }
    if (resetToStart) {
      currentStepIdx = 0;
      renderStepUI();
      setAudioUI('idle', 0);
    }
  }

  function speakStep(stepIndex) {
    if (!hasSpeech) {
      window.QToast('Speech playback unavailable in this browser — step through the guide above.');
      return;
    }
    speechSessionId += 1;
    const session = speechSessionId;
    clearAudioTimers();
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }

    currentStepIdx = Math.max(0, Math.min(segments.length - 1, stepIndex));
    renderStepUI();

    const seg = segments[currentStepIdx];
    const rate = Number(audioRateSelect?.value || 0.95);
    const utter = new SpeechSynthesisUtterance(seg.text);
    const voice = pickNaturalEnglishVoice();
    if (voice) utter.voice = voice;
    utter.lang = 'en-US';
    utter.rate = rate;
    utter.pitch = 1.02;

    const basePct = Math.round((currentStepIdx / segments.length) * 100);
    const stepSpan = Math.round(100 / segments.length);
    setAudioUI('playing', Math.max(4, basePct));

    utter.onboundary = (ev) => {
      if (session !== speechSessionId) return;
      if (typeof ev.charIndex === 'number' && seg.text.length > 0) {
        const within = Math.round((ev.charIndex / seg.text.length) * stepSpan);
        if (audioProgressFill) {
          audioProgressFill.style.width = `${Math.min(99, basePct + within)}%`;
        }
      }
    };

    utter.onend = () => {
      if (session !== speechSessionId) return;
      if (currentStepIdx < segments.length - 1) {
        // Natural breathing pause between teaching points so it explains instead of rushing
        if (audioProgressFill) {
          audioProgressFill.style.width = `${Math.round(((currentStepIdx + 1) / segments.length) * 100)}%`;
        }
        stepPauseTimer = setTimeout(() => {
          if (session === speechSessionId) {
            speakStep(currentStepIdx + 1);
          }
        }, 420);
      } else {
        setAudioUI('idle', 100);
      }
    };

    utter.onerror = () => {
      if (session !== speechSessionId) return;
      setAudioUI('idle', basePct);
    };

    window.speechSynthesis.speak(utter);
  }

  renderStepUI();
  if (!hasSpeech && audioPlayBtn) {
    audioPlayBtn.disabled = true;
    setAudioUI('idle', 0);
  }

  audioPlayBtn?.addEventListener('click', () => {
    if (!hasSpeech) return;
    if (speechState === 'idle') {
      speakStep(currentStepIdx);
    } else if (speechState === 'playing') {
      clearAudioTimers();
      window.speechSynthesis.pause();
      setAudioUI('paused');
    } else if (speechState === 'paused') {
      window.speechSynthesis.resume();
      setAudioUI('playing');
    }
  });

  audioPrevBtn?.addEventListener('click', () => {
    if (currentStepIdx <= 0) return;
    currentStepIdx -= 1;
    if (hasSpeech && speechState !== 'idle') {
      speakStep(currentStepIdx);
    } else {
      renderStepUI();
      setAudioUI('idle', Math.round((currentStepIdx / segments.length) * 100));
    }
  });

  audioNextBtn?.addEventListener('click', () => {
    if (currentStepIdx >= segments.length - 1) return;
    currentStepIdx += 1;
    if (hasSpeech && speechState !== 'idle') {
      speakStep(currentStepIdx);
    } else {
      renderStepUI();
      setAudioUI('idle', Math.round((currentStepIdx / segments.length) * 100));
    }
  });

  audioRestartBtn?.addEventListener('click', () => {
    if (!hasSpeech) {
      currentStepIdx = 0;
      renderStepUI();
      return;
    }
    speakStep(0);
  });

  audioRateSelect?.addEventListener('change', () => {
    if (speechState === 'playing') {
      speakStep(currentStepIdx);
    }
  });

  window.addEventListener('beforeunload', () => stopSpeech(false));

  // Visual Concept Diagram Generator
  function renderConceptDiagram(diagram) {
    const type = diagram?.type || 'paradigm';
    const boxStyle = 'fill="rgba(16, 40, 82, 0.88)" stroke="#60a5fa" stroke-width="1.5" rx="10"';
    const boxMuted = 'fill="rgba(11, 27, 56, 0.9)" stroke="rgba(122,167,247,0.35)" stroke-width="1.2" rx="10"';
    const txtHead = 'fill="#f1f6ff" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" text-anchor="middle"';
    const txtSub = 'fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle"';
    const txtDim = 'fill="#a8c0e4" font-family="Plus Jakarta Sans, sans-serif" font-size="11" text-anchor="middle"';

    const svgs = {
      paradigm: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classical vs Quantum computing diagram">
          <rect x="20" y="22" width="280" height="140" ${boxMuted}/>
          <text x="160" y="48" ${txtHead}>Classical Processor</text>
          <rect x="52" y="68" width="54" height="36" rx="6" fill="#091a38" stroke="#7092c2"/>
          <text x="79" y="90" ${txtSub}>0 / 1</text>
          <path d="M112 86 H146" stroke="#7092c2" stroke-width="1.6"/>
          <rect x="150" y="68" width="60" height="36" rx="6" fill="#091a38" stroke="#7092c2"/>
          <text x="180" y="90" ${txtSub}>AND/OR</text>
          <path d="M214 86 H244" stroke="#7092c2" stroke-width="1.6"/>
          <text x="262" y="90" ${txtSub}>Bit</text>
          <text x="160" y="136" ${txtDim}>Deterministic switches · One path at a time</text>

          <path d="M312 92 H364" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="364,87 374,92 364,97" fill="#60a5fa"/>

          <rect x="380" y="22" width="280" height="140" ${boxStyle}/>
          <text x="520" y="48" ${txtHead}>Quantum Processor</text>
          <circle cx="430" cy="86" r="21" fill="#102b5b" stroke="#93c5fd" stroke-width="1.6"/>
          <text x="430" y="90" ${txtSub}>|ψ⟩</text>
          <path d="M454 86 Q485 56 515 86 T575 86" fill="none" stroke="#60a5fa" stroke-width="2"/>
          <circle cx="605" cy="86" r="21" fill="#102b5b" stroke="#34d399" stroke-width="1.6"/>
          <text x="605" y="90" ${txtSub}>M</text>
          <text x="520" y="136" ${txtDim}>Superposition + Wave Interference + Entanglement</text>
        </svg>`,
      compare: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bits vs Qubits comparison diagram">
          <rect x="24" y="24" width="290" height="136" ${boxMuted}/>
          <text x="169" y="50" ${txtHead}>Classical Bit (Discrete)</text>
          <circle cx="110" cy="96" r="22" fill="#0d234a" stroke="#7092c2" stroke-width="1.6"/>
          <text x="110" y="100" ${txtSub}>0</text>
          <text x="169" y="100" ${txtDim}>OR</text>
          <circle cx="228" cy="96" r="22" fill="#0d234a" stroke="#7092c2" stroke-width="1.6"/>
          <text x="228" y="100" ${txtSub}>1</text>
          <text x="169" y="140" ${txtDim}>Always exactly one state · Irreversible gates</text>

          <rect x="366" y="24" width="290" height="136" ${boxStyle}/>
          <text x="511" y="50" ${txtHead}>Quantum Qubit (Complex Amplitude)</text>
          <circle cx="445" cy="96" r="28" fill="none" stroke="#60a5fa" stroke-width="1.6"/>
          <ellipse cx="445" cy="96" rx="28" ry="10" fill="none" stroke="rgba(147,197,253,0.45)" stroke-dasharray="3 2"/>
          <line x1="445" y1="96" x2="462" y2="75" stroke="#93c5fd" stroke-width="2.2"/>
          <circle cx="462" cy="75" r="4" fill="#34d399"/>
          <text x="565" y="90" ${txtSub}>|ψ⟩ = α|0⟩ + β|1⟩</text>
          <text x="565" y="110" ${txtDim}>|α|² + |β|² = 1</text>
          <text x="511" y="140" ${txtDim}>Continuous phase · Reversible unitary U†U = I</text>
        </svg>`,
      bloch: `
        <svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bloch sphere diagram">
          <circle cx="210" cy="100" r="72" fill="rgba(16,40,82,0.55)" stroke="#60a5fa" stroke-width="1.6"/>
          <ellipse cx="210" cy="100" rx="72" ry="22" fill="none" stroke="rgba(147,197,253,0.5)" stroke-dasharray="4 3"/>
          <line x1="210" y1="20" x2="210" y2="180" stroke="rgba(168,192,228,0.45)" stroke-width="1.2"/>
          <line x1="130" y1="100" x2="290" y2="100" stroke="rgba(168,192,228,0.45)" stroke-width="1.2"/>
          <line x1="210" y1="100" x2="255" y2="56" stroke="#93c5fd" stroke-width="2.6"/>
          <circle cx="255" cy="56" r="5" fill="#34d399"/>
          <text x="210" y="15" ${txtSub}>|0⟩ (North Pole)</text>
          <text x="210" y="194" ${txtSub}>|1⟩ (South Pole)</text>
          <text x="315" y="104" ${txtSub}>|+⟩</text>
          <text x="268" y="49" ${txtSub}>|ψ⟩</text>

          <rect x="370" y="34" width="286" height="132" ${boxStyle}/>
          <text x="513" y="62" ${txtHead}>Bloch Sphere Coordinates</text>
          <text x="513" y="88" ${txtSub}>|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩</text>
          <text x="513" y="114" ${txtDim}>Polar angle θ controls P(0) vs P(1)</text>
          <text x="513" y="136" ${txtDim}>Azimuthal angle φ encodes relative phase</text>
        </svg>`,
      superposition: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Superposition wave interference diagram">
          <rect x="20" y="20" width="200" height="145" ${boxMuted}/>
          <text x="120" y="45" ${txtHead}>Input State</text>
          <circle cx="120" cy="95" r="24" fill="#0d234a" stroke="#60a5fa" stroke-width="1.6"/>
          <text x="120" y="99" ${txtSub}>|0⟩</text>
          <text x="120" y="144" ${txtDim}>P(0) = 100%</text>

          <path d="M226 92 H258" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="258,87 268,92 258,97" fill="#60a5fa"/>

          <rect x="272" y="20" width="146" height="145" ${boxStyle}/>
          <text x="345" y="45" ${txtHead}>Hadamard (H)</text>
          <rect x="315" y="68" width="60" height="44" rx="8" fill="#173d7a" stroke="#93c5fd" stroke-width="1.6"/>
          <text x="345" y="95" ${txtHead}>H</text>
          <text x="345" y="144" ${txtDim}>Splits amplitudes</text>

          <path d="M424 92 H456" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="456,87 466,92 456,97" fill="#60a5fa"/>

          <rect x="470" y="20" width="190" height="145" ${boxStyle}/>
          <text x="565" y="45" ${txtHead}>|+⟩ Superposition</text>
          <path d="M495 92 Q520 62 545 92 T595 92 T640 92" fill="none" stroke="#34d399" stroke-width="2.2"/>
          <text x="565" y="122" ${txtSub}>(|0⟩ + |1⟩) / √2</text>
          <text x="565" y="144" ${txtDim}>50% |0⟩ · 50% |1⟩</text>
        </svg>`,
      entanglement: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bell state entanglement diagram">
          <rect x="20" y="22" width="160" height="140" ${boxMuted}/>
          <text x="100" y="54" ${txtHead}>q[0] (H)</text>
          <text x="100" y="88" ${txtSub}>(|0⟩+|1⟩)/√2</text>
          <text x="100" y="126" ${txtHead}>q[1] (Init)</text>
          <text x="100" y="146" ${txtSub}>|0⟩</text>

          <path d="M186 92 H224" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="224,87 234,92 224,97" fill="#60a5fa"/>

          <rect x="238" y="22" width="190" height="140" ${boxStyle}/>
          <text x="333" y="48" ${txtHead}>Bell State |Φ⁺⟩</text>
          <circle cx="295" cy="96" r="24" fill="#102b5b" stroke="#93c5fd" stroke-width="1.8"/>
          <text x="295" y="100" ${txtSub}>q[0]</text>
          <path d="M319 96 C333 76, 333 116, 347 96" fill="none" stroke="#34d399" stroke-width="2.5"/>
          <circle cx="371" cy="96" r="24" fill="#102b5b" stroke="#93c5fd" stroke-width="1.8"/>
          <text x="371" y="100" ${txtSub}>q[1]</text>
          <text x="333" y="144" ${txtSub}>(|00⟩ + |11⟩) / √2</text>

          <path d="M434 92 H472" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="472,87 482,92 472,97" fill="#60a5fa"/>

          <rect x="486" y="22" width="174" height="140" ${boxStyle}/>
          <text x="573" y="52" ${txtHead}>Correlated Readout</text>
          <text x="573" y="88" ${txtSub}>|00⟩ : 50%</text>
          <text x="573" y="110" ${txtSub}>|11⟩ : 50%</text>
          <text x="573" y="138" ${txtDim}>|01⟩ and |10⟩ = 0%</text>
        </svg>`,
      measurement: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quantum measurement collapse diagram">
          <rect x="20" y="22" width="188" height="140" ${boxStyle}/>
          <text x="114" y="48" ${txtHead}>Pre-Measurement</text>
          <text x="114" y="84" ${txtSub}>|ψ⟩ = α|0⟩ + β|1⟩</text>
          <text x="114" y="114" ${txtDim}>Coherent amplitudes</text>
          <text x="114" y="136" ${txtDim}>Born rule: P = |amp|²</text>

          <path d="M214 92 H246" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="246,87 256,92 246,97" fill="#60a5fa"/>

          <rect x="260" y="44" width="110" height="96" ${boxStyle}/>
          <path d="M286 106 A29 29 0 0 1 344 106" fill="none" stroke="#93c5fd" stroke-width="2"/>
          <line x1="315" y1="106" x2="336" y2="74" stroke="#34d399" stroke-width="2.2"/>
          <text x="315" y="128" ${txtSub}>Measure Z</text>

          <path d="M376 92 H408" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="408,87 418,92 408,97" fill="#60a5fa"/>

          <rect x="422" y="22" width="238" height="140" ${boxStyle}/>
          <text x="541" y="48" ${txtHead}>1024-Shot Histogram</text>
          <rect x="466" y="72" width="130" height="16" rx="4" fill="rgba(122,167,247,0.18)"/>
          <rect x="466" y="72" width="96" height="16" rx="4" fill="#60a5fa"/>
          <text x="446" y="84" ${txtSub}>|0⟩</text>
          <text x="624" y="84" ${txtSub}>|α|²</text>
          <rect x="466" y="106" width="130" height="16" rx="4" fill="rgba(122,167,247,0.18)"/>
          <rect x="466" y="106" width="34" height="16" rx="4" fill="#93c5fd"/>
          <text x="446" y="118" ${txtSub}>|1⟩</text>
          <text x="624" y="118" ${txtSub}>|β|²</text>
          <text x="541" y="146" ${txtDim}>Single shot collapses to 0 or 1</text>
        </svg>`,
      gates: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quantum gate families diagram">
          <rect x="20" y="24" width="148" height="136" ${boxStyle}/>
          <text x="94" y="52" ${txtHead}>Pauli Gates</text>
          <text x="94" y="84" ${txtSub}>X : |0⟩ ↔ |1⟩</text>
          <text x="94" y="106" ${txtSub}>Z : |1⟩ → -|1⟩</text>
          <text x="94" y="128" ${txtSub}>Y : iXZ flip</text>

          <rect x="184" y="24" width="148" height="136" ${boxStyle}/>
          <text x="258" y="52" ${txtHead}>Hadamard (H)</text>
          <text x="258" y="88" ${txtSub}>|0⟩ → |+⟩</text>
          <text x="258" y="112" ${txtSub}>|1⟩ → |-⟩</text>
          <text x="258" y="138" ${txtDim}>Superposition</text>

          <rect x="348" y="24" width="148" height="136" ${boxStyle}/>
          <text x="422" y="52" ${txtHead}>Phase Gates</text>
          <text x="422" y="88" ${txtSub}>S : +90° (π/2)</text>
          <text x="422" y="112" ${txtSub}>T : +45° (π/4)</text>
          <text x="422" y="138" ${txtDim}>Z-axis twist</text>

          <rect x="512" y="24" width="148" height="136" ${boxStyle}/>
          <text x="586" y="52" ${txtHead}>Controlled (CX)</text>
          <text x="586" y="88" ${txtSub}>|10⟩ → |11⟩</text>
          <text x="586" y="112" ${txtSub}>|00⟩ → |00⟩</text>
          <text x="586" y="138" ${txtDim}>Entanglement</text>
        </svg>`,
      'circuit-flow': `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quantum circuit timeline anatomy">
          <rect x="20" y="24" width="140" height="136" ${boxMuted}/>
          <text x="90" y="54" ${txtHead}>1. Reset</text>
          <text x="90" y="92" ${txtSub}>q[0] = |0⟩</text>
          <text x="90" y="116" ${txtSub}>q[1] = |0⟩</text>
          <text x="90" y="142" ${txtDim}>Ground state</text>

          <path d="M166 92 H190" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="190,87 200,92 190,97" fill="#60a5fa"/>

          <rect x="204" y="24" width="268" height="136" ${boxStyle}/>
          <text x="338" y="52" ${txtHead}>2. Unitary Gate Layers (Time →)</text>
          <line x1="230" y1="84" x2="446" y2="84" stroke="rgba(147,197,253,0.45)" stroke-width="1.5"/>
          <line x1="230" y1="120" x2="446" y2="120" stroke="rgba(147,197,253,0.45)" stroke-width="1.5"/>
          <rect x="255" y="70" width="28" height="28" rx="6" fill="#173d7a" stroke="#93c5fd"/><text x="269" y="88" ${txtSub}>H</text>
          <rect x="312" y="70" width="28" height="28" rx="6" fill="#173d7a" stroke="#93c5fd"/><text x="326" y="88" ${txtSub}>Z</text>
          <circle cx="395" cy="84" r="5" fill="#93c5fd"/>
          <line x1="395" y1="84" x2="395" y2="120" stroke="#93c5fd" stroke-width="1.6"/>
          <circle cx="395" cy="120" r="11" fill="#173d7a" stroke="#93c5fd"/>
          <text x="395" y="124" ${txtSub}>+</text>

          <path d="M478 92 H502" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="502,87 512,92 502,97" fill="#60a5fa"/>

          <rect x="516" y="24" width="144" height="136" ${boxStyle}/>
          <text x="588" y="54" ${txtHead}>3. Readout</text>
          <rect x="556" y="74" width="64" height="36" rx="6" fill="#102b5b" stroke="#34d399"/>
          <text x="588" y="96" ${txtSub}>M → c</text>
          <text x="588" y="142" ${txtDim}>Classical bits</text>
        </svg>`,
      grover: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grover amplitude amplification diagram">
          <rect x="20" y="22" width="190" height="140" ${boxMuted}/>
          <text x="115" y="46" ${txtHead}>1. Equal Amplitudes</text>
          <rect x="50" y="90" width="24" height="40" fill="#60a5fa" rx="3"/>
          <rect x="84" y="90" width="24" height="40" fill="#60a5fa" rx="3"/>
          <rect x="118" y="90" width="24" height="40" fill="#34d399" rx="3"/>
          <rect x="152" y="90" width="24" height="40" fill="#60a5fa" rx="3"/>
          <text x="115" y="150" ${txtDim}>Target |10⟩ at 25%</text>

          <path d="M216 92 H238" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="238,87 248,92 238,97" fill="#60a5fa"/>

          <rect x="252" y="22" width="180" height="140" ${boxStyle}/>
          <text x="342" y="46" ${txtHead}>2. Oracle Phase Flip</text>
          <line x1="276" y1="100" x2="408" y2="100" stroke="rgba(168,192,228,0.45)"/>
          <rect x="282" y="68" width="22" height="32" fill="#60a5fa" rx="3"/>
          <rect x="314" y="68" width="22" height="32" fill="#60a5fa" rx="3"/>
          <rect x="346" y="100" width="22" height="34" fill="#f87171" rx="3"/>
          <rect x="378" y="68" width="22" height="32" fill="#60a5fa" rx="3"/>
          <text x="342" y="150" ${txtDim}>Marks target with -1</text>

          <path d="M438 92 H460" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="460,87 470,92 460,97" fill="#60a5fa"/>

          <rect x="474" y="22" width="186" height="140" ${boxStyle}/>
          <text x="567" y="46" ${txtHead}>3. Diffuser Boost</text>
          <rect x="502" y="118" width="22" height="12" fill="rgba(96,165,250,0.45)" rx="2"/>
          <rect x="534" y="118" width="22" height="12" fill="rgba(96,165,250,0.45)" rx="2"/>
          <rect x="566" y="56" width="22" height="74" fill="#34d399" rx="3"/>
          <rect x="598" y="118" width="22" height="12" fill="rgba(96,165,250,0.45)" rx="2"/>
          <text x="567" y="150" ${txtDim}>Target amplified → ~100%</text>
        </svg>`,
      applications: `
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quantum computing real-world applications diagram">
          <rect x="20" y="24" width="200" height="136" ${boxStyle}/>
          <text x="120" y="54" ${txtHead}>Chemistry & Materials</text>
          <circle cx="95" cy="96" r="14" fill="#173d7a" stroke="#93c5fd"/>
          <circle cx="145" cy="96" r="14" fill="#173d7a" stroke="#34d399"/>
          <line x1="109" y1="96" x2="131" y2="96" stroke="#93c5fd" stroke-width="2"/>
          <text x="120" y="138" ${txtDim}>Catalysts, batteries, drug molecules</text>

          <rect x="240" y="24" width="200" height="136" ${boxStyle}/>
          <text x="340" y="54" ${txtHead}>Post-Quantum Security</text>
          <rect x="312" y="78" width="56" height="36" rx="6" fill="#173d7a" stroke="#93c5fd"/>
          <text x="340" y="100" ${txtSub}>PQC</text>
          <text x="340" y="138" ${txtDim}>Lattice crypto defending vs Shor</text>

          <rect x="460" y="24" width="200" height="136" ${boxStyle}/>
          <text x="560" y="54" ${txtHead}>Optimization (QAOA)</text>
          <circle cx="530" cy="88" r="7" fill="#93c5fd"/>
          <circle cx="590" cy="84" r="7" fill="#34d399"/>
          <circle cx="560" cy="112" r="7" fill="#60a5fa"/>
          <line x1="530" y1="88" x2="590" y2="84" stroke="#60a5fa" stroke-width="1.5"/>
          <line x1="530" y1="88" x2="560" y2="112" stroke="#60a5fa" stroke-width="1.5"/>
          <line x1="590" y1="84" x2="560" y2="112" stroke="#60a5fa" stroke-width="1.5"/>
          <text x="560" y="138" ${txtDim}>Routing, grids & sampling</text>
        </svg>`
    };

    if (diagramTypeLabel) diagramTypeLabel.textContent = type.toUpperCase();
    if (diagramStage) diagramStage.innerHTML = svgs[type] || svgs.paradigm;
    if (diagramCaption) diagramCaption.textContent = diagram?.caption || '';
  }

  // Step-by-Step SVG Flowchart Generator
  function renderFlowchart(steps) {
    if (!flowchartStage) return;
    const list = Array.isArray(steps) && steps.length
      ? steps
      : [
          { label: 'Initialize', sub: '|0…0⟩' },
          { label: 'Transform', sub: 'Unitary gates' },
          { label: 'Interfere', sub: 'Relative phase' },
          { label: 'Measure', sub: 'Classical shots' }
        ];

    const stepW = 142;
    const gap = 24;
    const startX = 18;
    const totalW = startX * 2 + list.length * stepW + (list.length - 1) * gap;

    const nodes = list
      .map((step, i) => {
        const x = startX + i * (stepW + gap);
        const arrow =
          i < list.length - 1
            ? `<line x1="${x + stepW + 3}" y1="58" x2="${x + stepW + gap - 9}" y2="58" stroke="#60a5fa" stroke-width="2"/>
               <polygon points="${x + stepW + gap - 10},53 ${x + stepW + gap - 2},58 ${x + stepW + gap - 10},63" fill="#60a5fa"/>`
            : '';

        return `
          <rect x="${x}" y="18" width="${stepW}" height="80" rx="10" fill="rgba(16, 40, 82, 0.88)" stroke="#60a5fa" stroke-width="1.4"/>
          <text x="${x + 12}" y="35" fill="#82a8dc" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">0${i + 1}</text>
          <text x="${x + stepW / 2}" y="56" fill="#f1f6ff" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">${step.label}</text>
          <text x="${x + stepW / 2}" y="78" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="10.5" text-anchor="middle">${step.sub || ''}</text>
          ${arrow}
        `;
      })
      .join('');

    flowchartStage.innerHTML = `
      <svg viewBox="0 0 ${totalW} 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lesson step-by-step flowchart">
        ${nodes}
      </svg>
    `;
  }

  // Quantum Circuit Diagram SVG Generator
  function renderCircuitDiagram(circuit) {
    if (!circuitStage) return;
    const c = circuit && Array.isArray(circuit.gates)
      ? circuit
      : { qubits: 2, gates: [{ gate: 'H', target: 0 }, { gate: 'CX', control: 0, target: 1 }], caption: 'Default quantum circuit' };

    const qubits = Math.max(1, Number(c.qubits) || 1);
    const gates = c.gates;
    const rowH = 52;
    const topPad = 24;
    const leftPad = 68;
    const colW = 68;
    const cols = Math.max(1, gates.length);
    const width = Math.max(540, leftPad + cols * colW + 96);
    const height = topPad * 2 + (qubits - 1) * rowH + 20;

    const wires = Array.from({ length: qubits }, (_, q) => {
      const y = topPad + q * rowH + 10;
      return `
        <text x="16" y="${y + 4}" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">q[${q}]</text>
        <line x1="${leftPad - 8}" y1="${y}" x2="${width - 54}" y2="${y}" stroke="rgba(147, 197, 253, 0.45)" stroke-width="1.8"/>
        <rect x="${width - 52}" y="${y - 14}" width="32" height="28" rx="6" fill="rgba(16, 185, 129, 0.16)" stroke="#34d399" stroke-width="1.4"/>
        <text x="${width - 36}" y="${y + 4}" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">M</text>
      `;
    }).join('');

    const gateShapes = gates
      .map((g, i) => {
        const cx = leftPad + i * colW + colW / 2;
        if (g.gate === 'CX' && typeof g.control === 'number') {
          const cy = topPad + g.control * rowH + 10;
          const ty = topPad + g.target * rowH + 10;
          return `
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${ty}" stroke="#93c5fd" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="6" fill="#93c5fd"/>
            <circle cx="${cx}" cy="${ty}" r="13" fill="#0b1c3a" stroke="#60a5fa" stroke-width="2"/>
            <line x1="${cx - 7}" y1="${ty}" x2="${cx + 7}" y2="${ty}" stroke="#f1f6ff" stroke-width="1.8"/>
            <line x1="${cx}" y1="${ty - 7}" x2="${cx}" y2="${ty + 7}" stroke="#f1f6ff" stroke-width="1.8"/>
          `;
        }
        const ty = topPad + (g.target || 0) * rowH + 10;
        return `
          <rect x="${cx - 17}" y="${ty - 17}" width="34" height="34" rx="8" fill="#143269" stroke="#60a5fa" stroke-width="1.6"/>
          <text x="${cx}" y="${ty + 5}" fill="#f1f6ff" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">${g.gate}</text>
        `;
      })
      .join('');

    circuitStage.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quantum circuit diagram">
        ${wires}
        ${gateShapes}
      </svg>
    `;

    if (circuitCaption) {
      circuitCaption.textContent = c.caption || `${qubits}-qubit quantum circuit diagram`;
    }
    if (openInLabBtn) {
      const payload = encodeURIComponent(JSON.stringify({ qubits, gates }));
      openInLabBtn.href = `./lab.html?circuit=${payload}`;
    }
  }

  renderConceptDiagram(lesson.diagram);
  renderFlowchart(lesson.flowchart);
  renderCircuitDiagram(lesson.circuit);

  if (prevBtn) {
    if (prevLesson) {
      prevBtn.href = `./lesson.html?slug=${encodeURIComponent(prevLesson.slug)}`;
    } else {
      prevBtn.classList.add('hidden');
    }
  }

  if (nextBtn) {
    if (nextLesson) {
      nextBtn.href = `./lesson.html?slug=${encodeURIComponent(nextLesson.slug)}`;
    } else {
      nextBtn.textContent = 'Back to path →';
      nextBtn.href = './learn.html';
    }
  }

  function refreshCompletionUI() {
    const state = window.QStore.load();
    const isDone = (state.completedLessons || []).includes(lesson.slug);
    if (statusPill) {
      statusPill.textContent = isDone ? 'COMPLETED' : 'IN PROGRESS';
      statusPill.classList.toggle('success', isDone);
    }
    if (completeBtn) {
      completeBtn.textContent = isDone ? 'Lesson completed ✓' : 'Mark lesson complete ✓';
      completeBtn.disabled = isDone;
    }
  }

  refreshCompletionUI();

  completeBtn?.addEventListener('click', async () => {
    window.QStore.update((s) => {
      if (!s.completedLessons.includes(lesson.slug)) {
        s.completedLessons.push(lesson.slug);
        s.studyMinutes = (s.studyMinutes || 0) + (lesson.durationMin || 6);
        window.QStore.logActivity(s, 'lesson', `Completed ${lesson.title}`);
      }
    });

    try {
      await window.QApi.post('/progress/complete', { slug: lesson.slug });
    } catch {
      // Local progress still saved
    }

    refreshCompletionUI();
    window.QToast(`Completed "${lesson.shortTitle || lesson.title}"`);
  });
});
