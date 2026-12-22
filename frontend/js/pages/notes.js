document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('note-form');
  const editIdInput = document.getElementById('note-edit-id');
  const titleInput = document.getElementById('note-title');
  const topicInput = document.getElementById('note-topic');
  const sourceUrlInput = document.getElementById('note-source-url');
  const bodyInput = document.getElementById('note-body');
  const cancelEditBtn = document.getElementById('cancel-edit-btn');
  const saveBtn = document.getElementById('save-note-btn');
  const listEl = document.getElementById('notes-list');
  const countLabel = document.getElementById('notes-count-label');
  const searchInput = document.getElementById('notes-search');
  const filterPillsEl = document.getElementById('notes-filter-pills');
  const syncStatusEl = document.getElementById('notes-sync-status');

  let notes = window.QStore.load().notes || [];
  let activeTopic = 'all';
  let searchQuery = '';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeUrl(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    try {
      const u = new URL(val);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
    } catch {
      return '';
    }
    return '';
  }

  async function loadNotes() {
    try {
      const notesRes = await window.QApi.get('/notes').catch(() => null);
      if (notesRes && Array.isArray(notesRes.notes)) {
        notes = notesRes.notes;
        window.QStore.update((s) => {
          s.notes = notes;
        });
        if (syncStatusEl) {
          syncStatusEl.textContent = 'Connected & synced with Q-INFINITY backend database.';
        }
      } else {
        notes = window.QStore.load().notes || [];
      }
    } catch {
      notes = window.QStore.load().notes || [];
    }
    render();
  }

  function resetForm() {
    editIdInput.value = '';
    titleInput.value = '';
    topicInput.value = 'Foundations';
    if (sourceUrlInput) sourceUrlInput.value = '';
    bodyInput.value = '';
    saveBtn.textContent = 'Save note ✓';
    cancelEditBtn.classList.add('hidden');
  }

  function renderFilterPills() {
    const topics = ['all', ...new Set(notes.map((n) => n.topic).filter(Boolean))];
    filterPillsEl.innerHTML = topics
      .map(
        (t) => `
          <button type="button" class="filter-pill ${activeTopic === t ? 'active' : ''}" data-topic="${escapeHtml(t)}">
            ${t === 'all' ? 'All topics' : escapeHtml(t)}
          </button>
        `
      )
      .join('');

    filterPillsEl.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic;
        render();
      });
    });
  }

  function render() {
    renderFilterPills();

    const filtered = notes.filter((n) => {
      const matchesTopic = activeTopic === 'all' || n.topic === activeTopic;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        (n.topic || '').toLowerCase().includes(q) ||
        (n.sourceUrl || '').toLowerCase().includes(q);
      return matchesTopic && matchesSearch;
    });

    countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'note' : 'notes'}`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="helper-caption">No matching notes yet. Capture a quantum insight on the left, or save notes directly from AI Quantum Mentor!</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((note) => {
        const dateStr = new Date(note.updatedAt || note.createdAt || Date.now()).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric'
        });
        const cleanUrl = safeUrl(note.sourceUrl);
        return `
          <article class="note-item-card">
            <div class="note-item-top">
              <span class="pill-badge">${escapeHtml(note.topic || 'Foundations')}</span>
              <span class="micro-label">${escapeHtml(dateStr)}</span>
            </div>
            <h3 class="note-item-title">${escapeHtml(note.title)}</h3>
            <p class="note-item-body">${escapeHtml(note.body)}</p>
            ${
              cleanUrl
                ? `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" class="note-source-link-line">Source: ${escapeHtml(cleanUrl)} ↗</a>`
                : ''
            }
            <div class="note-item-actions">
              <button type="button" class="inline-link-btn" data-edit-id="${escapeHtml(note.id)}">Edit note →</button>
              <button type="button" class="note-delete-btn" data-delete-id="${escapeHtml(note.id)}" aria-label="Delete note">🗑</button>
            </div>
          </article>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = notes.find((n) => String(n.id) === btn.dataset.editId);
        if (!target) return;
        editIdInput.value = target.id;
        titleInput.value = target.title;
        topicInput.value = target.topic || 'Foundations';
        if (sourceUrlInput) sourceUrlInput.value = target.sourceUrl || '';
        bodyInput.value = target.body;
        saveBtn.textContent = 'Update note ✓';
        cancelEditBtn.classList.remove('hidden');
        titleInput.focus();
      });
    });

    listEl.querySelectorAll('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteId;
        try {
          await window.QApi.del(`/notes/${encodeURIComponent(id)}`);
        } catch {
          // Local delete fallback
        }
        notes = notes.filter((n) => String(n.id) !== String(id));
        window.QStore.update((s) => {
          s.notes = notes;
        });
        render();
        window.QToast('Note deleted');
      });
    });
  }

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const topic = topicInput.value;
    const sourceUrl = safeUrl(sourceUrlInput?.value || '');
    const body = bodyInput.value.trim();
    if (!title || !body) return;

    const editId = editIdInput.value;
    if (editId) {
      let updatedNote = null;
      try {
        const res = await window.QApi.put(`/notes/${encodeURIComponent(editId)}`, { title, topic, sourceUrl, body });
        updatedNote = res.note;
      } catch {
        // Local fallback
      }
      notes = notes.map((n) =>
        String(n.id) === String(editId)
          ? updatedNote || { ...n, title, topic, sourceUrl, body, updatedAt: new Date().toISOString() }
          : n
      );
      window.QToast('Note updated');
    } else {
      let createdNote = null;
      try {
        const res = await window.QApi.post('/notes', { title, topic, sourceUrl, body });
        createdNote = res.note;
      } catch {
        // Local fallback
      }
      const entry = createdNote || {
        id: `note-${Date.now()}`,
        title,
        topic,
        sourceUrl,
        body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      notes.unshift(entry);
      window.QStore.update((s) => {
        window.QStore.logActivity(s, 'note', `Captured note: ${title}`);
      });
      window.QToast('Note saved');
    }

    window.QStore.update((s) => {
      s.notes = notes;
    });
    resetForm();
    render();
  });

  cancelEditBtn?.addEventListener('click', resetForm);
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    render();
  });

  await loadNotes();
});
