document.addEventListener('DOMContentLoaded', async () => {
  const MODE_LABELS = {
    beginner: 'MODE: BEGINNER · WRITTEN + VOICE',
    advanced: 'MODE: DETAILED · FORMULAS & VOICE',
    notes: 'MODE: STUDY NOTES · WRITTEN + VOICE',
    exam: 'MODE: EXAM PREP · 2/5/10-MARK & VOICE',
    lab: 'MODE: LAB COACH · STEP-BY-STEP & VOICE'
  };

  const messagesEl = document.getElementById('mentor-messages');
  const formEl = document.getElementById('mentor-form');
  const inputEl = document.getElementById('mentor-input');
  const sendBtn = document.getElementById('mentor-send-btn');
  const clearBtn = document.getElementById('clear-mentor-btn');
  const historyListEl = document.getElementById('mentor-history-list');
  const historyCountEl = document.getElementById('mentor-history-count');
  const activeModeLabelEl = document.getElementById('mentor-active-mode-label');
  const statusPillEl = document.getElementById('mentor-gateway-pill');
  const voiceSelectEl = document.getElementById('mentor-voice-select');
  const autoSpeakEl = document.getElementById('mentor-autospeak');

  const storedPrefs = JSON.parse(localStorage.getItem('q_mentor_voice_prefs') || '{}');
  if (voiceSelectEl && storedPrefs.voice) voiceSelectEl.value = storedPrefs.voice;
  if (autoSpeakEl && typeof storedPrefs.autoSpeak === 'boolean') autoSpeakEl.checked = storedPrefs.autoSpeak;

  function saveVoicePrefs() {
    localStorage.setItem(
      'q_mentor_voice_prefs',
      JSON.stringify({
        voice: voiceSelectEl ? voiceSelectEl.value : 'Kore',
        autoSpeak: autoSpeakEl ? autoSpeakEl.checked : true
      })
    );
  }

  voiceSelectEl?.addEventListener('change', () => {
    saveVoicePrefs();
    // Clear cached audio URLs if voice changes so next play uses new voice
    audioCache.clear();
  });
  autoSpeakEl?.addEventListener('change', saveVoicePrefs);

  let thread = window.QStore.load().mentorMessages || [];
  let mode = 'beginner';
  let isThinking = false;

  // Voice playback state
  const audioCache = new Map(); // key: `${idx}:${voice}` -> { url, mimeType }
  let activeAudio = null;
  let activeEngine = null; // 'gemini' | 'browser' | null
  let activeBrowserPaused = false;
  let playingIdx = null;
  let loadingIdx = null;
  let playbackRate = 1;
  let voiceErrors = new Map(); // idx -> string
  let openTranscripts = new Set();

  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function formatInlineMarkdown(text) {
    let out = esc(text);
    out = out.replace(/`([^`]+)`/g, '<code class="m-code">$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    return out;
  }

  function renderMarkdown(raw) {
    const src = String(raw || '');
    const parts = src.split(/(```[\s\S]*?```)/g);
    return parts
      .map((part) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_-]*\n/, '');
          return `<pre class="m-pre"><code>${esc(inner)}</code></pre>`;
        }

        const lines = part.split('\n');
        let html = '';
        let listType = null;

        const closeList = () => {
          if (listType) {
            html += `</${listType}>`;
            listType = null;
          }
        };

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) {
            closeList();
            continue;
          }

          if (/^#{1,3}\s+/.test(line)) {
            closeList();
            const heading = line.replace(/^#{1,3}\s+/, '');
            html += `<h4 class="m-heading">${formatInlineMarkdown(heading)}</h4>`;
            continue;
          }

          if (/^[-*]\s+/.test(line)) {
            if (listType !== 'ul') {
              closeList();
              html += '<ul class="m-list">';
              listType = 'ul';
            }
            html += `<li>${formatInlineMarkdown(line.replace(/^[-*]\s+/, ''))}</li>`;
            continue;
          }

          if (/^\d+\.\s+/.test(line)) {
            if (listType !== 'ol') {
              closeList();
              html += '<ol class="m-list m-olist">';
              listType = 'ol';
            }
            html += `<li>${formatInlineMarkdown(line.replace(/^\d+\.\s+/, ''))}</li>`;
            continue;
          }

          closeList();
          html += `<p class="m-para">${formatInlineMarkdown(line)}</p>`;
        }

        closeList();
        return html;
      })
      .join('');
  }

  function setMode(nextMode) {
    mode = MODE_LABELS[nextMode] ? nextMode : 'beginner';
    const radio = document.querySelector(`input[name="mentor-mode"][value="${mode}"]`);
    if (radio) radio.checked = true;
    if (activeModeLabelEl) activeModeLabelEl.textContent = MODE_LABELS[mode];
  }

  function toSpokenText(rawText) {
    return String(rawText || '')
      .replace(/```[\s\S]*?```/g, ' Check the diagram shown in the written notes. ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\|Φ⁺⟩|\|Phi\+>/g, 'the Bell state phi plus')
      .replace(/\|Φ⁻⟩|\|Phi->/g, 'the Bell state phi minus')
      .replace(/\|Ψ⁺⟩|\|Psi\+>/g, 'the Bell state psi plus')
      .replace(/\|Ψ⁻⟩|\|Psi->/g, 'the Bell state psi minus')
      .replace(/\|00⟩/g, 'state zero zero')
      .replace(/\|01⟩/g, 'state zero one')
      .replace(/\|10⟩/g, 'state one zero')
      .replace(/\|11⟩/g, 'state one one')
      .replace(/\|0⟩/g, 'ket zero')
      .replace(/\|1⟩/g, 'ket one')
      .replace(/\|\+⟩/g, 'the plus state')
      .replace(/\|−⟩|\|-⟩/g, 'the minus state')
      .replace(/\|ψ⟩/g, 'psi')
      .replace(/√2/g, 'square root of two')
      .replace(/⊗/g, ' tensor product ')
      .replace(/†/g, ' dagger ')
      .replace(/→/g, ' becomes ')
      .replace(/≈/g, ' is approximately ')
      .replace(/[#*_>-]{1,}/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pickEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => /^en(-|_)(US|GB|IN)/i.test(v.lang) && /natural|google|samantha|aria|jenny|zira/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null
    );
  }

  function stopAudio() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    activeEngine = null;
    activeBrowserPaused = false;
    playingIdx = null;
    updateVoiceControlsDOM();
  }

  function base64ToBlobUrl(base64, mimeType) {
    const byteChars = atob(base64);
    const byteNumbers = new Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
      byteNumbers[i] = byteChars.charCodeAt(i);
    }
    const blob = new Blob([new Uint8Array(byteNumbers)], { type: mimeType || 'audio/wav' });
    return URL.createObjectURL(blob);
  }

  function updateVoiceControlsDOM() {
    messagesEl.querySelectorAll('[data-voice-bar]').forEach((bar) => {
      const idx = Number(bar.dataset.voiceBar);
      const playBtn = bar.querySelector('[data-voice-play]');
      const stopBtn = bar.querySelector('[data-voice-stop]');
      const statusEl = bar.querySelector('[data-voice-status]');
      const speedBtn = bar.querySelector('[data-voice-speed]');
      const errEl = bar.querySelector('[data-voice-error]');

      const isLoading = loadingIdx === idx;
      const isGeminiActive = playingIdx === idx && activeEngine === 'gemini' && activeAudio;
      const isBrowserActive = playingIdx === idx && activeEngine === 'browser';
      const isActive = isGeminiActive || isBrowserActive;
      const isPaused = isGeminiActive ? activeAudio.paused : isBrowserActive ? activeBrowserPaused : false;
      const errMsg = voiceErrors.get(idx) || '';

      if (playBtn) {
        playBtn.disabled = isLoading;
        if (isLoading) {
          playBtn.textContent = 'Generating voice...';
        } else if (isActive && !isPaused) {
          playBtn.textContent = '⏸ Pause voice';
        } else if (isActive && isPaused) {
          playBtn.textContent = '▶ Resume voice';
        } else {
          playBtn.textContent = '🔊 Listen to explanation';
        }
        playBtn.classList.toggle('is-playing', Boolean(isActive && !isPaused));
      }
      if (stopBtn) {
        stopBtn.classList.toggle('hidden', !isActive);
      }
      if (statusEl) {
        if (isLoading) statusEl.textContent = 'PREPARING AUDIO...';
        else if (isBrowserActive && !isPaused) statusEl.textContent = 'PLAYING · BROWSER VOICE';
        else if (isGeminiActive && !isPaused) statusEl.textContent = `PLAYING · ${(voiceSelectEl?.value || 'Kore').toUpperCase()}`;
        else if (isActive && isPaused) statusEl.textContent = 'PAUSED';
        else statusEl.textContent = 'VOICE + WRITTEN';
      }
      if (speedBtn) {
        speedBtn.textContent = `${playbackRate}x`;
      }
      if (errEl) {
        errEl.textContent = errMsg;
        errEl.classList.toggle('hidden', !errMsg);
      }
    });
  }

  function playBrowserVoice(idx, rawText, noticeMsg = '') {
    if (!('speechSynthesis' in window)) {
      voiceErrors.set(idx, noticeMsg || 'Your browser does not support built-in speech playback. Add GEMINI_API_KEY in .env for server audio.');
      updateVoiceControlsDOM();
      return;
    }

    const spoken = toSpokenText(rawText);
    if (!spoken) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(spoken);
    utter.lang = 'en-US';
    utter.rate = playbackRate;
    utter.pitch = 1;
    const chosenVoice = pickEnglishVoice();
    if (chosenVoice) utter.voice = chosenVoice;

    activeEngine = 'browser';
    activeBrowserPaused = false;
    playingIdx = idx;

    if (noticeMsg) {
      voiceErrors.set(idx, noticeMsg);
    }

    utter.onend = () => {
      if (playingIdx === idx && activeEngine === 'browser') {
        playingIdx = null;
        activeEngine = null;
        activeBrowserPaused = false;
        updateVoiceControlsDOM();
      }
    };
    utter.onerror = () => {
      if (playingIdx === idx && activeEngine === 'browser') {
        playingIdx = null;
        activeEngine = null;
        activeBrowserPaused = false;
        voiceErrors.set(idx, 'Browser voice could not start. Click "Listen to explanation" again.');
        updateVoiceControlsDOM();
      }
    };

    window.speechSynthesis.speak(utter);
    updateVoiceControlsDOM();
  }

  async function playVoiceForIndex(idx) {
    const msg = thread[idx];
    if (!msg || msg.role !== 'assistant' || msg.isError) return;

    // Toggle pause/resume on same active audio
    if (playingIdx === idx && activeEngine === 'gemini' && activeAudio) {
      if (activeAudio.paused) {
        activeAudio.play().catch(() => {});
      } else {
        activeAudio.pause();
      }
      updateVoiceControlsDOM();
      return;
    }
    if (playingIdx === idx && activeEngine === 'browser' && 'speechSynthesis' in window) {
      if (activeBrowserPaused) {
        window.speechSynthesis.resume();
        activeBrowserPaused = false;
      } else {
        window.speechSynthesis.pause();
        activeBrowserPaused = true;
      }
      updateVoiceControlsDOM();
      return;
    }

    stopAudio();
    voiceErrors.delete(idx);

    const voice = voiceSelectEl?.value || 'Kore';
    if (voice === 'browser') {
      playBrowserVoice(idx, msg.voiceScript || msg.text);
      return;
    }

    const cacheKey = `${idx}:${voice}`;
    let cached = audioCache.get(cacheKey);

    if (!cached) {
      loadingIdx = idx;
      updateVoiceControlsDOM();
      try {
        const res = await window.QApi.post('/mentor/speak', {
          text: msg.voiceScript || msg.text,
          voice,
          mode: msg.mode || mode
        });
        if (!res.audioBase64) {
          throw new Error('No audio data returned.');
        }
        const url = base64ToBlobUrl(res.audioBase64, res.mimeType || 'audio/wav');
        cached = { url, mimeType: res.mimeType || 'audio/wav' };
        audioCache.set(cacheKey, cached);
        if (res.voiceScript && !msg.voiceScript) {
          msg.voiceScript = res.voiceScript;
        }
      } catch (err) {
        loadingIdx = null;
        const msgText = String(err?.message || 'Could not generate voice explanation.');
        const isLocalKeyMissing = /GEMINI_API_KEY|not configured|Failed to fetch|NetworkError/i.test(msgText);
        if (isLocalKeyMissing) {
          playBrowserVoice(
            idx,
            msg.voiceScript || msg.text,
            'Using built-in browser voice locally. Add GEMINI_API_KEY to your .env file and restart for studio voice.'
          );
          return;
        }
        voiceErrors.set(idx, msgText);
        updateVoiceControlsDOM();
        return;
      }
      loadingIdx = null;
    }

    const audio = new Audio(cached.url);
    audio.playbackRate = playbackRate;
    activeAudio = audio;
    activeEngine = 'gemini';
    playingIdx = idx;

    audio.addEventListener('ended', () => {
      if (playingIdx === idx && activeEngine === 'gemini') {
        playingIdx = null;
        activeAudio = null;
        activeEngine = null;
        updateVoiceControlsDOM();
      }
    });
    audio.addEventListener('pause', updateVoiceControlsDOM);
    audio.addEventListener('play', updateVoiceControlsDOM);

    updateVoiceControlsDOM();
    try {
      await audio.play();
    } catch {
      voiceErrors.set(idx, 'Click "Listen to explanation" to start playback.');
      updateVoiceControlsDOM();
    }
  }

  try {
    const res = await window.QApi.get('/mentor/history');
    if (Array.isArray(res.messages) && res.messages.length) {
      thread = res.messages.flatMap((m) => [
        { role: 'user', text: m.question, timestamp: m.createdAt },
        {
          role: 'assistant',
          text: m.answer,
          voiceScript: m.voiceScript || '',
          mode: m.mode || 'beginner',
          timestamp: m.createdAt
        }
      ]);
      window.QStore.update((s) => {
        s.mentorMessages = thread;
      });
    }
  } catch {
    // Use local cached thread if offline
  }

  function guessTopic(text) {
    const t = String(text || '').toLowerCase();
    if (t.includes('entangle') || t.includes('bell')) return 'Quantum states';
    if (t.includes('gate') || t.includes('circuit') || t.includes('hadamard') || t.includes('cnot')) return 'Operations';
    if (t.includes('grover') || t.includes('shor') || t.includes('algorithm')) return 'Algorithms';
    if (t.includes('bloch') || t.includes('superposition') || t.includes('qubit')) return 'Foundations';
    return 'Foundations';
  }

  async function saveReplyToNotes(idx) {
    const msg = thread[idx];
    if (!msg || msg.role !== 'assistant') return;
    const prevQ = idx > 0 && thread[idx - 1]?.role === 'user' ? thread[idx - 1].text : 'Quantum Mentor Study Note';
    const title = prevQ.length > 62 ? `${prevQ.slice(0, 62)}…` : prevQ;
    const topic = guessTopic(`${prevQ} ${msg.text}`);

    try {
      await window.QApi.post('/notes', {
        title,
        topic,
        body: msg.text,
        sourceUrl: ''
      });
      window.QToast('Saved to My Notes!');
    } catch (err) {
      window.QToast(`Could not save note: ${err.message}`);
    }
  }

  function render() {
    const userQuestions = thread.filter((m) => m.role === 'user');
    if (historyCountEl) historyCountEl.textContent = String(userQuestions.length);

    if (historyListEl) {
      historyListEl.innerHTML = userQuestions.length
        ? userQuestions
            .slice(-6)
            .reverse()
            .map((q) => `<li class="mentor-history-item" title="${esc(q.text)}" data-replay-q="${esc(q.text)}">${esc(q.text)}</li>`)
            .join('')
        : `<li class="helper-caption">No questions asked yet.</li>`;

      historyListEl.querySelectorAll('[data-replay-q]').forEach((li) => {
        li.addEventListener('click', () => {
          if (inputEl) {
            inputEl.value = li.dataset.replayQ || '';
            inputEl.focus();
          }
        });
      });
    }

    if (!thread.length && !isThinking) {
      messagesEl.innerHTML = `
        <div class="mentor-msg assistant">
          <div class="mentor-msg-head">
            <span>AI QUANTUM MENTOR · WRITTEN + VOICE</span>
            <span>READY</span>
          </div>
          <div class="mentor-msg-body">
            <p class="m-para">Welcome! Pick a <strong>Study Mode</strong> on the right or tap a quick prompt below. Every answer gives you <strong>both</strong> a clear written guide and a warm <strong>voice explanation</strong>:</p>
            <ul class="m-list">
              <li>Understand any topic with <strong>analogies, formulas, features &amp; worked examples</strong></li>
              <li>Listen to a <strong>simple spoken explanation</strong> using natural teacher voice</li>
              <li>Generate clean <strong>structured revision notes</strong> ready for My Notes</li>
              <li>Prepare <strong>2-mark, 5-mark &amp; 10-mark exam answers</strong> or walk through Quantum Lab</li>
            </ul>
          </div>
        </div>`;
      return;
    }

    const itemsHtml = thread
      .map((msg, idx) => {
        const timeStr = msg.timestamp
          ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : '';
        if (msg.role === 'user') {
          return `
            <div class="mentor-msg user">
              <div class="mentor-msg-head">
                <span>YOU</span>
                <span>${esc(timeStr)}</span>
              </div>
              <div class="mentor-msg-body">${esc(msg.text)}</div>
            </div>`;
        }

        const isErr = Boolean(msg.isError);
        const hasTranscript = Boolean(msg.voiceScript && msg.voiceScript.trim());
        const showTranscript = openTranscripts.has(idx);

        return `
          <div class="mentor-msg assistant ${isErr ? 'is-error' : ''}">
            <div class="mentor-msg-head">
              <span>AI QUANTUM MENTOR${msg.mode ? ` · ${esc(msg.mode.toUpperCase())}` : ''}</span>
              <span>${esc(timeStr)}</span>
            </div>
            <div class="mentor-msg-body">${isErr ? esc(msg.text) : renderMarkdown(msg.text)}</div>
            ${
              isErr
                ? ''
                : `<div class="mentor-voice-bar" data-voice-bar="${idx}">
                     <div class="mentor-voice-controls">
                       <button type="button" class="mentor-voice-btn" data-voice-play="${idx}">🔊 Listen to explanation</button>
                       <button type="button" class="mentor-action-btn hidden" data-voice-stop="${idx}">■ Stop</button>
                       <button type="button" class="mentor-action-btn" data-voice-speed="${idx}" title="Playback speed">${playbackRate}x</button>
                       ${hasTranscript ? `<button type="button" class="mentor-action-btn" data-toggle-transcript="${idx}">${showTranscript ? 'Hide summary' : 'Spoken summary'}</button>` : ''}
                       <span class="mentor-voice-status micro-label" data-voice-status>VOICE + WRITTEN</span>
                     </div>
                     <div class="mentor-voice-error hidden" data-voice-error></div>
                     ${
                       hasTranscript && showTranscript
                         ? `<div class="mentor-voice-transcript">${esc(msg.voiceScript)}</div>`
                         : ''
                     }
                   </div>
                   <div class="mentor-msg-actions">
                     <button type="button" class="mentor-action-btn" data-save-note="${idx}">+ Save to My Notes</button>
                     <button type="button" class="mentor-action-btn" data-copy-msg="${idx}">Copy written answer</button>
                   </div>`
            }
          </div>`;
      })
      .join('');

    const thinkingHtml = isThinking
      ? `<div class="mentor-msg assistant mentor-thinking">
           <div class="mentor-msg-head">
             <span>AI QUANTUM MENTOR · ${esc(mode.toUpperCase())}</span>
             <span>THINKING...</span>
           </div>
           <div class="mentor-msg-body">Preparing both your written guide and spoken explanation...</div>
         </div>`
      : '';

    messagesEl.innerHTML = itemsHtml + thinkingHtml;

    messagesEl.querySelectorAll('[data-voice-play]').forEach((btn) => {
      btn.addEventListener('click', () => playVoiceForIndex(Number(btn.dataset.voicePlay)));
    });

    messagesEl.querySelectorAll('[data-voice-stop]').forEach((btn) => {
      btn.addEventListener('click', () => stopAudio());
    });

    messagesEl.querySelectorAll('[data-voice-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const speeds = [0.9, 1, 1.2, 1.4];
        const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
        playbackRate = speeds[nextIdx];
        if (activeAudio) activeAudio.playbackRate = playbackRate;
        updateVoiceControlsDOM();
      });
    });

    messagesEl.querySelectorAll('[data-toggle-transcript]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.toggleTranscript);
        if (openTranscripts.has(idx)) openTranscripts.delete(idx);
        else openTranscripts.add(idx);
        render();
      });
    });

    messagesEl.querySelectorAll('[data-save-note]').forEach((btn) => {
      btn.addEventListener('click', () => saveReplyToNotes(Number(btn.dataset.saveNote)));
    });

    messagesEl.querySelectorAll('[data-copy-msg]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const msg = thread[Number(btn.dataset.copyMsg)];
        if (!msg) return;
        try {
          await navigator.clipboard.writeText(msg.text);
          window.QToast('Copied reply to clipboard');
        } catch {
          window.QToast('Could not copy automatically');
        }
      });
    });

    updateVoiceControlsDOM();
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function askQuestion(question) {
    const clean = String(question || '').trim();
    if (!clean || isThinking) return;

    stopAudio();
    inputEl.value = '';
    sendBtn.disabled = true;
    isThinking = true;
    if (statusPillEl) statusPillEl.textContent = 'THINKING...';

    const priorHistory = thread
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    thread.push({ role: 'user', text: clean, timestamp: new Date().toISOString() });
    render();

    let newAssistantIdx = -1;
    try {
      const res = await window.QApi.post('/mentor/ask', {
        question: clean,
        mode,
        history: priorHistory
      });
      thread.push({
        role: 'assistant',
        text: res.answer,
        voiceScript: res.voiceScript || '',
        mode: res.mode || mode,
        timestamp: new Date().toISOString()
      });
      newAssistantIdx = thread.length - 1;
      window.QStore.update((s) => {
        s.mentorMessages = thread.filter((m) => !m.isError);
        window.QStore.logActivity(s, 'mentor', `Asked AI Mentor (${mode}): ${clean.slice(0, 42)}`);
      });
    } catch (err) {
      thread.push({
        role: 'assistant',
        text: err.message || 'Unable to reach AI Mentor right now. Please try again.',
        isError: true,
        timestamp: new Date().toISOString()
      });
    } finally {
      isThinking = false;
      sendBtn.disabled = false;
      if (statusPillEl) statusPillEl.textContent = 'AI MENTOR READY';
      render();
    }

    if (newAssistantIdx >= 0 && autoSpeakEl?.checked) {
      playVoiceForIndex(newAssistantIdx);
    }
  }

  document.querySelectorAll('input[name="mentor-mode"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      setMode(e.target.value);
    });
  });

  document.querySelectorAll('[data-prompt]').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (chip.dataset.mode) setMode(chip.dataset.mode);
      const p = chip.dataset.prompt || '';
      if (p) {
        inputEl.value = p;
        inputEl.focus();
      }
    });
  });

  formEl?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await askQuestion(inputEl.value);
  });

  clearBtn?.addEventListener('click', async () => {
    stopAudio();
    audioCache.clear();
    voiceErrors.clear();
    openTranscripts.clear();
    thread = [];
    window.QStore.update((s) => {
      s.mentorMessages = [];
    });
    try {
      await window.QApi.del('/mentor/history');
    } catch {
      // ignore offline
    }
    render();
    window.QToast('Thread cleared');
  });

  // Handle deep links from Understand / Quantum Lab
  const params = new URLSearchParams(window.location.search);
  const urlMode = params.get('mode');
  const urlTopic = params.get('topic');
  if (urlMode) setMode(urlMode);
  if (urlTopic && inputEl) {
    if (urlTopic.length > 40) {
      inputEl.value = urlTopic;
    } else if (urlMode === 'exam') {
      inputEl.value = `Prepare me for an exam on ${urlTopic}: give a 2-mark answer, structured 5-mark answer, formulas, and common mistakes.`;
    } else if (urlMode === 'notes') {
      inputEl.value = `Write clean, structured revision notes on ${urlTopic} with formulas, features, and diagram.`;
    } else {
      inputEl.value = `Explain ${urlTopic} in detail with an analogy, formulas, features, and a worked example.`;
    }
  }

  render();
});
