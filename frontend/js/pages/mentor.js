document.addEventListener('DOMContentLoaded', async () => {
  const MODE_LABELS = {
    beginner: 'MODE: BEGINNER · INTUITION & ANALOGIES',
    advanced: 'MODE: DETAILED · FORMULAS & WORKED EXAMPLES',
    notes: 'MODE: STUDY NOTES · STRUCTURED REVISION',
    exam: 'MODE: EXAM PREP · 2/5/10-MARK ANSWERS',
    lab: 'MODE: LAB COACH · STEP-BY-STEP CIRCUITS'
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

  let thread = window.QStore.load().mentorMessages || [];
  let mode = 'beginner';
  let isThinking = false;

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

  try {
    const res = await window.QApi.get('/mentor/history');
    if (Array.isArray(res.messages) && res.messages.length) {
      thread = res.messages.flatMap((m) => [
        { role: 'user', text: m.question, timestamp: m.createdAt },
        { role: 'assistant', text: m.answer, mode: m.mode || 'beginner', timestamp: m.createdAt }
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
            <span>AI QUANTUM MENTOR</span>
            <span>READY</span>
          </div>
          <div class="mentor-msg-body">
            <p class="m-para">Welcome! Pick a <strong>Study Mode</strong> on the right or tap a quick prompt below. I can help you:</p>
            <ul class="m-list">
              <li>Understand any topic with <strong>analogies, formulas, features &amp; worked examples</strong></li>
              <li>Generate clean <strong>structured revision notes</strong> you can save directly to My Notes</li>
              <li>Prepare <strong>2-mark, 5-mark &amp; 10-mark exam answers</strong> with memory tricks</li>
              <li>Walk you <strong>step-by-step</strong> through building circuits in Quantum Lab</li>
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
                : `<div class="mentor-msg-actions">
                     <button type="button" class="mentor-action-btn" data-save-note="${idx}">+ Save to My Notes</button>
                     <button type="button" class="mentor-action-btn" data-copy-msg="${idx}">Copy</button>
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
           <div class="mentor-msg-body">Drafting a clear, step-by-step answer for you...</div>
         </div>`
      : '';

    messagesEl.innerHTML = itemsHtml + thinkingHtml;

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

    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function askQuestion(question) {
    const clean = String(question || '').trim();
    if (!clean || isThinking) return;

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

    try {
      const res = await window.QApi.post('/mentor/ask', {
        question: clean,
        mode,
        history: priorHistory
      });
      thread.push({
        role: 'assistant',
        text: res.answer,
        mode: res.mode || mode,
        timestamp: new Date().toISOString()
      });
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
      if (statusPillEl) statusPillEl.textContent = 'NO API KEY NEEDED';
      render();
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
